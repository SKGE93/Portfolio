// Post-build step: injects SEO/social meta tags and a static, readable copy of the
// portfolio into dist/index.html, generated from the same data files as the React app.
// Visitors with JS never see it (hidden via the `js` class, then replaced by React);
// crawlers, link previews and no-JS readers get real content. Nothing to maintain by hand.
import { readFileSync, writeFileSync } from 'node:fs';
import { identity, projects, experiences, skillCats, certifications, CASE_PREFIX } from '../src/data/profile.js';
import { caseStudies } from '../src/data/caseStudies.js';

const SITE = 'https://skge93.github.io/Portfolio/';
const OG_IMAGE = `${SITE}og-image.png`;
const TITLE = `${identity.name} — ${identity.role}`;
const DESCRIPTION = `${identity.role}. En recherche d’alternance (MSc Data Engineering, nov. 2026). Projets : pipeline ELT DVF (dbt, Airflow), apps React/Angular, IA.`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const href = (u) => (u.startsWith('./') ? u.slice(2) : u);

const head = `
    <title>${esc(TITLE)}</title>
    <meta name="description" content="${esc(DESCRIPTION)}" />
    <link rel="canonical" href="${SITE}" />
    <meta property="og:type" content="profile" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:site_name" content="${esc(identity.name)}" />
    <meta property="og:title" content="${esc(TITLE)}" />
    <meta property="og:description" content="${esc(DESCRIPTION)}" />
    <meta property="og:url" content="${SITE}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(TITLE)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(TITLE)}" />
    <meta name="twitter:description" content="${esc(DESCRIPTION)}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: identity.name,
      jobTitle: identity.role,
      url: SITE,
      image: OG_IMAGE,
      email: `mailto:${identity.email}`,
      sameAs: [identity.github, identity.linkedin],
      knowsAbout: ['Data Engineering', 'Python', 'SQL', 'dbt', 'Apache Airflow', 'React', 'TypeScript', 'IA générative'],
    }).replace(/</g, '\\u003c')}</script>
    <script>document.documentElement.classList.add('js')</script>
    <style>
      .js #static-fallback{display:none}
      #static-fallback{max-width:860px;margin:0 auto;padding:48px 16px 64px;font-family:Inter,system-ui,sans-serif;color:#1d1a2e;line-height:1.6;background:#fbf7f0}
      #static-fallback h1,#static-fallback h2,#static-fallback h3{font-family:'Space Grotesk',Inter,sans-serif;line-height:1.2;margin:0 0 .4em}
      #static-fallback h1{font-size:clamp(2rem,6vw,3rem)}
      #static-fallback h1 span{color:#6c4cff}
      #static-fallback h2{font-size:1.5rem;margin-top:2.2em;padding-bottom:.3em;border-bottom:2px solid #e6dcff}
      #static-fallback h3{font-size:1.1rem;margin-top:1.4em}
      #static-fallback p{margin:0 0 .8em}
      #static-fallback a{color:#4a2fd6}
      #static-fallback .badge{display:inline-block;padding:4px 12px;border-radius:999px;background:#efe9ff;color:#4a2fd6;font-size:.85rem;font-weight:600}
      #static-fallback .role{font-size:1.15rem;font-weight:600;margin:0}
      #static-fallback .muted{color:#5d5870;font-size:.92rem}
      #static-fallback ul{padding-left:1.2em}
      #static-fallback .facts{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:8px}
      #static-fallback .facts li{background:#fff;border:1px solid #e6dcff;border-radius:10px;padding:4px 10px;font-size:.88rem}
      #static-fallback .tags{font-size:.88rem;color:#5d5870}
    </style>`;

const projectHtml = projects.map((p) => {
  const slug = p.page?.startsWith(CASE_PREFIX) ? p.page.slice(CASE_PREFIX.length) : null;
  const cs = slug && caseStudies[slug];
  return `
      <article>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.desc)}</p>
        ${cs ? `<p><em>${rich(cs.hook)}</em></p>
        <ul class="facts">${cs.facts.map((f) => `<li><strong>${esc(f.num)}</strong> ${esc(f.label)}</li>`).join('')}</ul>` : ''}
        <p class="tags">${p.tech.map(esc).join(' · ')}</p>
        <p>${cs ? `<a href="${esc(p.page)}">Étude de cas</a> · ` : ''}${p.link ? `<a href="${esc(href(p.link))}">Code / démo</a>` : ''}</p>
      </article>`;
}).join('');

const expHtml = experiences.map((e) => `
      <article>
        <h3>${esc(e.title)}</h3>
        <p class="muted">${esc(e.date)}${e.desc ? ` · ${esc(e.desc)}` : ''}</p>
        ${e.details?.length ? `<ul>${e.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
      </article>`).join('');

const body = `<div id="static-fallback">
    <header>
      <p class="badge">${esc(identity.badge)}</p>
      <h1>${esc(identity.name.split(' ')[0])} <span>${esc(identity.name.split(' ').slice(1).join(' '))}</span></h1>
      <p class="role">${esc(identity.role)}</p>
      <p>${esc(identity.subtitle)}</p>
      <p><a href="mailto:${esc(identity.email)}">${esc(identity.email)}</a> · <a href="${esc(identity.github)}">GitHub</a> · <a href="${esc(identity.linkedin)}">LinkedIn</a></p>
    </header>
    <main>
      <section><h2>À propos</h2>${identity.about.map((a) => `<p>${rich(a)}</p>`).join('')}<p class="muted">${esc(identity.hobbies)}</p></section>
      <section><h2>Projets</h2>${projectHtml}</section>
      <section><h2>Parcours</h2>${expHtml}</section>
      <section><h2>Compétences</h2><ul>${skillCats.map((s) => `<li><strong>${esc(s.title)}</strong> : ${esc(s.items)}</li>`).join('')}</ul></section>
      <section><h2>Certifications</h2><ul>${certifications.map((c) => `<li><a href="${esc(c.href)}">${esc(c.title)}</a> · ${esc(c.issuer)}, ${esc(c.year)}</li>`).join('')}</ul></section>
      <section><h2>Contact</h2><p><a href="mailto:${esc(identity.email)}">${esc(identity.email)}</a> · <a href="${esc(identity.github)}">GitHub</a> · <a href="${esc(identity.linkedin)}">LinkedIn</a></p></section>
    </main>
  </div>`;

const file = new URL('../dist/index.html', import.meta.url);
let html = readFileSync(file, 'utf8');
const swap = (re, to) => {
  if (!re.test(html)) throw new Error(`prerender: marker not found: ${re}`);
  html = html.replace(re, () => to);
};
swap(/\s*<title>[\s\S]*?<\/title>/, head);
swap(/<div id="root"><\/div>/, `<div id="root">${body}</div>`);
writeFileSync(file, html);
console.log(`prerender: injected meta tags + static fallback (${projects.length} projets, ${experiences.length} parcours)`);
