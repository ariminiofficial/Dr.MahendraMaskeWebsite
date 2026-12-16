import { SiteConfigData } from '../context/SiteDataContext';

export const GITHUB_OWNER = 'ariminiofficial';
export const GITHUB_REPO = 'Dr.MahendraMaskeWebsite';
export const GITHUB_BRANCH = 'main';
export const OVERRIDES_FILE_PATH = 'src/data/siteOverrides.json';

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export interface PublishResult {
  commitUrl: string;
  actionsUrl: string;
  liveUrl: string;
}

export async function publishSiteOverridesToGitHub(
  token: string,
  siteData: SiteConfigData
): Promise<PublishResult> {
  const cleanToken = token.trim();
  if (!cleanToken) {
    throw new Error('Please enter your GitHub Personal Access Token first.');
  }

  const apiBase = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${OVERRIDES_FILE_PATH}`;
  const headers: Record<string, string> = {
    Authorization: `Bearer ${cleanToken}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
  };

  // 1. Fetch current SHA of src/data/siteOverrides.json
  const getRes = await fetch(`${apiBase}?ref=${GITHUB_BRANCH}`, { headers });
  let sha: string | undefined;
  if (getRes.ok) {
    const existing = (await getRes.json()) as { sha?: string };
    sha = existing.sha;
  } else if (getRes.status !== 404) {
    const errBody = await getRes.json().catch(() => ({}));
    throw new Error(
      (errBody as { message?: string }).message ||
        `GitHub rejected token (${getRes.status}). Check Contents: Read & Write permission.`
    );
  }

  // 2. Commit updated JSON directly to main (triggers GitHub Actions auto-deploy)
  const content = utf8ToBase64(`${JSON.stringify(siteData, null, 2)}\n`);
  const putRes = await fetch(apiBase, {
    method: 'PUT',
    headers,
    body: JSON.stringify({
      message: 'Update website content via /admin panel',
      content,
      branch: GITHUB_BRANCH,
      ...(sha ? { sha } : {}),
    }),
  });

  if (!putRes.ok) {
    const errBody = await putRes.json().catch(() => ({}));
    throw new Error(
      (errBody as { message?: string }).message ||
        `Failed to publish (${putRes.status}). Verify token permissions.`
    );
  }

  const result = (await putRes.json()) as {
    commit?: { html_url?: string };
  };

  return {
    commitUrl:
      result.commit?.html_url ||
      `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/commits/${GITHUB_BRANCH}`,
    actionsUrl: `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/actions`,
    liveUrl: `https://${GITHUB_OWNER}.github.io/${GITHUB_REPO}/`,
  };
}
