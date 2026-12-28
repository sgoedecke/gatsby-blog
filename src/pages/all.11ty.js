const { html } = require("../lib/html")
const { byDate } = require("../lib/posts")
const BackToBlog = require("../components/back-to-blog")
const Bio = require("../components/bio")
const DiscussionLinks = require("../components/discussion-links")
const Layout = require("../components/layout")

// Years with more posts than this are split into months.
const MAX_UNSPLIT_YEAR = 24

exports.data = { permalink: "/all/" }

const datePart = (post, options) =>
  new Date(post.data.date).toLocaleDateString("en-US", {
    timeZone: "UTC",
    ...options,
  })

const groupBy = (posts, key) => {
  const groups = new Map()
  posts.forEach(post => {
    const name = key(post)
    groups.set(name, [...(groups.get(name) || []), post])
  })
  return [...groups]
}

exports.render = ({ page, collections }) => {
  const posts = byDate(collections.posts)
  const years = groupBy(posts, post => datePart(post, { year: "numeric" }))

  const PostList = items =>
    html`<ul class="archive-list" role="list">${items.map(
      post => html`<li><a href="${post.url}">${post.data.title}</a>${DiscussionLinks(post)}</li>`
    )}</ul>`

  const Year = ([year, items]) => html`<section class="archive-year">
<h3>${year}<span class="archive-count">${items.length}</span></h3>
${
  items.length > MAX_UNSPLIT_YEAR
    ? groupBy(items, post => datePart(post, { month: "long" })).map(
        ([month, monthPosts]) => html`<section class="archive-month"><h4>${month}</h4>${PostList(monthPosts)}</section>`
      )
    : PostList(items)
}</section>`

  return Layout(
    { url: page.url, title: "All posts", search: false },
    html`<footer>${Bio()}</footer>
<hr style="margin-bottom:1.75rem"/>
<h2 class="archive-title">all posts</h2>
<div class="archive">${years.map(Year)}</div>
${BackToBlog()}`
  )
}
