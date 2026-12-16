import { SiteConfigData } from '../context/SiteDataContext';

export const GITHUB_OWNER = 'ariminiofficial';
export const GITHUB_REPO = 'Dr.MahendraMaskeWebsite';

/**
 * Paste your deployed Cloudflare Worker URL below (e.g.
 * 'https://dr-mahendra-publish.your-subdomain.workers.dev')
 * so /admin publishes directly without exposing any GitHub token.
 */
export const PUBLISH_WORKER_URL = 'https://dr-mahendra-publish.arimini2424.workers.dev';

export interface PublishResult {
  commitUrl: string;
  actionsUrl: string;
  liveUrl: string;
}

export async function publishSiteViaWorker(
  adminPassword: string,
  siteData: SiteConfigData
): Promise<PublishResult> {
  if (!PUBLISH_WORKER_URL) {
    throw new Error(
      'Cloudflare Worker URL is not configured yet in src/utils/githubPublish.ts.'
    );
  }

  const res = await fetch(PUBLISH_WORKER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Admin-Password': adminPassword,
    },
    body: JSON.stringify({ siteData }),
  });

  const data = (await res.json().catch(() => ({}))) as Partial<PublishResult> & {
    error?: string;
  };

  if (!res.ok) {
    throw new Error(data.error || `Publish failed (${res.status}).`);
  }

  return {
    commitUrl:
      data.commitUrl || `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/commits/main`,
    actionsUrl: data.actionsUrl || `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/actions`,
    liveUrl: data.liveUrl || `https://${GITHUB_OWNER}.github.io/${GITHUB_REPO}/`,
  };
}
