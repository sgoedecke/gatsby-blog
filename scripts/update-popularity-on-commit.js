const { execFileSync } = require("node:child_process")
const fs = require("node:fs")
const path = require("node:path")
const matter = require("gray-matter")
const { git, stagedMarkdown, requireFullyStaged } = require("./staged-markdown")
const {
  introducesPopularityLink,
} = require("../src/utils/introduced-popularity-links")
const {
  addIntroducedDiscussionUrls,
} = require("../src/utils/discussion-links")
const { writePopularity } = require("../update-popularity")

function main() {
  process.chdir(git(["rev-parse", "--show-toplevel"]).trimEnd())
  const files = stagedMarkdown().filter(({ file, previous, staged }) => {
    if (!/^content\/blog\/.+\/index\.md$/.test(file)) return false
    const before = previous === null ? "" : git(["show", `HEAD:${previous}`])
    return introducesPopularityLink(before, staged)
  })
  if (!files.length) return
  for (const { file, previous, staged } of files) {
    requireFullyStaged(file, staged)
    const before = previous === null ? "" : git(["show", `HEAD:${previous}`])
    const { data, content } = matter(staged)
    const popularity = addIntroducedDiscussionUrls(
      data.popularity,
      matter(before).content,
      content
    )
    if (JSON.stringify(popularity) !== JSON.stringify(data.popularity)) {
      fs.writeFileSync(file, writePopularity(staged, popularity, false))
    }
  }

  execFileSync(
    process.execPath,
    [
      path.join(__dirname, "../update-popularity.js"),
      "--files",
      ...files.map(({ file }) => file),
    ],
    { stdio: "inherit" }
  )
  git(["add", "--", ...files.map(({ file }) => file)])
}

try {
  main()
} catch (error) {
  console.error(`Popularity pre-commit hook: ${error.message}`)
  process.exitCode = 1
}
