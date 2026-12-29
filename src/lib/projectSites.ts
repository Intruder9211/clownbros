/** Client sites shown in Selected Works. src/middleware.ts builds the CSP from this list. */
export interface ProjectSite {
  title: string;
  url: string;
  screenshot: string;
  mobileScreenshot: string;
  /** Checked by hand: false when the site sends X-Frame-Options or CSP frame-ancestors. */
  embeddable: boolean;
}

function site(title: string, url: string, image: string, embeddable = true): ProjectSite {
  const base = `/images/works/screens/${image}`;
  return { title, url, screenshot: `${base}.webp`, mobileScreenshot: `${base}-mobile.webp`, embeddable };
}

export const PROJECT_SITES = {
  astSolutions: site('AST Solutions', 'https://astsolutions.in/', 'ast-solutions', false),
  shriKd: site('Shri KD Tour & Travels', 'https://kdtempotravel.com/', 'kd-tempo'),
  authgrow: site('Authgrow Herbals', 'https://authgrow-herbals.vercel.app/', 'authgrow'),
  astCab: site('AST Cab', 'https://astcab.com/', 'ast-cab'),
  durga: site('Durga Enterprises', 'https://durgaenterprises-mu.vercel.app/', 'durga'),
};

export const EMBED_ORIGINS = Object.values(PROJECT_SITES)
  .filter((s) => s.embeddable)
  .map((s) => new URL(s.url).origin);
