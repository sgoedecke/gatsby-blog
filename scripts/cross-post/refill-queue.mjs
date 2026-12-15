#!/usr/bin/env node
// Populates or tops up cross-post-queue.txt with unshared eligible posts.
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { parseArgs } from "node:util"

import {
  DEFAULT_QUEUE_FILE,
  appendToQueue,
  formatQueue,
  loadPosts,
  orderUnsharedPosts,
  parseQueue,
} from "./queue.mjs"

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(scriptDir, "../..")
const PLATFORMS = ["x", "linkedin"]

const usage = `Usage: node refill-queue.mjs [--replace] [--queue <path>]

Adds unshared eligible posts (remaining /popular posts first, then the rest
newest-first) to cross-post-queue.txt. Existing entries and manual ordering are
preserved unless --replace is given.`

const { values } = parseArgs({
  options: {
    replace: { type: "boolean", default: false },
    queue: {
      type: "string",
      default: path.join(repoRoot, DEFAULT_QUEUE_FILE),
    },
    help: { type: "boolean", default: false },
  },
})

if (values.help) {
  console.log(usage)
  process.exit(0)
}

const queueFile = path.resolve(values.queue)
const posts = loadPosts(repoRoot)
const ordered = orderUnsharedPosts(posts, PLATFORMS)
const allOrdered = [...ordered.popular, ...ordered.rest]

const existingRaw = existsSync(queueFile) ? readFileSync(queueFile, "utf8") : ""
const existingSlugs = parseQueue(existingRaw)

if (values.replace || !existingSlugs.length) {
  writeFileSync(queueFile, formatQueue(ordered, PLATFORMS))
  console.log(
    `Wrote ${allOrdered.length} post(s) to ${path.relative(
      repoRoot,
      queueFile
    )} (${ordered.popular.length} popular, ${ordered.rest.length} other).`
  )
} else {
  const { text, added } = appendToQueue(existingRaw, allOrdered, PLATFORMS)
  if (!added.length) {
    console.log("Queue already contains every unshared eligible post.")
  } else {
    writeFileSync(queueFile, text)
    console.log(
      `Appended ${added.length} post(s) to ${path.relative(
        repoRoot,
        queueFile
      )}.`
    )
  }
}
