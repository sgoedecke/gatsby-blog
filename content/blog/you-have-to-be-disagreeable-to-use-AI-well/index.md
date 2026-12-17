---
title: You have to be disagreeable to use AI well
order: 278
description: 
date: '2026-12-01'
popular: true
popularity:
  hackerNews:
    urls:
      - 'https://news.ycombinator.com/item?id=50925606'
    points: 52
    comments: 13
    threads: 1
  score: 78
  lobsters:
    urls: []
    points: 0
    comments: 0
    threads: 0
  manual: 0
tags: ["ai", "writing"]
crossPostText:
  x: |-
    You have to be disagreeable to use AI well. The core skill of using LLMs is to say "Go, wise one, and figure out what I need", and then to do anything but say "Good, go do all that" in response.
  linkedin: |-
    You have to be disagreeable to use AI well. The core skill of using LLMs is to say "Go, wise one, and figure out what I need", and then to do anything but say "Good, go do all that" in response.

    Like the palantir from The Lord of the Rings, using AI requires strength of will. If you master it, it can be a powerful tool, but if you’re not careful it will end up mastering you.
crossPosts:
  x: "https://x.com/i/status/2127692203178778875"
  linkedin: "https://www.linkedin.com/feed/update/urn:li:share:7533457896656003072/"
---

Like the [palantir](https://en.wikipedia.org/wiki/Palant%C3%ADr)[^1] from The Lord of the Rings, using AI requires strength of will. If you master it, it can be a powerful tool, but if you're not careful it will end up mastering you. The trick of using a palantir has nothing to do with intelligence. Saruman and Denethor were great minds, and both were broken by the palantir, seeing only what Sauron wanted them to see. Aragorn was able to use it successfully not because he was smart, but because of his willpower: his ability to resist _trusting_ it.

Large language models are the same. They are smarter than you or me in any number of areas. Certainly they know more facts than any human alive, and will casually adopt an authoritative air on any topic you care to suggest. **But you cannot trust them.** To use them effectively, you must be constantly disagreeing with them.

Disagreeing with someone smarter than you is not an easy trick. It requires maintaining a kind of unreasonable confidence - unreasonable because you must maintain it in the face of someone who is clearly more knowledgeable - over long periods of time. In short, it requires [ego](/big-tech-needs-big-egos/).

### It's all about ego

When I was in grad school for philosophy, the logician Graham Priest was well known[^2] for interrupting seminars to ask very basic questions or to point out that he hadn't understood some point. This was unusual: most philosophers would quietly blame themselves for losing track of the talk. But Priest had a rare degree of self-confidence. If he was confused during a talk, he believed two things with total certainty. First, the speaker must have expressed his point badly, since otherwise Priest would have understood it. Second, if Priest was confused, everyone else in the audience was certainly confused as well. So why not interrupt?

You need this kind of ego to work well with large language models. When they come to you and say "here is a thousand-line diff, every part of which is essential to correctness", you must be able to say to them "I don't believe you, go away until you come up with something simpler". When they say "here are ten suggestions that would make this diff better", you must be able to respond with "1-6 are bad vibes, I don't care about 7 or 9, you can do 8 and 10".

You must be able to do this _even when the suggestion looks smart and you don't quite understand it_, because AI models are capable of flooding you with far more smart-looking suggestions than you could ever find time to interpret. Unless you can dismiss them offhand, you will be forced to start trusting them blindly.

### Trust and mistrust

If you start trusting AI models blindly, you're doomed. Like the palantir, they appear infallible but in fact will mislead in subtle but critical ways. As I wrote in [_Human-AI partnerships are for alignment, not capability_](/human-ai-partnerships-are-for-alignment-not-capability/), they have technical values of their own _that you will not share_. Once you give up on your own values, you lose all hope of accomplishing your own goals. The archetypal case of this is someone who generates a reasonable diff, and then loops on it with an LLM by asking "how could you improve this diff? Okay, go do that" until the result is an unwieldy mess[^3] that is completely unmergeable.

Why trust models at all, then? Why not write the code by hand, or at least design every part of it yourself before handing the spec to an agent? You can do that, but you'll be leaving a lot of value on the table. The way to wring value out of LLMs is _agency_. [You can just ask AI to do things!](/you-can-just-ask-ai-to-do-things/) LLMs truly are a massive force multiplier, but only when you aggressively try to hand off more and more tasks to them.

LLM use thus requires a combination of trust and mistrust. The core skill of using LLMs is to say "Go, wise one, and figure out what I need", and then to do _anything but_ say "Good, go do all that" in response.

### Writing

This principle doesn't just apply to coding. I feed all of my blog posts through a series of LLMs before I publish them, and I recommend that aspiring AI users try and do the same. It teaches you to be disagreeable to the models.

AI models catch a lot of problems with my drafts: typos, places where I've flubbed the mathematics, missing or mis-aimed references. Sometimes the model even convinces me that the whole thrust of my article is wrong[^4]. I've found AI to be a great tool for writing. But in general **AI models do not like my posts**.

I'd say about 80% of posts that go out have at least one point that the models were _begging_ me to change. Usually this is some claim I've made that the models think is too strongly stated, or some key point that the models think is uninteresting. It's not uncommon for the models to pick up something I say in a footnote and try and convince[^5] me that this is the "real idea" of the post, and that I should rewrite everything else around it.

You must maintain your own sense of what you like that is completely independent from the AI model, and you must cleave brutally to that sense even if it means ignoring 90% of the model's very smart-sounding advice[^6]. There is simply no other safe way to let AI near your writing.

### Being disagreeable

Here's a good general rule: you should never accept more than half of your AI agent's suggestions. If you find yourself accepting more than that, it's a warning sign that your will is slipping - that you've mentally given in to the pull of the palantir, and you're losing the ability to exercise control over the work.

Don't be cowed by the fact that the AI agent knows more than you. You are the one with [skin in the game](https://en.wikipedia.org/wiki/Skin_in_the_Game_(book)), not it. You are the one who is going to have to be accountable for your work: in front of your peers, your bosses, and the users who end up interacting with what you build or what you write. It doesn't matter if the AI is happy with the solution you come up with; it matters whether _you_ are happy with it.


edit: this post got some [comments](https://news.ycombinator.com/item?id=50925606) on Hacker News. Many commenters seem to think I'm talking about berating the model about its mistakes or arguing with it, which is not what I mean at all. I agree that's a bad idea. Instead, I think you should simply reject most of its suggestions with a brief "I don't like 1 or 3, do 2".


[^1]: A mystical scrying stone that, while always accurate, can be twisted by Sauron into lying to its user by omission.

[^2]: I've written [before](/big-tech-needs-big-egos/#engineers-need-ego-to-work-in-big-tech-companies) [about](/what-makes-strong-engineers-strong/#fn-1) the logician Graham Priest, but I'll say it again because it's such a useful anecdote.

[^3]: Typically full of fallbacks and mutexes and checking and re-checking data.

[^4]: For instance, I wrote a short draft a while ago arguing that prediction markets should permit insider trading, and scrapped it after the LLMs persuaded me that this was a terrible idea.

[^5]: They're often really persistent, bringing up the rewrite idea in every subsequent message.

[^6]: It might even be higher than 90% for me. My review tool will routinely give me twenty suggestions, which I skim and maybe pick one. For coding I typically reject closer to 50% of suggestions.