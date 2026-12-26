---
title: What would it even mean to solve alignment?
order: 286
description: 
date: '2026-12-24'
tags: ["ai", "alignment failures", "apocalypse", "ai safety"]
crossPostText:
  x: |-
    I feel like I’m going crazy when people talk about AI alignment being the most important technical problem of all time. Not because I don’t see why people are worried — I do — but because I don’t see how “solving AI alignment” is a coherent idea.
  linkedin: |-
    I feel like I’m going crazy when people talk about AI alignment being the most important technical problem of all time. Not because I don’t see why people are worried — I do — but because I don’t see how “solving AI alignment” is a coherent idea. Saying that we must align AIs is like saying that we must bench-press the Sun: you can gesture at the idea with words, but it just doesn’t mean anything.

    The most optimistic story about alignment is that interpretability will get good enough that we can fully understand a model, so we know for sure whether it’s good or bad. I think this is totally incoherent.
---

I feel like I'm going crazy when people talk about AI alignment being the most important technical problem of all time. Not because I don't see why people are worried - [I do](https://www.seangoedecke.com/they-really-do-think-ai-might-kill-everyone/) - but because I don't see how "solving AI alignment" is a coherent idea. Saying that we must align AIs is like saying that we must bench-press the Sun: you can gesture at the idea with words, but it just doesn't _mean anything_.

The most optimistic story about alignment is that [interpretability](https://en.wikipedia.org/wiki/Mechanistic_interpretability) will get good enough that we can fully understand a model, so we know for sure whether it's good or bad. I think this is totally incoherent. It's possible to understand some kind of model (for instance, a 16-weight neural network), but only if you are much smarter[^1] than the model in question. No human being will ever be able to fully understand GPT-2, let alone future more-capable models. I think it's likely that we can train _other models_ that can understand existing models, but that obviously doesn't help with alignment: if we can't trust the smaller models, we certainly can't trust the larger ones!

There's a more fundamental problem. Even if we could fully understand a model, we would not know for sure whether it's safe. Suppose somebody tasked you with ensuring a rock could never be dangerous. You might grind off any sharp corners and cover it in bubble wrap, or grind it down into gravel, or throw it into the sea - but of course it's possible to come up with a story where someone takes the bubble wrap off and hits someone with it, or slips on the gravel and falls, or a submarine rescues it from the sea... The point is that safety is not a property _of the model_, but of the interaction between the model _and the world_[^2], and the world is effectively infinite.

What about [proof-based](https://arxiv.org/abs/2405.06624) approaches to alignment? It's possible in theory to prove that infinite systems obey certain restrictions[^3]. Could we prove that a model will always be safe? No, for the same reason you can't prove that a rock is safe. Because there are infinite ways to go wrong, any such proof would require formalizing the entire space of possible world-states in advance[^4]. In other words, you can only solve alignment if you're able to predict the future (at which point I suppose it's trivial)[^5].

What about objective-based approaches to alignment? This was the mainstream idea pre-LLMs, when people thought that powerful AI would work like a chess engine, relentlessly optimizing a single objective function. If you could write the right kind of objective function, you would get an aligned AI. Unfortunately, LLMs don't work like this. They're trained against an array of millions of different objectives: predict the next token in _War and Peace_, predict the next token in this codebase, make this RLHF worker happy, satisfy the automated grader in this math problem, appease the LLM grader in this other domain, and so on. The resulting "objective function" is a complete mess[^6].

[could you make all your training friendly? impossible to distinguish an "learned to act friendly" AI from a friendly AI, I suppose, though i don't see why such an AI would ever not act friendly in real life]


[todo - obviously the EY objection would be 'well, models have objectives, you can simply understand the objective' - even LLMs have massively complex and weird objectives. the point is to make a model whose objective is safe, not a model that could never accidentally do something bad (e.g. the rock)]

[^1]: By many orders of magnitude, because you must be able to fully simulate the model in your head.

[^2]: This is kind of like the point [here](https://www.normaltech.ai/p/ai-safety-is-not-a-model-property), except that I worry about any world event causing a powerful agent to "go rogue", instead of just malicious human actors. 

[^3]: You don't have to know all the digits of pi to prove that it's less than 4.

[^4]: The difficult part of this is "world-state", not "infinite". I've seen some people say that a sufficiently godlike AI could do this - ok, but then we're back to the first problem, which is that we can't trust _that_ AI to be aligned.

[^5]: I've tried to keep this post as short as possible. I wrote a [longer post](/alignment-is-impossible/) about this where I talked about specific mechanistic interpretability techniques and the nature of LLMs, but I think that obscured the fundamental philosophical problems I have with the idea.

[^6]: This is also true of humans.