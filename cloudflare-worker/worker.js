/**
 * Cloudflare Worker + Workers KV: Instant Zero-DB CMS Backend for Dr. Mahendra Maske Website
 *
 * Setup in Cloudflare Dashboard -> Workers & Pages -> dr-mahendra-publish -> Settings:
 *   1. Variables and Secrets -> Add Secret:
 *        ADMIN_PASSWORD = your admin password (e.g. infinity2026)
 *   2. Bindings -> Add -> KV Namespace:
 *        Variable name = SITE_KV
 *        KV namespace  = dr-mahendra-site-kv (create new KV namespace under Storage & databases -> KV)
 */

const ALLOWED_ORIGINS = new Set([
  'https://dr-mahendramaskewebsite.pages.dev',
  'https://ariminiofficial.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]);

const SITE_DATA_KEY = 'site_data';
const ADMIN_PASS_KEY = 'admin_password';

function corsHeaders(origin) {
  const allowedOrigin = ALLOWED_ORIGINS.has(origin) ? origin : 'https://ariminiofficial.github.io';
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Password',
    'Vary': 'Origin',
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      ...corsHeaders(origin),
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    // Keep-alive & health endpoint (safe: reads only site_config.id using publishable key)
    if (request.method === 'GET' && new URL(request.url).pathname === '/health') {
      const sb = await pingSupabase(env);
      return new Response(JSON.stringify({ ok: sb.ok, supabaseStatus: sb.status }), {
        status: sb.ok ? 200 : 502,
        headers,
      });
    }

    // Public read endpoint for all website visitors (prefers Supabase, falls back to KV)
    if (request.method === 'GET') {
      if (env.SUPABASE_URL && env.SUPABASE_PUBLISHABLE_KEY) {
        try {
          const sbRes = await fetch(
            `${env.SUPABASE_URL}/rest/v1/site_config?select=data&id=eq.default&limit=1`,
            {
              headers: {
                apikey: env.SUPABASE_PUBLISHABLE_KEY,
                Accept: 'application/json',
              },
            }
          );
          if (sbRes.ok) {
            const rows = await sbRes.json();
            const rowData = rows?.[0]?.data;
            if (rowData && typeof rowData === 'object' && Object.keys(rowData).length > 0) {
              return new Response(JSON.stringify({ ok: true, source: 'supabase', siteData: rowData }), {
                status: 200,
                headers,
              });
            }
          }
        } catch {
          // Fall through to KV fallback below
        }
      }
      if (!env.SITE_KV) {
        return new Response(JSON.stringify({ ok: false, siteData: null }), { status: 200, headers });
      }
      const siteData = await env.SITE_KV.get(SITE_DATA_KEY, 'json');
      return new Response(JSON.stringify({ ok: true, source: 'kv', siteData: siteData || null }), {
        status: 200,
        headers,
      });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers });
    }

    if (!env.SITE_KV) {
      return new Response(
        JSON.stringify({
          error: 'KV binding SITE_KV is not connected yet in Cloudflare Worker Settings -> Bindings.',
        }),
        { status: 500, headers }
      );
    }

    const activePassword = (await env.SITE_KV.get(ADMIN_PASS_KEY)) || env.ADMIN_PASSWORD;
    if (!activePassword) {
      return new Response(
        JSON.stringify({ error: 'ADMIN_PASSWORD secret is not set in Cloudflare Worker Settings.' }),
        { status: 500, headers }
      );
    }

    const suppliedPassword = request.headers.get('X-Admin-Password') || '';
    if (suppliedPassword !== activePassword) {
      return new Response(JSON.stringify({ error: 'Incorrect admin password.' }), {
        status: 401,
        headers,
      });
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON request body' }), {
        status: 400,
        headers,
      });
    }

    if (payload?.action === 'verify') {
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
    }

    if (payload?.action === 'change-password') {
      const nextPass = typeof payload.newPassword === 'string' ? payload.newPassword.trim() : '';
      if (nextPass.length < 4) {
        return new Response(
          JSON.stringify({ error: 'New password must be at least 4 characters.' }),
          { status: 400, headers }
        );
      }
      await env.SITE_KV.put(ADMIN_PASS_KEY, nextPass);
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
    }

    if (!payload || typeof payload.siteData !== 'object') {
      return new Response(JSON.stringify({ error: 'Missing siteData object' }), {
        status: 400,
        headers,
      });
    }

    await env.SITE_KV.put(SITE_DATA_KEY, JSON.stringify(payload.siteData));

    return new Response(
      JSON.stringify({
        ok: true,
        updatedAt: new Date().toISOString(),
        liveUrl: 'https://ariminiofficial.github.io/Dr.MahendraMaskeWebsite/',
      }),
      { status: 200, headers }
    );
  },

  // Runs on Cloudflare Cron Trigger (every 3 days) to prevent Supabase Free 7-day pause
  async scheduled(_controller, env, ctx) {
    ctx.waitUntil(pingSupabase(env));
  },
};

async function pingSupabase(env) {
  if (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY) {
    return { ok: false, status: 'not_configured' };
  }
  try {
    const res = await fetch(`${env.SUPABASE_URL}/rest/v1/site_config?select=id&limit=1`, {
      method: 'GET',
      headers: {
        apikey: env.SUPABASE_PUBLISHABLE_KEY,
        Accept: 'application/json',
      },
    });
    return { ok: res.ok, status: res.status };
  } catch {
    return { ok: false, status: 'fetch_error' };
  }
}
