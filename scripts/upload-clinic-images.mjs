import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { createClient } from '@supabase/supabase-js';

const ROOT = path.resolve(import.meta.dirname, '..');
const IMAGES_DIR = path.join(ROOT, 'public', 'images');
const BUCKET = 'clinic-media';

function loadEnvLocal() {
  const envPath = path.join(ROOT, '.env.local');
  const out = {};
  if (!fs.existsSync(envPath)) return out;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (val) out[key] = val;
  }
  return out;
}

function promptText(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) =>
    rl.question(question, (ans) => {
      rl.close();
      resolve(ans.trim());
    })
  );
}

function promptHidden(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const orig = rl._writeToOutput;
    rl._writeToOutput = function (str) {
      if (str.includes('\n') || str.includes('\r')) {
        rl.output.write('\n');
      } else {
        rl.output.write('*');
      }
    };
    rl.question(question, (ans) => {
      rl._writeToOutput = orig;
      rl.close();
      resolve(ans);
    });
  });
}

function titleFromFilename(file) {
  return file
    .replace(/\.[^.]+$/, '')
    .split(/[-_]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

const env = loadEnvLocal();
const supabaseUrl = env.VITE_SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const publishableKey = env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const secretKey = env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || (!publishableKey && !secretKey)) {
  console.error('Missing VITE_SUPABASE_URL or Supabase key in .env.local');
  process.exit(1);
}

let supabase;
if (secretKey) {
  console.log('Using SUPABASE_SECRET_KEY from .env.local...');
  supabase = createClient(supabaseUrl, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
} else {
  supabase = createClient(supabaseUrl, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const email = (await promptText('Admin email [admin@infinity.com]: ')) || 'admin@infinity.com';
  const password = await promptHidden(`Password for ${email}: `);
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.session) {
    console.error('Login failed:', error?.message || 'No session returned');
    process.exit(1);
  }
  if (data.session.user.app_metadata?.role !== 'admin') {
    console.error('Account does not have app_metadata.role = "admin".');
    process.exit(1);
  }
  console.log(`Signed in as ${email} (admin).`);
}

const files = fs
  .readdirSync(IMAGES_DIR)
  .filter((f) => /\.(jpe?g|png|webp|gif)$/i.test(f))
  .sort();

const mimeMap = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
};

console.log(`Uploading ${files.length} images to bucket "${BUCKET}/images/"...`);

for (const file of files) {
  const fullPath = path.join(IMAGES_DIR, file);
  const bytes = fs.readFileSync(fullPath);
  const ext = path.extname(file).toLowerCase();
  const mimeType = mimeMap[ext] || 'image/jpeg';
  const storagePath = `images/${file}`;

  const { error: uploadErr } = await supabase.storage
    .from(BUCKET)
    .upload(storagePath, bytes, { contentType: mimeType, cacheControl: '3600', upsert: true });

  if (uploadErr) {
    console.error(`  FAIL ${file}:`, uploadErr.message);
    process.exit(1);
  }

  const { data: urlData } = supabase.storage.from(BUCKET).getPublicUrl(storagePath);
  const { error: metaErr } = await supabase.from('media_files').upsert(
    {
      title: titleFromFilename(file),
      file_path: storagePath,
      public_url: urlData.publicUrl,
      mime_type: mimeType,
      size_bytes: bytes.length,
      category: 'image',
    },
    { onConflict: 'file_path' }
  );

  if (metaErr) {
    console.error(`  WARN metadata ${file}:`, metaErr.message);
  } else {
    console.log(`  OK   ${storagePath} (${(bytes.length / 1024).toFixed(0)} KB)`);
  }
}

console.log('\nDone! All images uploaded to Supabase Storage and indexed in public.media_files.');
