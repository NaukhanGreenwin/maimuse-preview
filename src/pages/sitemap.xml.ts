import { PROJECTS, SERVICES } from '../data/site';
export function GET() {
  const b = 'https://naukhangreenwin.github.io/maimuse-preview/';
  const paths = ['', 'portfolio/', 'services/', 'process/', 'journal/', 'studio/', 'about/', 'contact/',
    ...PROJECTS.map((p) => `portfolio/${p.slug}/`), ...SERVICES.map((s) => `services/${s.slug}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${b}${p}</loc></url>`).join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
