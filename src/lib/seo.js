// Everything crawlers read, derived from content.js so it can't drift from the page.
import { experience, knowledge, profile, projects, skills } from '../data/content';

const url = (path = '/') => new URL(path, profile.site).href;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const title = `${profile.name} | ${profile.title}`;
const ogImageAlt = `${profile.name}, ${profile.title}`;

const jsonLd = (modified) => {
  const person = { '@id': url('/#person') };
  const site = { '@id': url('/#website') };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        ...site,
        url: url(),
        name: profile.name,
        description: profile.metaDescription,
        inLanguage: 'en',
        publisher: person,
      },
      {
        '@type': 'ProfilePage',
        '@id': url('/#page'),
        url: url(),
        name: title,
        description: profile.metaDescription,
        dateModified: modified,
        inLanguage: 'en',
        isPartOf: site,
        mainEntity: person,
        primaryImageOfPage: url(profile.ogImage),
      },
      {
        '@type': 'Person',
        ...person,
        name: profile.name,
        url: url(),
        jobTitle: profile.title,
        description: profile.bio,
        email: `mailto:${profile.email}`,
        sameAs: [profile.linkedin, profile.github],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'San Jose',
          addressRegion: 'CA',
          addressCountry: 'US',
        },
        alumniOf: { '@type': 'EducationalOrganization', name: 'General Assembly', url: 'https://generalassemb.ly/' },
        knowsAbout: skills.flatMap((g) => g.items),
      },
    ],
  };
};

export const headTags = (modified) => {
  const meta = (key, name, content) => `<meta ${key}="${name}" content="${esc(content)}" />`;
  return [
    `<title>${esc(title)}</title>`,
    `<link rel="canonical" href="${url()}" />`,
    meta('name', 'description', profile.metaDescription),
    meta('name', 'author', profile.name),
    meta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1'),
    meta('property', 'og:type', 'profile'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', profile.metaDescription),
    meta('property', 'og:url', url()),
    meta('property', 'og:site_name', profile.name),
    meta('property', 'og:image', url(profile.ogImage)),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', ogImageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    // "<" is escaped so no string can close the script tag early
    `<script type="application/ld+json">${JSON.stringify(jsonLd(modified)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
};

export const robotsTxt = () => `User-agent: *\nAllow: /\n\nSitemap: ${url('/sitemap.xml')}\n`;

export const sitemapXml = (modified) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url()}</loc>
    <lastmod>${modified}</lastmod>
  </url>
</urlset>
`;

/** Plain-Markdown version of the site for language models (llmstxt.org). */
export const llmsTxt = () => {
  const jobs = experience.map((e) =>
    [`### ${e.role}, ${e.company} (${e.period})`, '', e.blurb, '', ...e.highlights.map((h) => `- ${h}`)].join('\n'));
  const builds = projects.map((p) => {
    const link = p.links[0] ? ` [${p.links[0].label}](${p.links[0].href})` : '';
    return `- **${p.name}** (${p.kicker}): ${p.description} Stack: ${p.stack.join(', ')}.${link}`;
  });
  return [
    `# ${profile.name}`,
    `> ${profile.bio}`,
    '## Links',
    [
      `- [Portfolio](${url()})`,
      `- [Resume (PDF)](${url(profile.resume)})`,
      `- [LinkedIn](${profile.linkedin})`,
      `- [GitHub](${profile.github})`,
      `- Email: ${profile.email}`,
    ].join('\n'),
    '## Facts',
    knowledge.map((k) => `- ${k.title}: ${k.text}`).join('\n'),
    '## Experience',
    ...jobs,
    '## Projects',
    builds.join('\n'),
    '## Skills',
    skills.map((g) => `- ${g.group}: ${g.items.join(', ')}`).join('\n'),
  ].join('\n\n') + '\n';
};
