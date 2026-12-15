/**
 * Resolves a public-directory asset path against Vite's configured BASE_URL
 * so assets work both locally (/) and on GitHub Pages (/Dr.MahendraMaskeWebsite/).
 */
export const assetUrl = (path: string): string => {
  const clean = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
};
