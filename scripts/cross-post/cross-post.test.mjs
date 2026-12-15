import assert from "node:assert/strict"
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import os from "node:os"
import path from "node:path"
import { test } from "node:test"

import {
  buildExcerpt,
  composeLinkedInCommentary,
  composeTweet,
  escapeLittleText,
  resolveCrossPostText,
  splitSentences,
  tweetLength,
} from "./compose.mjs"
import { fillCrossPostText } from "./fill.mjs"
import { buildLinkedInPost } from "./linkedin.mjs"
import {
  appendToQueue,
  formatQueue,
  orderUnsharedPosts,
  parseQueue,
  removeFromQueue,
  shareFromQueue,
} from "./queue.mjs"
import {
  readCrossPostText,
  readCrossPosts,
  recordCrossPost,
  setCrossPostText,
} from "./record.mjs"
import { postFromMarkdown } from "./source.mjs"
import {
  describeCredentials,
  oauthHeader,
  oauthSignature,
  postThread,
} from "./x.mjs"

test("splits sentences without breaking on abbreviations", () => {
  assert.deepEqual(
    splitSentences(
      "I use tools, e.g. Copilot. It's fine! Is it “good”? Maybe.  Who knows"
    ),
    [
      "I use tools, e.g. Copilot.",
      "It's fine!",
      "Is it “good”?",
      "Maybe.",
      "Who knows",
    ]
  )
})

test("does not split on middle initials", () => {
  assert.deepEqual(
    splitSentences("The big idea of James C. Scott's book is simple. Yes."),
    ["The big idea of James C. Scott's book is simple.", "Yes."]
  )
})

test("does not split on decimals or lowercase continuations", () => {
  assert.deepEqual(splitSentences("GPT-4.5 is out. version 2 too."), [
    "GPT-4.5 is out. version 2 too.",
  ])
})

test("counts tweet length with twitter-text weights", () => {
  assert.equal(tweetLength("hello — “world”"), 15)
  assert.equal(tweetLength("日本"), 4)
  assert.equal(tweetLength("👍"), 2)
})

test("builds excerpts from whole sentences and keeps paragraph breaks", () => {
  const excerpt = buildExcerpt(
    ["One. Two.", "Three. Four is longer."],
    text => text.length <= 20
  )
  assert.equal(excerpt, "One. Two.\n\nThree.")
})

test("truncates an over-long first sentence at a word boundary", () => {
  const excerpt = buildExcerpt(
    ["This first sentence is far too long to fit."],
    text => text.length <= 20
  )
  assert.equal(excerpt, "This first sentence…")
})

test("composes a link-free tweet that fits in 280 weighted characters", () => {
  const sentence = `Start ${"word ".repeat(18)}ends here.`
  const tweet = composeTweet({
    paragraphs: [`${sentence} ${sentence} ${sentence}`],
    title: "Title",
  })
  assert.equal(tweet, `${sentence} ${sentence}`)
  assert.ok(tweetLength(tweet) <= 280)
})

test("keeps an introduced list whole, or leaves it and its intro out", () => {
  const paragraphs = ["Intro. Three points:", "1. One.\n2. Two.\n3. Three."]
  assert.equal(
    buildExcerpt(paragraphs, text => text.length <= 100),
    "Intro. Three points:\n\n1. One.\n2. Two.\n3. Three."
  )
  assert.equal(buildExcerpt(paragraphs, text => text.length <= 30), "Intro.")
})

test("lets a tweet end on a colon rather than fall back to the title", () => {
  const tweet = composeTweet({
    paragraphs: ["It comes down to three points:", `1. ${"long ".repeat(60)}`],
    title: "Title",
  })
  assert.equal(tweet, "It comes down to three points:")
  assert.equal(
    composeLinkedInCommentary({ paragraphs: ["Three points:"] }),
    ""
  )
})

test("falls back to the title when there are no paragraphs", () => {
  assert.equal(composeTweet({ paragraphs: [], title: "Title" }), "Title")
})

test("limits the tweet to four sentences", () => {
  const tweet = composeTweet({ paragraphs: ["A. B. C. D. E. F."], title: "T" })
  assert.equal(tweet, "A. B. C. D.")
})

test("composes a longer LinkedIn excerpt", () => {
  const commentary = composeLinkedInCommentary({
    paragraphs: ["One. Two. Three.", "Four. Five. Six. Seven."],
  })
  assert.equal(commentary, "One. Two. Three.\n\nFour. Five. Six.")
})

test("escapes LinkedIn little text reserved characters", () => {
  assert.equal(
    escapeLittleText("a (b) [c] {d} <e> #f @g *h _i ~j |k \\l"),
    "a \\(b\\) \\[c\\] \\{d\\} \\<e\\> \\#f \\@g \\*h \\_i \\~j \\|k \\\\l"
  )
})

test("builds a LinkedIn article post", () => {
  const post = buildLinkedInPost({
    personUrn: "urn:li:person:abc",
    commentary: "Hi (there)",
    url: "https://example.com/post/",
    title: "Title",
    description: "",
  })
  assert.equal(post.author, "urn:li:person:abc")
  assert.equal(post.commentary, "Hi \\(there\\)")
  assert.deepEqual(post.content, {
    article: { source: "https://example.com/post/", title: "Title" },
  })
})

test("matches the OAuth 1.0a signature example from Twitter's docs", () => {
  const signature = oauthSignature({
    method: "POST",
    url: "https://api.twitter.com/1.1/statuses/update.json",
    params: {
      status: "Hello Ladies + Gentlemen, a signed OAuth request!",
      include_entities: "true",
      oauth_consumer_key: "xvz1evFS4wEEPTGEFPHBog",
      oauth_nonce: "kYjzVBB8Y0ZFabxSWbWovY3uYSQ2pTgmZeNu2VS4cg",
      oauth_signature_method: "HMAC-SHA1",
      oauth_timestamp: "1318622958",
      oauth_token: "370773112-GmHxMAgYyLbNEtIKZeRNFsMKPR9EyMZeS9weJAEb",
      oauth_version: "1.0",
    },
    consumerSecret: "kAcSOqF21Fu85e7zjz7ZN2U4ZRhfV3WpwPAoE3Z7kBw",
    tokenSecret: "LswwdoUaIvS8ltyTt5jkRh4J50vUPVVHtR2YPi5kE",
  })
  assert.equal(signature, "hCtSmYh+iHYCEqBWrE7C7hYmtUk=")
})

test("builds an OAuth header that includes query parameters in the signature", () => {
  const header = oauthHeader({
    method: "POST",
    url:
      "https://api.twitter.com/1.1/statuses/update.json?include_entities=true",
    credentials: {
      apiKey: "xvz1evFS4wEEPTGEFPHBog",
      apiSecret: "kAcSOqF21Fu85e7zjz7ZN2U4ZRhfV3WpwPAoE3Z7kBw",
      accessToken: "370773112-GmHxMAgYyLbNEtIKZeRNFsMKPR9EyMZeS9weJAEb",
      accessTokenSecret: "LswwdoUaIvS8ltyTt5jkRh4J50vUPVVHtR2YPi5kE",
    },
    nonce: "kYjzVBB8Y0ZFabxSWbWovY3uYSQ2pTgmZeNu2VS4cg",
    timestamp: "1318622958",
  })
  assert.match(header, /^OAuth oauth_consumer_key="xvz1evFS4wEEPTGEFPHBog", /)
  assert.match(header, /oauth_signature="[^"]+"/)
  assert.doesNotMatch(header, /include_entities/)
})

const credentials = {
  apiKey: "key",
  apiSecret: "secret",
  accessToken: "token",
  accessTokenSecret: "token-secret",
}

function stubFetch(t, respond) {
  const calls = []
  const original = globalThis.fetch
  globalThis.fetch = async (url, init) => {
    const call = { path: new URL(url).pathname, body: JSON.parse(init.body) }
    calls.push(call)
    const [status, json] = respond(call, calls.length)
    return new Response(JSON.stringify(json), { status })
  }
  t.after(() => {
    globalThis.fetch = original
  })
  return calls
}

test("posts the teaser with images, then replies with the link", async t => {
  let nextId = 100
  const calls = stubFetch(t, () => [200, { data: { id: String(nextId++) } }])

  const link = await postThread(credentials, {
    text: "Teaser",
    images: [
      { buffer: Buffer.from("one"), altText: "First" },
      { buffer: Buffer.from("two"), altText: "Second" },
    ],
    replyText: "https://example.com/post/",
  })

  assert.deepEqual(
    calls.map(call => call.path),
    [
      "/2/media/upload",
      "/2/media/metadata",
      "/2/media/upload",
      "/2/media/metadata",
      "/2/tweets",
      "/2/tweets",
    ]
  )
  assert.equal(calls[0].body.media, Buffer.from("one").toString("base64"))
  assert.deepEqual(calls[1].body, {
    id: "100",
    metadata: { alt_text: { text: "First" } },
  })
  assert.deepEqual(calls[4].body, {
    text: "Teaser",
    media: { media_ids: ["100", "102"] },
  })
  assert.deepEqual(calls[5].body, {
    text: "https://example.com/post/",
    reply: { in_reply_to_tweet_id: "104" },
  })
  assert.equal(link, "https://x.com/i/status/104")
})

test("reports the teaser URL when the link reply fails", async t => {
  stubFetch(t, (call, count) =>
    count === 2 ? [403, { title: "Forbidden" }] : [200, { data: { id: "7" } }]
  )
  await assert.rejects(
    postThread(credentials, { text: "Teaser", images: [], replyText: "u" }),
    /Posted the teaser \(https:\/\/x\.com\/i\/status\/7\) but the link reply failed/
  )
})

test("never ends an excerpt on a sentence that introduces what follows", () => {
  assert.equal(
    buildExcerpt(
      ["Intro sentence. It goes like this:", "Some quoted view."],
      text => text.length <= 40
    ),
    "Intro sentence."
  )
  assert.equal(
    buildExcerpt(["It goes like this:"], () => true),
    ""
  )
})

test("records cross-posts in frontmatter without touching anything else", () => {
  const raw = readFileSync(
    new URL(
      "../../content/blog/big-tech-needs-big-egos/index.md",
      import.meta.url
    ),
    "utf8"
  )
  assert.deepEqual(readCrossPosts(raw), {})

  const once = recordCrossPost(raw, "x", "https://x.com/i/status/1")
  const twice = recordCrossPost(
    once,
    "linkedin",
    "https://www.linkedin.com/feed/update/urn:li:share:2/"
  )
  assert.deepEqual(readCrossPosts(twice), {
    x: "https://x.com/i/status/1",
    linkedin: "https://www.linkedin.com/feed/update/urn:li:share:2/",
  })

  const frontmatterEnd = raw.indexOf("\n---", 4)
  assert.equal(
    twice,
    `${raw.slice(
      0,
      frontmatterEnd
    )}\ncrossPosts:\n  x: "https://x.com/i/status/1"\n  linkedin: "https://www.linkedin.com/feed/update/urn:li:share:2/"${raw.slice(
      frontmatterEnd
    )}`
  )
})

test("replaces an existing crossPosts block, including inline ones", () => {
  const raw = "---\ntitle: T\ncrossPosts: {}\ndate: '2026-01-01'\n---\nBody\n"
  const updated = recordCrossPost(recordCrossPost(raw, "x", "a"), "x", "b")
  assert.equal(
    updated,
    "---\ntitle: T\ncrossPosts:\n  x: \"b\"\ndate: '2026-01-01'\n---\nBody\n"
  )
})

test("writes crossPostText as editable blocks that round-trip", () => {
  const raw = "---\ntitle: T\ncrossPosts:\n  x: \"a\"\n---\nBody\n"
  const text = {
    x: "It's “quoted”: #1 @you",
    linkedin: "Intro:\n\n- one\n- two\n\nAfter.",
  }
  const baked = setCrossPostText(raw, text)
  assert.equal(
    baked,
    '---\ntitle: T\ncrossPosts:\n  x: "a"\ncrossPostText:\n  x: |-\n    It\'s “quoted”: #1 @you\n  linkedin: |-\n    Intro:\n\n    - one\n    - two\n\n    After.\n---\nBody\n'
  )
  assert.deepEqual(readCrossPostText(baked), text)

  // Recording a link and rebaking leave the other block alone.
  const recorded = recordCrossPost(baked, "linkedin", "b")
  assert.deepEqual(readCrossPostText(recorded), text)
  assert.deepEqual(readCrossPosts(recorded), { x: "a", linkedin: "b" })
  const rebaked = setCrossPostText(recorded, { x: "New." })
  assert.deepEqual(readCrossPostText(rebaked), { x: "New." })
  assert.deepEqual(readCrossPosts(rebaked), { x: "a", linkedin: "b" })
  assert.equal(setCrossPostText(rebaked, { x: "New." }), rebaked)
})

test("ignores empty crossPostText entries", () => {
  assert.deepEqual(
    readCrossPostText("---\ncrossPostText:\n  x: ''\n  linkedin:\n---\n"),
    {}
  )
})

test("prefers crossPostText over the automatic excerpt", () => {
  const paragraphs = ["The automatic excerpt."]
  assert.deepEqual(
    resolveCrossPostText({ paragraphs, title: "T", custom: { x: "Mine." } }),
    {
      x: "Mine.",
      linkedin: "The automatic excerpt.",
      custom: { x: true, linkedin: false },
    }
  )
  assert.throws(
    () =>
      resolveCrossPostText({
        paragraphs,
        title: "T",
        custom: { x: "a".repeat(281) },
      }),
    /crossPostText\.x is 281 characters/
  )
  assert.throws(
    () =>
      resolveCrossPostText({
        paragraphs,
        title: "T",
        custom: { linkedin: "#".repeat(1501) },
      }),
    /crossPostText\.linkedin is too long/
  )
})

test("describes X credentials without revealing them", () => {
  const description = describeCredentials({
    apiKey: "k".repeat(25),
    apiSecret: "s".repeat(50),
    accessToken: "oauth2-looking-token",
    accessTokenSecret: "t".repeat(45),
  })
  assert.match(description, /not an OAuth 2.0 token/)
  assert.match(description, /X_API_KEY 25 /)
  assert.doesNotMatch(description, /kkk|sss|ttt|oauth2-looking/)
  assert.doesNotMatch(
    describeCredentials({
      apiKey: "k",
      apiSecret: "s",
      accessToken: "12345-abcDEF",
      accessTokenSecret: "t",
    }),
    /OAuth 2.0 token/
  )
})

test("orders unshared /popular posts by score, then the rest newest-first", () => {
  const post = (slug, extra = {}) => ({
    slug,
    title: slug,
    date: "2025-01-01",
    popular: false,
    score: 0,
    order: 0,
    crossPosts: {},
    autoShare: true,
    ...extra,
  })
  const posts = [
    post("low-popular", { popular: true, score: 10, order: 5 }),
    post("top-popular", { popular: true, score: 900, order: 1 }),
    post("tied-newer", { popular: true, score: 10, order: 9 }),
    post("shared-popular", {
      popular: true,
      score: 1000,
      crossPosts: { x: "https://x.com/i/status/1" },
    }),
    post("older-post", { date: "2024-05-01", order: 10 }),
    post("newer-post", { date: "2026-02-01", order: 20 }),
    post("same-day-newer", { date: "2026-02-01", order: 25 }),
    post("shared-ordinary", {
      date: "2026-03-01",
      crossPosts: { x: "https://x.com/i/status/2" },
    }),
    post("timely", { popular: true, score: 999, autoShare: false }),
  ]

  const forX = orderUnsharedPosts(posts, ["x"])
  assert.deepEqual(
    forX.popular.map(p => p.slug),
    ["top-popular", "tied-newer", "low-popular"]
  )
  assert.deepEqual(
    forX.rest.map(p => p.slug),
    ["same-day-newer", "newer-post", "older-post"]
  )

  // Shared on X but not LinkedIn still counts as unshared for both.
  const forBoth = orderUnsharedPosts(posts, ["x", "linkedin"])
  assert.deepEqual(
    forBoth.popular.map(p => p.slug),
    ["shared-popular", "top-popular", "tied-newer", "low-popular"]
  )
  assert.equal(forBoth.rest[0].slug, "shared-ordinary")
})

test("parses, formats, appends, and removes entries from a queue file", () => {
  const ordered = {
    popular: [
      {
        slug: "first-post",
        title: "First Post",
        date: "2025-06-14",
        crossPosts: { x: "https://x.com/i/status/1" },
      },
    ],
    rest: [
      {
        slug: "second-post",
        title: "Second Post",
        date: "2026-01-02",
        crossPosts: {},
      },
    ],
  }
  const formatted = formatQueue(ordered, ["x", "linkedin"])
  assert.match(
    formatted,
    /first-post # 2025-06-14 — First Post \[already on x\]/
  )
  assert.match(formatted, /second-post # 2026-01-02 — Second Post/)
  assert.deepEqual(parseQueue(formatted), ["first-post", "second-post"])

  // Deduplicates and ignores comments/blank lines.
  assert.deepEqual(
    parseQueue("\n# header\n  alpha # note\nbeta\nalpha\n\n# footer\n"),
    ["alpha", "beta"]
  )

  // Removing preserves comments and blank lines.
  const afterRemove = removeFromQueue(formatted, "first-post")
  assert.deepEqual(parseQueue(afterRemove), ["second-post"])
  assert.match(afterRemove, /^# Daily cross-post queue/m)
  assert.match(afterRemove, /^# Popular$/m)
  assert.equal(removeFromQueue(afterRemove, "missing"), afterRemove)

  // Appending adds only missing slugs and keeps existing lines intact.
  const { text, added } = appendToQueue(
    afterRemove,
    [
      ...ordered.popular,
      ...ordered.rest,
      {
        slug: "third-post",
        title: "Third Post",
        date: "2026-02-01",
        crossPosts: {},
      },
    ],
    ["x", "linkedin"]
  )
  assert.deepEqual(added, ["first-post", "third-post"])
  assert.deepEqual(parseQueue(text), [
    "second-post",
    "first-post",
    "third-post",
  ])
})

test("shares the next queued post, pruning skipped entries and stopping when empty", async t => {
  const dir = mkdtempSync(path.join(os.tmpdir(), "cross-post-queue-"))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const queueFile = path.join(dir, "queue.txt")

  const posts = [
    { slug: "done", crossPosts: { x: "u1", linkedin: "u2" }, autoShare: true },
    { slug: "timely", crossPosts: {}, autoShare: false },
    { slug: "broken-capture", crossPosts: {}, autoShare: true },
    { slug: "next-up", crossPosts: {}, autoShare: true },
    { slug: "partial-fail", crossPosts: {}, autoShare: true },
  ]

  // Empty queue stops cleanly.
  writeFileSync(queueFile, "# nothing left\n")
  assert.deepEqual(
    await shareFromQueue({
      queueFile,
      posts,
      platforms: ["x", "linkedin"],
      share: async () => {
        throw new Error("should not share")
      },
      readRecorded: () => ({}),
    }),
    { status: "empty" }
  )

  // Skips missing, autoShare: false, already-shared, and capture failures;
  // shares `next-up` and removes it from the queue while keeping `broken-capture`
  // and `partial-fail`.
  writeFileSync(
    queueFile,
    "# Header\nghost\ndone\ntimely\nbroken-capture\nnext-up # note\npartial-fail\n"
  )
  const shared = []
  const result = await shareFromQueue({
    queueFile,
    posts,
    platforms: ["x", "linkedin"],
    share: async slug => {
      if (slug === "broken-capture") throw new Error("capture failed")
      shared.push(slug)
      return []
    },
    readRecorded: () => ({ x: "u1", linkedin: "u2" }),
  })
  assert.deepEqual(result, { status: "shared", slug: "next-up" })
  assert.deepEqual(shared, ["next-up"])
  assert.deepEqual(parseQueue(readFileSync(queueFile, "utf8")), [
    "broken-capture",
    "partial-fail",
  ])

  // Partial posting failure keeps the slug in the queue for retry.
  writeFileSync(queueFile, "partial-fail\n")
  await assert.rejects(
    shareFromQueue({
      queueFile,
      posts,
      platforms: ["x", "linkedin"],
      share: async () => ["linkedin"],
      readRecorded: () => ({ x: "u1" }),
    }),
    /Failed: partial-fail → linkedin/
  )
  assert.deepEqual(parseQueue(readFileSync(queueFile, "utf8")), [
    "partial-fail",
  ])

  // Dry run does not mutate the queue.
  writeFileSync(queueFile, "done\nnext-up\n")
  const dryResult = await shareFromQueue({
    queueFile,
    posts,
    platforms: ["x", "linkedin"],
    dryRun: true,
    share: async () => [],
    readRecorded: () => ({}),
  })
  assert.deepEqual(dryResult, { status: "shared", slug: "next-up" })
  assert.deepEqual(parseQueue(readFileSync(queueFile, "utf8")), [
    "done",
    "next-up",
  ])

  // Single-platform manual run keeps the post queued when another configured
  // platform still hasn't been posted.
  writeFileSync(queueFile, "next-up\n")
  await shareFromQueue({
    queueFile,
    posts,
    platforms: ["x"],
    requiredForRemoval: ["x", "linkedin"],
    share: async () => [],
    readRecorded: () => ({ x: "u1" }),
  })
  assert.deepEqual(parseQueue(readFileSync(queueFile, "utf8")), ["next-up"])
})

test("reads the opening paragraphs from Markdown as the page shows them", () => {
  const raw = `---
title: "A \\"quoted\\" title"
---

<!-- a comment -->
## A heading before the first paragraph

First paragraph with [a link](https://example.com), \`code\`, a note[^1]
and <sup>raw</sup> markers. It's "smart" -- and so on...

![An image](https://example.com/image.png)

It lists:

1. One
2. **Two**

- Not introduced, so it ends the opening.

[^1]: The note.
`
  assert.deepEqual(postFromMarkdown(raw), {
    title: 'A "quoted" title',
    paragraphs: [
      "First paragraph with a link, code, a note and markers. It’s “smart” — and so on…",
      "It lists:",
      "1. One\n2. Two",
    ],
  })
})

test("fills in automatic cross-post text only where it hasn't been edited or shared", () => {
  const post = (body, frontmatter = "") =>
    `---\ntitle: Example\n${frontmatter}---\n\n${body}\n`
  const filled = fillCrossPostText(post("Opening."))
  assert.deepEqual(readCrossPostText(filled), {
    x: "Opening.",
    linkedin: "Opening.",
  })
  assert.equal(fillCrossPostText(filled), filled)

  const changed = filled.replace("\nOpening.", "\nNew opening.")
  assert.deepEqual(readCrossPostText(fillCrossPostText(changed, filled)), {
    x: "New opening.",
    linkedin: "New opening.",
  })

  const edited = post(
    "New opening.",
    'crossPosts:\n  x: "https://x.com/i/status/1"\n' +
      "crossPostText:\n  linkedin: Hand-written.\n"
  )
  assert.equal(fillCrossPostText(edited, filled), edited)
  assert.equal(fillCrossPostText("No frontmatter."), "No frontmatter.")
})
