const { html } = require("../lib/html")
const { formatDate, tagUrl } = require("../lib/posts")
const DiscussionLinks = require("./discussion-links")

const PostMeta = post => {
  const { date, tags = [] } = post.data
  return html`<div class="post-meta"><span>${formatDate(date)}${
    tags.length > 0 &&
    html`\u00a0│ ${tags.map(
      (tag, index) =>
        html`<a href="${tagUrl(tag)}">${tag}</a>${index < tags.length - 1 && ", "}`
    )}`
  }</span>${DiscussionLinks(post)}</div>`
}

module.exports = PostMeta
