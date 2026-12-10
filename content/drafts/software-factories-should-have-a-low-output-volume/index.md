---
title: Software factories should have a low output volume
order: 281
description: 
date: '2026-12-10'
tags: ["tech companies"]
crossPostText:
  x: |-
    Everyone’s talking about software factories. The idea is that you can use an agentic system to automate the entire inner loop of the software engineering process: taking in requirements, drafting changes, reviewing and testing code, approving the change, and shipping it.
  linkedin: |-
    Everyone’s talking about software factories. The idea is that you can use an agentic system to automate the entire inner loop of the software engineering process: taking in requirements, drafting changes, reviewing and testing code, approving the change, and shipping it. For instance, you might tell your Copilot instance to poll Reddit for complaints about your app and automatically fix them. In this world, the job of the software engineer is maintaining that system, instead of doing any of the actual code-writing and bug-fixing.

    I have lots of thoughts about software factories.
---

Everyone's talking about software factories. The idea is that you can use an agentic system to automate the entire inner loop of the software engineering process: taking in requirements, drafting changes, reviewing and testing code, approving the change, and shipping it. For instance, you might tell your Copilot instance to poll Reddit for complaints about your app and automatically fix them. In this world, the job of the software engineer is maintaining that system, instead of doing any of the actual code-writing and bug-fixing.

I have lots of thoughts[^1] about software factories. But my main confusion about them is why everyone seems to think that software factories [ought](https://x.com/akshay_pachaar/status/2129640314420052121) [to be](https://circleci.com/blog/software-factory/) [shipping](https://www.youtube.com/watch?v=O_zcc6Xl12g) a torrent of changes. Most discussion around software factories dwells on this point. How can we update our [tooling](https://entire.com/blog/hello-entire-world) to handle 100x or 1000x the volume of PRs? Obviously no human engineer can review 1000x the code, so [should we not even try](https://www.benshoemaker.us/writing/in-defense-of-not-reading-the-code/) to read the code? How can we automate the "gardening the codebase" part of the engineering job? All of these questions seem a bit silly to me.

The reason they seem silly is that **I don't see why we'd want software factories to produce a million lines of code a month**. I can maybe see a massive temporary increase in volume as companies take advantage of AI to do megaprojects like [rewriting the Shopify renderer in Rust](https://shopify.engineering/rust), but are you really going to do a megaproject every month? Once you've done all the migrations you want, is there really a million lines of code worth of useful work to do?

Many of the highest-impact features I've seen in my career have required surprisingly little code: maybe two thousand lines in total per feature, for instance. Most of the bugfixes I've shipped have involved much less code than that: a line here and there, or even removing code. Of course, it's taken a lot of careful human work to design, produce, and test these features and bugfixes. Automating that would be a huge win for productivity. But it wouldn't produce a thousand giant PRs per week. It'd produce a much lower volume of the _right_ PRs.

In other words, when it comes to software factories, I am in the [_Using AI to write better code more slowly_](https://nolanlawson.com/2026/05/25/using-ai-to-write-better-code-more-slowly/) camp. I think a software factory should write a ton of code internally, and then iterate until it comes up with a small set of targeted diffs that elegantly solve the problem without over-engineering. A software factory that only produced one small PR a day would likely be far more useful than one that produced a thousand, so long as that one PR was _actually good_.

**If a software factory is producing more code than a human engineer can read, something has gone wrong.** It's not necessarily essential for a human to read all the code, but it's a bad sign when the volume of code being produced is very high. It suggests that the agents are out of control building requirements that nobody asked for, or that they're stamping out a thousand crappy marginal features instead of making sure they do a really good job on the one feature that users care about.

Software is not like most things produced in factories. If you could trivially duplicate the outputs of a factory, there would not need to be a factory at all. Software is built once and then copied as many times as needed. For that reason, it is not particularly valuable to have way _more_ software, but it is fantastically valuable to have the _right_ software. If we're going to spend millions of dollars on tokens on writing software, it would be a catastrophic mistake to target _volume_.

[^1]: Why would we need every engineer to maintain their own? Is it [sustainable](/human-ai-partnerships-are-for-alignment-not-capability/) to have a purely AI-driven codebase? Are software factories developer tools or developer replacements?