// app/sitemap.xml/route.ts

const BASE_URL = 'https://www.crashify.com.au';

// Static core pages
const staticPages = [
    { path: '/', priority: 1.0, lastmod: '2026-12-12' },
    { path: '/pages/services', priority: 0.8, lastmod: '2026-12-12' },
    { path: '/pages/about', priority: 0.7, lastmod: '2026-12-12' },
    { path: '/pages/blog', priority: 0.7, lastmod: '2026-12-12' },
    { path: '/pages/contact', priority: 0.6, lastmod: '2026-12-12' },
    { path: '/pages/privacy', priority: 0.4, lastmod: '2026-12-12' },
    { path: '/pages/terms', priority: 0.4, lastmod: '2026-12-12' },
    { path: '/pages/cookies', priority: 0.4, lastmod: '2026-12-12' },
];

async function fetchPosts() {
    // Best: replace this with your actual posts API or CMS endpoint
    // Example: return await fetch("https://crashify.com.au/api/posts").then(r=>r.json());
    // For now, placeholder posts:
    // No placeholder posts: only real pages are listed.
    const posts: { slug: string; lastmod?: string }[] = [];
    return posts;
}

function buildUrl({
    path,
    lastmod,
    priority,
}: {
    path: string;
    lastmod?: string;
    priority?: number;
}) {
    return `<url>
    <loc>${BASE_URL}${path}</loc>
    ${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}
    <changefreq>weekly</changefreq>
    <priority>${(priority ?? 0.7).toFixed(2)}</priority>
  </url>`;
}

export async function GET() {
    const posts = await fetchPosts();
    const postUrls = posts
        .map((p) =>
            buildUrl({
                path: `/pages/blog/${p.slug}`,
                lastmod: p.lastmod,
                priority: 0.6,
            })
        )
        .join('\n');

    const staticUrls = staticPages.map((p) => buildUrl(p)).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${staticUrls}
    ${postUrls}
  </urlset>`;

    return new Response(xml, {
        headers: {
            'Content-Type': 'application/xml',
            // cache for 1 day, allow stale while revalidate for one week
            'Cache-Control':
                'public, s-maxage=86400, stale-while-revalidate=604800',
        },
    });
}
