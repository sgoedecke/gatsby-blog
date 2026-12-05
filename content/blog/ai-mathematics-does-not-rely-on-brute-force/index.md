---
title: AI mathematics does not rely on brute force
order: 279
description: 
date: '2026-12-04'
tags: ["ai", "mathematics"]
crossPostText:
  x: |-
    A common view of AI mathematics is that the LLM generates millions of candidate ideas and then checks them with Lean to try and luck into a correct proof. As far as I can tell, this view is just plain wrong.
  linkedin: |-
    There is a common view that AI “creativity” relies on brute force: generating millions of candidate ideas that are then tested against some non-AI verifier. For instance, you might explain the recent flood of AI-driven results in mathematics by saying that AI models are guessing at millions of candidate proofs and then checking them through Lean to try and luck into a correct one. If this is correct, the fact that Claude can prove the Riemann Hypothesis is no more proof of creativity than the fact that my GPU can (theoretically) produce a valid hash for a Bitcoin block. Is it correct? No. AI mathematics does not rely on brute force.
crossPosts:
  x: "https://x.com/i/status/2128701543713034561"
  linkedin: "https://www.linkedin.com/feed/update/urn:li:share:7534467237114445824/"
---


There is [a](https://warwickpowell.substack.com/p/condensed-energy-refined-brute-force) [common](https://kylesaunders.substack.com/p/openai-posted-722-math-papers-in) [view](https://news.ycombinator.com/item?id=50651617) that AI "creativity" relies on brute force[^1]: generating millions of candidate ideas that are then tested against some non-AI verifier. For instance, you might [explain](https://x.com/ChombaBupe/status/2128608811405791354?a=sbPn0BArnSAyuz4HW5Y&s=20) the recent flood of AI-driven results in mathematics by saying that AI models are guessing at millions of candidate proofs and then checking them through Lean[^2] to try and luck into a correct one. If this is correct, the fact that Claude can prove the Riemann Hypothesis is no more proof of creativity than the fact that my GPU can (theoretically) produce a [valid hash](/blockchain-for-beginners/#require-proof-of-work) for a Bitcoin block. Is it correct? No. AI mathematics does not rely on brute force.

Our evidence on how AI proofs are generated is limited, because most of this happens behind closed doors in the labs, but I think what evidence we do have comes down decisively in the "AI models produce proofs in a human-like way and then verify with Lean later" camp:

- In OpenAI's August proofs [drop](https://openai.com/index/ten-advances-in-mathematics), they describe the proofs being found, then "prepared into manuscripts" with human assistance, and only after that being formalized in Lean. If Lean was used as part of the proof-discovery process, the formalization would have happened first.
- OpenAI's October proofs [drop](https://openai.com/index/building-scientific-understanding-with-academic-communities) explicitly claims that the ETH disproof was discovered in "natural language" on October 16 and then formalized on October 17, and that their proof of the local smoothing conjecture was likewise formalized the day after it was discovered.
- Mathematician Kevin Buzzard [says](https://xenaproject.wordpress.com/2026/07/20/human-mathematicians-are-being-outcounterexampled/) he was told by OpenAI that their May disproof of the Unit Distance conjecture was not formalized in Lean (and that the formalization was done by a separate group a week later).
- In the same [post](https://xenaproject.wordpress.com/2026/07/20/human-mathematicians-are-being-outcounterexampled), Kevin Buzzard relays the experience of his colleague Akhil Mathew who generated an important counterexample with Sol and had to then go to Fable to produce the Lean formalization.
- Anthropic's lower-bound work on the Riemann Hypothesis (before the actual proof) was supposedly [produced informally](https://www.anthropic.com/research/riemann-zeta), and then formalized in Lean after Claude wrote the result up in human language.
- For that same result, Anthropic _released an actual subagent transcript_ that you can read [here](https://assets.claude.com/8a0d1add3c637b858a9a181e98c40e9548c3f44f.pdf): it does not contain "Lean" or "formalization" or any Lean code, but it does contain a ton of natural-language reasoning.

There are some people trying the brute force approach. DeepMind's [AlphaProof](https://deepmind.google/blog/ai-solves-imo-problems-at-silver-medal-level/) attempts a formalized approach with some success, and Harmonic's [Aristotle](https://arxiv.org/html/2510.01346v1) kind of does both formal search and natural-language work at the same time. This is definitely a natural idea to have. But it doesn't appear to be the dominant idea in AI-driven mathematics, and definitely isn't behind the results that are making headlines.

There's also a sense in which AI natural-language proofs use a kind of brute force, simply by trying a lot of different kinds of human-like reasoning on the problem. So far it seems like AI proofs have not yet generated any brand new mathematical ideas, which lends support to this view. If LLMs are simply combining existing mathematical ideas into a proof, is it fair to describe it as a brute force approach? I suppose so[^3], but not a way that would helpfully explain away why LLMs can suddenly do mathematics. It's pretty clear that LLMs combine existing mathematical ideas like human mathematicians do, not like brute-force solvers do.

Given all that, why do people like the brute force explanation so much? This is straying into [diagnosis](/dont-diagnose-your-opponents/), but it seems to me that it helps people preserve their existing belief that it is impossible in principle for AI to have any kind of creative insight. If your notion of an LLM is that it memorizes and regurgitates fragments of human text[^4], the idea that Claude[^5] can prove the Riemann Hypothesis is the kind of revelation that could shatter your entire worldview, unless you're able to explain it away. Claude didn't _really_ have an idea for a proof - it stole the ideas of other mathematicians[^6], or the proof itself is nonsense[^7], or, as a last resort, it simply stamped out millions of candidate proofs and happened to get lucky by finding one that passed the Lean check.

edit: the author of one of the tweets I linked [replied](https://x.com/ChombaBupe/status/2129187429953233240?a=JTl1lUnTLsAiW3vXkAU&s=20), arguing that even if LLMs don't work directly in Lean, they're still exploring millions of possibilities (perhaps via MCTS, beam search, etc[^8]). I think it's useful here to remember that the [question](https://x.com/gerardsans/status/2128148187453997321?a=kfrSXpc3PIdxtWfFfEU&s=20) [at stake](https://x.com/ChombaBupe/status/2128610562313539902?a=IMPy1NKBEOWUASht_3I&s=20) is whether AI proofs count as "intelligence" or as "just raw power". If you don't believe the models are running every theory against Lean, the "just raw power"[^9] view becomes very hard to defend: **a model smart enough to propose and verify millions of candidate Riemann Hypothesis proofs on its own is clearly a model that's engaging in human-like reasoning**.

[^1]: I don't literally mean the CS all-possible-candidates [definition](https://en.wikipedia.org/wiki/Brute-force_search) of brute force, but the colloquial definition of "far more candidate ideas than a human could or would want to check".

[^2]: Lean is a programming language for formalizing and automatically checking mathematical proofs. Since [you can write any proof as a computer program](https://en.wikipedia.org/wiki/Curry%E2%80%93Howard_correspondence), it's possible to conclusively demonstrate the correctness of any proof by formalizing it in Lean.

[^3]: In the sense that bringing to bear the superhuman speed of a LLM on any problem has "brute force vibes", or that you might describe [John von Neumann](https://en.wikipedia.org/wiki/John_von_Neumann) as a "brute force" mathematician.

[^4]: Always false, but never more false than in today's age of RLVR.

[^5]: With assistance from Levent Alpöge, of course.

[^6]: If you believe this, do you also think that 2026 was bound to be an _annus mirabilis_ for mathematics whether we had LLMs or not? That'd be a big coincidence, don't you think?

[^7]: Most of these takes seem to come from a misunderstanding of how Lean works: if you start with the standard axioms, and you're targeting the existing definition of the problem (i.e. not one you made up just for the proof), then the chance that the proof is wrong is vanishingly small.

[^8]: For the reasons [I wrote about in 2024](/mcts-and-llms/), I think the AI labs are probably using some kind of MCTS in training, but I'd be very surprised if they were doing anything other than just running a lot of autoregressive agent loops at inference time.

[^9]: Of course, as I said, the _quantity_ of human-like reasoning coming out of an agent swarm is plausibly a kind of "brute force", but it's the kind of brute a John von Neumann might do, not the kind of brute force a Bitcoin mining rig does.