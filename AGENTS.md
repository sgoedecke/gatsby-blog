# Agent instructions

## Cross-posting a blog post to X or LinkedIn

New posts are cross-posted automatically when they land on `master`. To share
an existing post (for example "post my centaur article to Twitter"), trigger
the `cross-post.yml` workflow. Don't call the X or LinkedIn APIs yourself.

1. Find the post's slug, which is its directory name under `content/blog/`.
   Match the user's description against directory names and the `title:` in
   each `index.md`'s frontmatter. If more than one post plausibly matches, ask
   the user which one they mean.
2. Check the post's frontmatter for a `crossPosts:` block. It records the URL
   of everything already posted, e.g. `x: "https://x.com/i/status/…"`. If the
   post is already on the platform the user asked for, tell them and give
   them the link instead of posting.
3. Choose platforms: `x` for X/Twitter, `linkedin` for LinkedIn, or
   `x,linkedin` for both. Only post to the platforms the user asked for.
4. Run the workflow and wait for it:

   ```sh
   gh workflow run cross-post.yml --ref master \
     -f slug=<slug> -f platforms=<platforms> -f dry_run=false
   sleep 5
   run_id=$(gh run list --workflow=cross-post.yml --event=workflow_dispatch \
     --limit 1 --json databaseId --jq '.[0].databaseId')
   gh run watch "$run_id" --exit-status
   gh run view "$run_id" --log | grep -E "Posted to|error"
   ```

5. Report the posted URLs from the log, or the error if it failed. The
   workflow commits the URLs to the post's `crossPosts` frontmatter itself, so
   run `git pull` before editing that post.

Notes:

- A daily scheduled run shares the next post from `cross-post-queue.txt` on X
  and LinkedIn, removing it from the queue once shared. To see or change what's
  coming up next, edit `cross-post-queue.txt` directly (reorder, add, or delete
  lines). To share "the next one" now, run the workflow with an empty slug:
  `-f slug= -f dry_run=false`. When the queue is empty, daily runs stop with a
  warning until refilled (`npm run refill-queue` in `scripts/cross-post`).

- Posts with `autoShare: false` in their frontmatter are skipped and pruned from
  the queue (and excluded by `npm run refill-queue`). To keep a post out of
  daily sharing permanently, add that line rather than editing `crossPosts`.
  Sharing one by slug still works.
- The workflow skips platforms already recorded in `crossPosts`, so rerunning
  a partly failed run only retries what failed. Only add `-f force=true` if
  the user explicitly asks to post the same article again.
- If the X link reply failed, the error includes the teaser's URL (and the
  teaser is recorded, so a rerun won't fix it). Tell the user to reply by hand.
- Posting to X costs about $0.22 per blog post.
- The posted text comes from the post's `crossPostText:` frontmatter (`x:` and
  `linkedin:` entries) when it has some, otherwise from the start of the post.
  If the user wants different wording, edit that frontmatter and push it to
  `master` before running the workflow. Keep `x:` within 280 characters.
  The pre-commit hook fills in missing entries (and refreshes ones that are
  still the automatic text) for platforms the post hasn't been shared to.
- To preview without posting, use `-f dry_run=true`, then
  `gh run download "$run_id" -n cross-post-previews` to get the text and
  screenshots.
- A LinkedIn 401 means the token has expired. Tell the user to run
  `npm run linkedin-auth -- --set-secrets` in `scripts/cross-post`.
