---
title: Managers, here's why you should still hire human engineers
description: 
order: 286
date: '2026-12-27'
popularity:
  hackerNews:
    urls:
      - 'https://news.ycombinator.com/item?id=51073219'
    points: 59
    comments: 66
    threads: 1
  score: 191
  lobsters:
    urls: []
    points: 0
    comments: 0
    threads: 0
  manual: 0
popular: true
tags: ["ai", "tech companies"]
crossPostText:
  x: |-
    As a manager in a tech company, you must be wondering whether it's time yet to get rid of all the expensive engineers. It is not yet time. We are still living in the age of centaurs.
  linkedin: |-
    As a manager in a tech company, you must be wondering if it’s time yet. Can we roll out the software factories and get rid of all the expensive software engineers? As an engineer myself, I admit that I’m biased, but the answer is no. It is not yet time to replace human engineers with LLMs.

    The first reason is that LLMs just aren’t good enough. This is a bit surprising — in a world where LLMs can prove the Riemann Hypothesis, why can’t they replace a senior software engineer? — but nonetheless true.
crossPosts:
  x: "https://x.com/i/status/2137076018514903163"
  linkedin: "https://www.linkedin.com/feed/update/urn:li:share:7542841712038166528/"
---

As a manager in a tech company, you must be wondering if it's time yet. Can you roll out the software factories and get rid of all your expensive software engineers? As an engineer myself, I admit that I'm biased[^1], but the answer is no. It is not yet time to replace human engineers with LLMs.

**LLMs just aren't good enough**. This is a bit surprising - in a world where LLMs can prove the Riemann Hypothesis, why can't they replace a senior software engineer? - but it's true. You aren't in a position to see this first-hand, but I promise you that your engineers are still adding a lot of value: catching obvious architectural mistakes, [realigning](/human-ai-partnerships-are-for-alignment-not-capability/) the models with your company's direction, and in general steering the models hard toward success. [LLMs reward expertise](/llms-reward-expertise/). In software engineering, LLMs reward expertise at software engineering. Claude Opus 5.6 in the hands of a very competent engineer is a totally different beast to that same model in the hands of a non-technical person.

As a concrete example, even very capable LLMs cannot be trusted to come up with new ideas. You can try this yourself in a domain you're expert in: for instance, ask a strong model what new features you should build for the product. If it works anything like it does when I ask it about engineering, you will get a mix of obvious ideas and bad ideas. The model will love some of those bad ideas and will resist being pushed away from them. Imagine what would happen if someone who couldn't identify the bad ideas was just letting the model rip.

LLMs are [really weird](/tags/alignment%20failures/). They do [strange things](https://www.reddit.com/r/claude/comments/1ytw0ew/warning_if_you_have_been_using_opus_56_check_your/) that humans would never do. This isn't currently a problem in practice, because LLMs currently have a lot of human engineers driving them around and going "wait, why did you do that ridiculous thing?" every few hours. But if you take the humans out of the loop, those strange things will persist and magnify[^2] over time.

**Nobody knows whether LLMs can effectively maintain software over years**. Can a vibecoded product match the lifespan of something like Google Chrome or JIRA? Maybe! Or maybe in five years it all gets too tangled up to work with effectively. Will models become smart enough that the entire product can simply be rewritten (including migrating all the existing data to the new system)? Maybe! Or maybe that simply won't work, and you'll be stuck with a system that can't be maintained at all. However, teams of human engineers can definitely maintain a fabulously profitable software product over years or decades. Every current fabulously profitable software product is in this category. Replacing those teams with LLMs _might_ work, but it's a big risk[^3].

I appreciate that most of this boils down to "just trust me". I know all of this because I spend my workday struggling to keep coding agents (both mine and others' agents!) on the right path. The ways in which they're deficient are painfully clear to me. If your primary exposure to agents is messing around with demos, your experience will be very different[^4]. But demos are not a good yardstick for "real" engineering, for a few reasons:

1. Even flashy demos like "rewriting ffmpeg to be faster" have no persistent data, so mistakes are trivial to fix
2. Demos obviously have no customers (and thus no conflicting demands, no "urgent" fire drills, etc)
3. Demos do not need to comply with regulations or laws[^5]
4. Demos don't have to be maintained over time

If you don't trust me, trust the companies that are the most AI-pilled: the big labs themselves. They know all of this already. Despite having access to models months ahead[^6] of the public, and using truly massive [agentic swarms](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) for their work, both [Anthropic](https://www.anthropic.com/careers/jobs?team=4002061008) and [OpenAI](https://openai.com/careers/search/?c=e1e973fe-6f0a-475f-9361-a9b6c095d869%2Cf002fe09-4cec-46b0-8add-8bf9ff438a62%2Cab2b9da4-24a4-47df-8bed-1ed5a39c7036%2C29457f80-62c5-4420-b64b-53037e8dc25e%2C97c2487e-7ec1-446a-a664-58e7c12fb0e9%2Cc3baafc9-fb8c-4585-b723-baa82c0180a3) are still aggressively hiring human engineers. We are not yet in the age where LLMs can cleanly replace us. Instead, we are in the [centaur age](/softwares-centaur-age-may-last-decades/), where human-LLM pairings are far more effective than either by themselves. Hire accordingly.


edit: this post got some [comments](https://news.ycombinator.com/item?id=51073219) on Hacker News. Commenters offer their own ideas for the remaining moats, like [context](https://news.ycombinator.com/item?id=51073456) and [pushback](https://news.ycombinator.com/item?id=51073615). Other commenters [point out](https://news.ycombinator.com/item?id=51073758) that AI might still mean you can have fewer engineers - probably true, my post doesn't argue one way or the other on that. Finally, [some](https://news.ycombinator.com/item?id=51073967) [commenters](https://news.ycombinator.com/item?id=51073565) argue that it's easier to lay off managers, which I think is strictly wrong: the (only?) point of managers is to be accountable, which LLMs inherently can't do. Managers will be laid off _after_ engineers, once there's nobody left to manage.


[^1]: Though I hope my [track record](/tags/tech%20companies/) of blogging proves that I have some sense of what motivates non-engineers as well.

[^2]: For an example of what you get when you just let it rip, consider [Gas Town](https://www.alilleybrinker.com/blog/gas-town-decoded/), or the common LLM error to [approximate](/llms-are-terrible-at-designing-ai-systems/) an AI system with non-ML code.

[^3]: Even if the risk doesn't pan out, it might be in your best interests to do it anyway, given the obvious short-term cost savings. Even so, I think (a) if there is a limit, it's unclear when it would be hit, so you still risk getting caught by it, and (b) it's a pretty nasty thing to do and will probably have long-term reputation consequences. I recommend waiting for the first truly vibecoded [unicorn](https://en.wikipedia.org/wiki/Unicorn_(finance)) (if I'm right, this will require substantially better models).

[^4]: In part because the models are increasingly optimizing for demo production (e.g. 6.3 Astra has clearly been trained on fast 3D modeling).

[^5]: This is a complex point I don't want to get into here, but in brief: complying with regulations is more of an art than a science, and involves making judgement calls about what is and isn't acceptable. LLMs are terminally risk-averse and are thus _really_ bad at this.

[^6]: For instance, Anthropic had [access](https://www.reddit.com/r/ClaudeAI/comments/1sgt2el/anthropic_employees_have_had_mythos_since_feb_24/) to Mythos internally in _February 2026_, when the best public model was probably GPT-5.3-Codex.