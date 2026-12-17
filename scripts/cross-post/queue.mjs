import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import path from "node:path"
import YAML from "yaml"

const FRONTMATTER = /^---\n([\s\S]*?)\n---/

export const DEFAULT_QUEUE_FILE = "cross-post-queue.txt"

function normalizeDate(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return typeof value === "string" ? value.trim().slice(0, 10) : ""
}

export function loadPosts(repoRoot) {
  const blogDir = path.join(repoRoot, "content/blog")
  return readdirSync(blogDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => path.join(blogDir, entry.name, "index.md"))
    .filter(file => existsSync(file))
    .map(file => {
      const match = readFileSync(file, "utf8").match(FRONTMATTER)
      const frontmatter = (match && YAML.parse(match[1])) || {}
      return {
        slug: path.basename(path.dirname(file)),
        title: typeof frontmatter.title === "string" ? frontmatter.title : "",
        date: normalizeDate(frontmatter.date),
        popular: frontmatter.popular === true,
        score: Number(frontmatter.popularity?.score || 0),
        order: Number(frontmatter.order || 0),
        crossPosts: frontmatter.crossPosts || {},
        autoShare: frontmatter.autoShare !== false,
      }
    })
}

export function isSharedEverywhere(post, platforms) {
  return platforms.every(platform => post.crossPosts[platform])
}

export function parseQueueLine(line) {
  const withoutComment = line.replace(/#.*$/, "").trim()
  return withoutComment || null
}

// Reads post slugs from a queue file, top to bottom. Blank lines and `#`
// comments (full-line or inline) are ignored, and duplicates are dropped while
// keeping the first occurrence.
export function parseQueue(raw) {
  const seen = new Set()
  const slugs = []
  for (const line of raw.split(/\r?\n/)) {
    const slug = parseQueueLine(line)
    if (!slug || seen.has(slug)) continue
    seen.add(slug)
    slugs.push(slug)
  }
  return slugs
}

// Removes all lines matching `slug` from the queue text while preserving
// comments, section headers, and blank lines.
export function removeFromQueue(raw, slug) {
  const trailingNewline = raw.endsWith("\n")
  const lines = (trailingNewline ? raw.slice(0, -1) : raw).split("\n")
  const kept = lines.filter(line => parseQueueLine(line) !== slug)
  if (kept.length === lines.length) return raw
  return kept.length ? `${kept.join("\n")}${trailingNewline ? "\n" : ""}` : ""
}

export function removeSlugFromQueueFile(queueFile, slug) {
  if (!existsSync(queueFile)) return false
  const raw = readFileSync(queueFile, "utf8")
  const updated = removeFromQueue(raw, slug)
  if (updated === raw) return false
  writeFileSync(queueFile, updated)
  return true
}

// Orders eligible unshared posts for seeding or refilling the queue:
// /popular posts first (popularity score, then newest first), then the rest
// newest first. Posts with `autoShare: false` are excluded.
export function orderUnsharedPosts(allPosts, platforms) {
  const unshared = allPosts.filter(
    post => post.autoShare !== false && !isSharedEverywhere(post, platforms)
  )
  const popular = unshared
    .filter(post => post.popular)
    .sort((a, b) => b.score - a.score || b.order - a.order)
  const rest = unshared
    .filter(post => !post.popular)
    .sort(
      (a, b) =>
        b.date.localeCompare(a.date) ||
        b.order - a.order ||
        a.slug.localeCompare(b.slug)
    )
  return { popular, rest }
}

export function formatQueueEntry(post, platforms) {
  const details = [post.date, post.title].filter(Boolean).join(" — ")
  const shared = platforms.filter(platform => post.crossPosts[platform])
  const status = shared.length ? ` [already on ${shared.join(", ")}]` : ""
  const comment = `${details}${status}`.trim()
  return comment ? `${post.slug} # ${comment}` : post.slug
}

const QUEUE_HEADER = `# Daily cross-post queue, top to bottom.
# Reorder, add, or remove lines to control what gets shared next.
# Blank lines and \`#\` comments are ignored; inline \`# ...\` notes are allowed.
# To keep a post out of future refills, add \`autoShare: false\` to its frontmatter.
# Run \`npm run refill-queue\` in scripts/cross-post to append unshared posts.`

export function formatQueue({ popular, rest }, platforms) {
  const sections = [QUEUE_HEADER]
  if (popular.length) {
    sections.push(
      `# Popular\n${popular
        .map(post => formatQueueEntry(post, platforms))
        .join("\n")}`
    )
  }
  if (rest.length) {
    sections.push(
      `# Other unshared posts (newest first)\n${rest
        .map(post => formatQueueEntry(post, platforms))
        .join("\n")}`
    )
  }
  return `${sections.join("\n\n")}\n`
}

export function appendToQueue(raw, posts, platforms) {
  const existing = new Set(parseQueue(raw))
  const additions = posts.filter(post => !existing.has(post.slug))
  if (!additions.length) return { text: raw, added: [] }
  const block = additions
    .map(post => formatQueueEntry(post, platforms))
    .join("\n")
  const prefix = raw ? (raw.endsWith("\n") ? raw : `${raw}\n`) : ""
  return {
    text: `${prefix}${block}\n`,
    added: additions.map(post => post.slug),
  }
}

// Walks `queueFile` from top to bottom and shares the first eligible post.
// Prunes missing, `autoShare: false`, and already-shared entries as it goes
// (unless `dryRun`), and removes the shared post once it is recorded on every
// platform in `requiredForRemoval`.
export async function shareFromQueue({
  queueFile,
  posts,
  platforms,
  requiredForRemoval = platforms,
  dryRun = false,
  force = false,
  maxAttempts = 3,
  share,
  readRecorded,
  warn = () => {},
  log = () => {},
}) {
  const queuedSlugs = existsSync(queueFile)
    ? parseQueue(readFileSync(queueFile, "utf8"))
    : []
  if (!queuedSlugs.length) return { status: "empty" }

  const postsBySlug = new Map(posts.map(post => [post.slug, post]))
  const attempted = []

  for (const slug of queuedSlugs) {
    const post = postsBySlug.get(slug)
    if (!post) {
      warn(`Skipping ${slug} from queue: post not found.`)
      if (!dryRun) removeSlugFromQueueFile(queueFile, slug)
      continue
    }
    if (!post.autoShare) {
      warn(`Skipping ${slug} from queue: autoShare is false.`)
      if (!dryRun) removeSlugFromQueueFile(queueFile, slug)
      continue
    }
    if (!force && isSharedEverywhere(post, platforms)) {
      log(
        `${slug} is already posted to ${platforms.join(
          ", "
        )}. Removing from queue.`
      )
      if (!dryRun) removeSlugFromQueueFile(queueFile, slug)
      continue
    }

    attempted.push(slug)
    let failed
    try {
      failed = await share(slug)
    } catch (error) {
      warn(`Skipping ${slug}: ${error.message}`)
      if (attempted.length >= maxAttempts) break
      continue
    }
    if (failed.length) {
      throw new Error(
        `Failed: ${failed.map(platform => `${slug} → ${platform}`).join(", ")}`
      )
    }
    if (!dryRun) {
      const recorded = readRecorded(slug)
      if (isSharedEverywhere({ crossPosts: recorded }, requiredForRemoval)) {
        removeSlugFromQueueFile(queueFile, slug)
      }
    }
    return { status: "shared", slug }
  }

  if (attempted.length) {
    throw new Error(`Couldn't share any of: ${attempted.join(", ")}`)
  }
  return { status: "exhausted" }
}
