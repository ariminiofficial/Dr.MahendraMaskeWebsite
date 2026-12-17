import { SiteConfigData } from '../context/SiteDataContext';

export const GITHUB_OWNER = 'ariminiofficial';
export const GITHUB_REPO = 'Dr.MahendraMaskeWebsite';

export const PUBLISH_WORKER_URL = 'https://dr-mahendra-publish.arimini2424.workers.dev';

export interface PublishResult {
  updatedAt: string;
  liveUrl: string;
}

export async function fetchLiveSiteDataFromKV(): Promise<Partial<SiteConfigData> | null> {
  if (!PUBLISH_WORKER_URL) return null;
  try {
    const res = await fetch(PUBLISH_WORKER_URL, {
      method: 'GET',
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { ok?: boolean; siteData?: Partial<SiteConfigData> | null };
    return data?.siteData || null;
  } catch {
    return null;
  }
}

export async function verifyAdminPasswordViaWorker(
  adminPassword: string
): Promise<'ok' | 'invalid' | 'unavailable'> {
  if (!PUBLISH_WORKER_URL) return 'unavailable';
  try {
    const res = await fetch(PUBLISH_WORKER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Password': adminPassword,
      },
      body: JSON.stringify({ action: 'verify' }),
    });
    if (res.ok) return 'ok';
    if (res.status === 401) return 'invalid';
    return 'unavailable';
  } catch {
    return 'unavailable';
  }
}

export async function changeAdminPasswordViaWorker(
  currentPassword: string,
  newPassword: string
): Promise<void> {
  if (!PUBLISH_WORKER_URL) return;
  const res = await fetch(PUBLISH_WORKER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Admin-Password': currentPassword,
    },
    body: JSON.stringify({ action: 'change-password', newPassword }),
  });
  const data = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Could not update password (${res.status}).`);
  }
}

export async function publishSiteViaWorker(
  adminPassword: string,
  siteData: SiteConfigData
): Promise<PublishResult> {
  if (!PUBLISH_WORKER_URL) {
    throw new Error('Live publishing service is not configured yet.');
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
    updatedAt: data.updatedAt || new Date().toISOString(),
    liveUrl: data.liveUrl || `https://${GITHUB_OWNER}.github.io/${GITHUB_REPO}/`,
  };
}
