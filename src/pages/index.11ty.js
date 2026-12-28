const { html } = require("../lib/html")
const site = require("../_data/site")
const { byPopularity } = require("../lib/posts")
const Bio = require("../components/bio")
const Layout = require("../components/layout")
const PostMeta = require("../components/post-meta")

const RECENT_COUNT = 15

exports.data = { permalink: "/" }

exports.render = ({ page, collections }) => {
  const recentPosts = collections.posts.slice(0, RECENT_COUNT)
  const popularPosts = byPopularity(
    collections.posts.filter(post => post.data.popular === true)
  ).slice(0, 3)

  return Layout(
    { url: page.url, title: site.title },
    html`<footer>${Bio()}</footer>
<hr style="margin-bottom:1.75rem"/>
<section><h2>popular</h2>${popularPosts.map(
      post => html`<article><h3><a style="box-shadow:none" href="${post.url}">${post.data.title}</a></h3></article>`
    )}<p style="margin-top:0.875rem;text-align:right"><a style="box-shadow:none" href="/popular">View all popular posts&nbsp;→</a></p></section>
<hr style="margin-bottom:1.75rem"/>
<section><h2>recent</h2>${recentPosts.map(
      post => html`<article><header><h3 style="margin-bottom:0.4375rem"><a style="box-shadow:none" href="${post.url}">${post.data.title || post.url}</a></h3></header>${PostMeta(post)}</article>`
    )}<p style="margin-top:1.75rem;text-align:right"><a style="box-shadow:none" href="/all">View all ${collections.posts.length} posts&nbsp;→</a></p></section>`
  )
}
