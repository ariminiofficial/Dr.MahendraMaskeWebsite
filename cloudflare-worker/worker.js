/**
 * Cloudflare Worker: Zero-DB GitHub Publish Proxy for Dr. Mahendra Maske Website
 *
 * Environment Secrets to set in Cloudflare Dashboard -> Worker -> Settings -> Variables & Secrets:
 *   1. GITHUB_TOKEN   = Your fresh GitHub Fine-Grained Token (Contents: Read and write for Dr.MahendraMaskeWebsite)
 *   2. ADMIN_PASSWORD = Same password used to unlock /admin (e.g. infinity2026 or your chosen strong password)
 */

const GITHUB_OWNER = 'ariminiofficial';
const GITHUB_REPO = 'Dr.MahendraMaskeWebsite';
const GITHUB_BRANCH = 'main';
const FILE_PATH = 'src/data/siteOverrides.json';

const ALLOWED_ORIGINS = new Set([
  'https://ariminiofficial.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]);

function corsHeaders(origin) {
  const allowedOrigin = ALLOWED_ORIGINS.has(origin) ? origin : 'https://ariminiofficial.github.io';
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Password',
    'Vary': 'Origin',
  };
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = {
      'Content-Type': 'application/json',
      ...corsHeaders(origin),
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers });
    }

    if (!env.GITHUB_TOKEN || !env.ADMIN_PASSWORD) {
      return new Response(
        JSON.stringify({ error: 'Worker secrets GITHUB_TOKEN and ADMIN_PASSWORD are not configured.' }),
        { status: 500, headers }
      );
    }

    const suppliedPassword = request.headers.get('X-Admin-Password') || '';
    if (suppliedPassword !== env.ADMIN_PASSWORD) {
      return new Response(
        JSON.stringify({ error: 'Invalid admin password for live publishing.' }),
        { status: 401, headers }
      );
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON request body' }), { status: 400, headers });
    }

    if (!payload || typeof payload.siteData !== 'object') {
      return new Response(JSON.stringify({ error: 'Missing siteData object' }), { status: 400, headers });
    }

    const apiBase = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${FILE_PATH}`;
    const ghHeaders = {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'InfinityClinics-Admin-Publisher',
      'Content-Type': 'application/json',
    };

    // 1. Get current file SHA
    const getRes = await fetch(`${apiBase}?ref=${GITHUB_BRANCH}`, { headers: ghHeaders });
    let sha;
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    } else if (getRes.status !== 404) {
      const errText = await getRes.text();
      return new Response(
        JSON.stringify({ error: `GitHub read failed (${getRes.status}): ${errText}` }),
        { status: 502, headers }
      );
    }

    // 2. Commit updated siteOverrides.json to main
    const content = utf8ToBase64(`${JSON.stringify(payload.siteData, null, 2)}\n`);
    const putRes = await fetch(apiBase, {
      method: 'PUT',
      headers: ghHeaders,
      body: JSON.stringify({
        message: 'Update website content via /admin panel',
        content,
        branch: GITHUB_BRANCH,
        ...(sha ? { sha } : {}),
      }),
    });

    if (!putRes.ok) {
      const errText = await putRes.text();
      return new Response(
        JSON.stringify({ error: `GitHub publish failed (${putRes.status}): ${errText}` }),
        { status: 502, headers }
      );
    }

    const result = await putRes.json();
    return new Response(
      JSON.stringify({
        ok: true,
        commitUrl:
          result?.commit?.html_url ||
          `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/commits/${GITHUB_BRANCH}`,
        actionsUrl: `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/actions`,
        liveUrl: `https://${GITHUB_OWNER}.github.io/${GITHUB_REPO}/`,
      }),
      { status: 200, headers }
    );
  },
};
