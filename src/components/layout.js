const { html, raw } = require("../lib/html")
const site = require("../_data/site")

const SearchBox = () => html`<div class="search-container"><form class="site-search" action="https://www.google.com/search" target="_blank" rel="noopener"><label for="site-search-input" class="sr-only">Search seangoedecke.com</label><input type="text" id="site-search-input" name="q" placeholder="Search posts"/><input type="hidden" name="as_sitesearch" value="seangoedecke.com"/><button type="submit">Search</button></form></div>
<script>
document.querySelector(".site-search").addEventListener("submit", event => {
  event.preventDefault()
  const query = event.target.q.value.trim()
  const siteQuery = query ? "inurl:seangoedecke.com " + query : "inurl:seangoedecke.com"
  window.open("https://www.google.com/search?q=" + encodeURIComponent(siteQuery), "_blank", "noopener,noreferrer")
})
</script>`

const MirrorBanner = mainSiteUrl => html`<div class="mirror-banner">This is the backup GitHub Pages deployment of the blog. If you can, I suggest reading on <a data-main-site href="${mainSiteUrl}">seangoedecke.com</a> instead.</div>
`

// Browsers that support it prefetch a page when a link to it is hovered (or
// touched), so navigation feels instant. Prefetch rather than prerender so
// analytics only counts pages that are actually viewed. Paths with a dot
// (feeds, images, videos) are skipped; pages all end in a slash.
const SPECULATION_RULES = `<script type="speculationrules">
{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":"/*.*"}}]},"eagerness":"moderate"}]}
</script>`

// The page shell shared by every page. `title` and `description` fill the
// <head>; `headerMeta` sits beside the site title (used for post dates/tags).
const Layout = (
  { url, title, description, headerMeta, className, scripts = [], search = true },
  children
) => {
  const metaDescription = description || site.description
  const isHome = url === "/"
  const homeLink = html`<a class="home-link" href="/">${site.title}</a>`
  // The GitHub Pages mirror is built with a path prefix.
  const mirror = site.pathPrefix !== "/"
  const mainSiteUrl = new URL(url, site.canonicalUrl).href

  return String(html`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no"/>
<title>${title}</title>
<meta property="og:title" content="${title}"/>
<meta property="og:type" content="website"/>
<meta property="og:description" content="${metaDescription}"/>
<meta name="description" content="${metaDescription}"/>
<meta name="theme-color" content="#663399"/>
${
  // Point search engines at the main site rather than the mirror.
  mirror && html`<link rel="canonical" href="${mainSiteUrl}"/>
`
}<link rel="icon" href="/favicon.svg" type="image/svg+xml"/>
<link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96"/>
<link rel="shortcut icon" href="/favicon.ico"/>
<link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180"/>
<link rel="manifest" href="/site.webmanifest"/>
${site.feeds.map(
  feed =>
    html`<link rel="alternate" type="application/rss+xml" title="${site.feedTitle}" href="${feed}"/>
`
)}<link rel="stylesheet" href="/styles/typography.css"/>
<link rel="stylesheet" href="/styles/global.css"/>
<link rel="stylesheet" href="/styles/prism-tomorrow.css"/>
<script defer src="https://sg-analytics.pikapod.net/script.js" data-website-id="${
  // The mirror is tracked as its own site.
  mirror
    ? "011d2342-66d5-43fe-a783-10e740fd9ca6"
    : "f535647a-f97e-42ba-a2eb-4e9583984266"
}"></script>
${scripts.map(src => html`<script defer src="${src}"></script>
`)}${raw(SPECULATION_RULES)}
</head>
<body>
${mirror && MirrorBanner(mainSiteUrl)}<div class="${["site", className].filter(Boolean).join(" ")}">
<header class="site-header">${
    isHome
      ? html`<h1 class="site-title">${homeLink}</h1>`
      : html`<h3 class="site-title-small">${homeLink}</h3>`
  }${headerMeta && html`<div class="post-header-meta">${headerMeta}</div>`}</header>
<main>${raw(children)}</main>
${search && SearchBox()}
</div>
</body>
</html>
`)
}

module.exports = Layout
