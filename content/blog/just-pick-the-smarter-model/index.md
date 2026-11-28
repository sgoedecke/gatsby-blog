---
title: Just pick the smarter model
order: 277
description: 
date: '2026-12-01'
tags: ["ai"]
crossPostText:
  x: |-
    Every time a new model comes out, the same group of people say something like “I don’t see the point, existing models are already smart enough for any task you might want.” I think this is nonsense. In almost all cases, you should just pick the smartest model you can afford.
  linkedin: |-
    Every time a new model comes out, the same group of people say something like “I don’t see the point, existing models are already smart enough for any task you might want.” Choosing the smallest possible model for the task is sometimes seen as a core AI skill. I think all this is nonsense. In almost all cases, you should just pick the smartest model you can afford.
crossPosts:
  x: "https://x.com/i/status/2126815450910912964"
  linkedin: "https://www.linkedin.com/feed/update/urn:li:share:7532581143741726720/"
---

Every time a new model comes out, the same group of people say something like "I don't see the point, existing models[^1] are already smart enough for any task you might want." Choosing the smallest possible model for the task is [sometimes](https://thepromptbench.com/cost-and-performance/when-to-use-a-smaller-model/) seen as a core AI skill. I think all this is nonsense. In almost[^2] all cases, you should just pick the smartest model you can afford.

**More expensive models are often cheaper.** There are two ways you can solve a problem: you can painstakingly grind away at it over time, or you can [just see the answer](/you-dont-have-to-be-smart-if-you-think-clearly/) immediately. When you pay for a model, you pay per-token, not per-solution. Very smart models may be five times as expensive, but if they can solve your problems in one-tenth of the tokens[^3], they end up being twice as cost-efficient. [todo: link studies/evidence on this]

**You don't know what problems you really have.** Real world problems are really hard because [reality has a surprising amount of detail](https://johnsalvatier.org/blog/2017/reality-has-a-surprising-amount-of-detail). You might think your problem is "when a user tries to sign up, sometimes they hit a bug", but usually this problem conceals a mountain of other problems: your database is under-provisioned, or parts of your codebase only work accidentally, or you're secretly dropping a bunch of signup attempts you don't even know about, and so on. A model that's _just_ smart enough to solve the first problem can be helpful, but a model that's smart enough to tackle the stack of problems underneath is far more valuable.

**Almost all problems are soluble with sufficient intelligence.** This picture of the world might sound daunting, but in fact all of this stuff - identifying what real problems you have, fixing the root ones first, solving trivial problems at a glance - becomes easy when enough intelligence is applied to the problem. Modern software products are [far more complex](/nobody-knows-how-software-products-work/) than any individual human can understand, and yet a team of intelligent humans can build, operate, and maintain them successfully over years.

**Intelligence is a difference in quality, not quantity.** The durable advantage of modern tech companies over traditional firms stems from the fact that they have (quite sensibly) focused on hiring the smartest humans they can afford, instead of an army of humans who are hopefully just smart enough to perform their daily tasks. Small, focused teams of really good engineers have a _massive_ comparative advantage over even huge groups of just-okay engineers, because they can find solutions that those other engineers would [never see](/weak-engineers/), no matter how much time they had.

I find it hard to understand people who don't care about using the smartest model they can. When I am solving problems, I am keenly aware of how little intelligence I can bring to bear, compared to the amount you could throw at the problem without hitting diminishing returns. I can feel the difference between a smart model and a dumb model almost minute-by-minute as I work, in how it talks to me, what kinds of problems it raises, what areas it considers important, and so on. Because of this, I spend a lot of effort trying to figure out what the current best model (or combination of models) is.

For any problem you have, you should be trying to aim as much intelligence at it as possible: your own intelligence, the intelligence of the most capable people you know, and now the intelligence of large language models. If you're in charge at a tech company, you should be trying to hire the smartest humans[^4] and rent the smartest LLMs that you can afford.


[^1]: This is also a common talking point among defenders of [local models](/local-models-will-not-win/).

[^2]: One exception here is batch data processing, or some kind of large-scale purely mechanical rewrite.

[^3]: See [here](https://ampcode.com/news/opus-4.5), [here](https://arxiv.org/abs/2604.22750), or just look at [SWEbench](https://www.swebench.com/) and notice that models with cheap per-token prices often have a higher total spend than expensive models.

[^4]: All the reasons above for choosing a powerful LLM are also reasons for hiring smart humans.