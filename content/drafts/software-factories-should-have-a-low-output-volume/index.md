---
title: Software factories should have a low output volume
order: 281
description: 
date: '2026-12-10'
tags: ["ai"]
crossPostText:
  x: |-
    If a software factory is producing more code than a human engineer can read, something has gone wrong. A software factory that only produced one small PR a day would likely be far more useful than one that produced a thousand, so long as that one PR was actually good.
  linkedin: |-
    If a software factory is producing more code than a human engineer can read, something has gone wrong. A software factory that only produced one small PR a day would likely be far more useful than one that produced a thousand, so long as that one PR was actually good.
---

A "software factory" is an agentic system that automates the entire software engineering loop[^1]: taking in requirements, drafting changes, reviewing and testing code, and shipping it to production. Proponents of this idea believe that the job of the software engineer will become maintaining that factory, instead of doing any of the actual code-writing and bug-fixing.

I have lots of thoughts[^2] about software factories. But the main thing I'm confused about is why everyone seems to think that software factories [ought](https://x.com/akshay_pachaar/status/2129640314420052121) [to be](https://circleci.com/blog/software-factory/) [shipping](https://www.youtube.com/watch?v=O_zcc6Xl12g) a torrent of code. Most discussion around software factories dwells on how engineering teams can adjust to handle this massive change in code quantity. How can we update our [tooling](https://entire.com/blog/hello-entire-world) to handle 100x or 1000x the volume of PRs? Obviously no human engineer can review 1000x the code, so [should we not even try](https://www.benshoemaker.us/writing/in-defense-of-not-reading-the-code/) to read the code? How can we automate the "gardening the codebase" part of the engineering job?

None of this makes sense to me, because **I don't see why we'd want software factories to produce a million lines of code a month**. I can understand a temporary increase in volume as companies take advantage of AI to do megaprojects like [rewriting the Shopify renderer in Rust](https://shopify.engineering/rust), but are you really going to do a megaproject every month? Once you've done all the migrations you want, is there really a million lines of code worth of useful work to do every day?

Many of the highest-impact features I've seen in my career have required surprisingly little code: maybe two thousand lines in total per feature, for instance. Most of the bugfixes I've shipped have involved much less code than that: a line here and there, or even removing big chunks of code. I am optimistic about the ability of AI to improve software engineering, but not because I think it can finally help us output the volume of code changes we've always wanted. I'm optimistic because I think careful use of AI can help us get to the _correct_ code changes more quickly and confidently.

Good products are typically not the products with the highest volume of features. They're the products with a small, carefully-curated set of features, each of which is highly polished. For every single good product I've worked on, **I could already have written a bunch more features if I wanted to**. The reason I didn't is not because I wasn't capable of writing code that quickly, it's because the goal was to deliver a good product, and the bottlenecks there - taste, design, a sense of what the user cares about, good judgement - could not be addressed by a higher volume of code.

In other words, when it comes to software factories, I am in the [_Using AI to write better code more slowly_](https://nolanlawson.com/2026/05/25/using-ai-to-write-better-code-more-slowly/) camp. I think a software factory should write a ton of code _internally_, and then iterate until it comes up with a small set of targeted diffs that elegantly solve the right problem. My ideal software factory would (under most circumstances) produce one small PR a day, but that one PR would be _actually good_.

**If a software factory is producing more code than a human engineer[^3] can read, something has gone wrong.** It's not necessarily essential for a human to read all the code, but it's a bad sign when the volume of code being produced is very high. It suggests that the agents are building requirements that nobody asked for, or that they're stamping out a thousand crappy marginal features instead of making sure they do a really good job on the one feature that users care about.

As I said above, there is an exception for megaproject rewrites or _some_ types of greenfield work. You probably want a high volume of code for those, at least initially. However, most work at big tech companies is the careful stewardship of successful projects. For that work, while it is occasionally useful to have way _more_ software, it is fantastically valuable to have the _right_ software. If we're going to spend millions of dollars of tokens on software factories, it would be a catastrophic mistake to target _volume_.

[^1]: For instance, you might tell your Copilot instance to poll Reddit for complaints about your app and automatically fix them.

[^2]: Why would we need every engineer to maintain their own? Is it [sustainable](/human-ai-partnerships-are-for-alignment-not-capability/) to have a purely AI-driven codebase? Are software factories developer tools or developer replacements?

[^3]: My sense is that people are generally talking about software factories as bespoke, one-per-engineer setups. If you prefer thinking about software factories as one-per-company, replace this phrase with "more code than the human engineers at the company can read".