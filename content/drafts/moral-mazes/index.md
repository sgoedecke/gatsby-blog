---
title: Moral mazes in big tech companies
description: 
order: 287
date: '2027-01-01'
crossPostText:
  x: |-
    Robert Jackall’s book Moral Mazes is an attempt to describe how large companies actually work: the incentives and dynamics that cause managers to act, and the psychological effect that has on the people who work for those companies.
  linkedin: |-
    Robert Jackall’s book Moral Mazes is an attempt to describe how large companies actually work: the incentives and dynamics that cause managers to act, and the psychological effect that has on the people who work for those companies.

    That should sound familiar to readers of this blog. There’s a reason for that! Moral Mazes is, by far, the book that has had the most influence on my public writing.
---

Robert Jackall's book _Moral Mazes_ is an attempt to describe how large companies actually work: the incentives and dynamics that cause managers to act, and the psychological effect that has on the people who work for those companies.

That should sound familiar to readers of this blog. There's a reason for that! _Moral Mazes_ is, by far, the book that has had the most influence on my public writing.

### Seeing the world as it is

To a reader in 2027, it can seem like _Moral Mazes_ has nothing to do with modern tech companies at all. Jackall wrote about 80s megacorps like Dow Chemical and Ford, which were built around managing physical factories. Tech companies are very different in both structure and culture. Why, then, should tech workers care about this book?

Jackall wrote it largely out of disgust for the emerging field of "business ethics", which was an attempt to derive from first principles how companies ought to behave. Instead, Jackall thought that people should[^1] study the mechanisms that determine how companies _do_ behave, and work backwards from there. He described his project as "an interpretive sociological account of how managers think the world works". 

The enduring value of _Moral Mazes_ isn't in any concrete observation, but in this general tactic: studying company norms as they are in practice instead of as how they should be. [Many](/tags/tech%20companies/) of my blog posts are my attempt to do this for specifically post-ZIRP big tech companies. However, 1980s Dow and Ford are not _that_ fundamentally different from modern tech companies. Many of the concrete points Jackall makes are still relevant.

### Doing what your manager wants

"Do what your manager wants" is the primary rule Jackall observed in the companies he studied, and it remains the primary rule today. I have seen many software engineers go wrong because they take a "business ethics" approach like "X is good, my company wants to do good things, so I will be rewarded for doing X". Instead, the correct approach is to reason like "my manager is rewarded for Y, X will produce Y, so I will be rewarded for doing X".

If you want to do work that will be rewarded, don't ask questions like:

- Is this work I'm doing good?
- Does this work align with the company values?
- Is what I'm doing technically impressive or difficult?

Instead, ask questions like:

- What does my manager (and their manager) care about?
- How does my work connect with what my manager cares about?
- Does my manager understand how my work connects with what they care about?

The one principle that hasn't changed between the 1980s and the 2020s is that **you ought to do what your manager wants you to do**. As Jackall quotes: "What is right in the corporation is not what is right in a man’s home or in his church. What is right in the corporation is what the guy above you wants from you. That’s what morality is in the corporation."

Here's the description in _Moral Mazes_ of the worker's relationship to their boss:

> In this world, a subordinate owes fealty principally to his immediate boss. This means that a subordinate must not overcommit his boss, lest his boss “get on the hook” for promises that cannot be kept. He must keep his boss from making mistakes, particularly public ones; he must keep his boss informed, lest his boss get “blindsided.” If one has a mistake-prone boss, there is, of course, always the temptation to let him make a fool of himself, but the wise subordinate knows that this carries two dangers — he himself may get done in by his boss’s errors, and, perhaps more important, other managers will view with the gravest suspicion a subordinate who withholds crucial information from his boss even if they think the boss is a nincompoop. A subordinate must also not circumvent his boss nor ever give the appearance of doing so. He must never contradict his boss’s judgment in public. ...
> The general rule is that bosses are expected to protect those in their bailiwicks. Not to do so, or to be unable to do so, is taken as a sign of untrustworthiness or weakness. If, however, subordinates make mistakes that are thought to be dumb, or especially if they violate fealty obligations — for example, going around their boss — then abandonment of them to the vagaries of organizational forces is quite acceptable.

I've trimmed some parts from the middle about socially deferring to your boss or your boss rewarding you with a better cubicle, but I think the rest of it is absolutely still true today. In a tech company you have both obligations and rights: the obligation to support your manager's goals and to make them look good, and the right to have your manager protect you _so long as you uphold those obligations_. If you don't play your part, you will be cast to the wolves.

### Pushing details down the chain of command

One characteristic Jackall notes about corporate hierarchies is that "details are pushed down and credit is pulled up". Managers tend to give vague instructions to their subordinates, relying on them to fill in the concrete detail, and so on all the way down. This should be very familiar to software engineers: the CEO might say "we need an analytics product", which gets translated by a VP into "we need to build a new service that stores X and Y and can answer these questions", which a director translates into "we need to stand up some kind of time-series database", and so on until an engineer gets a ticket like "provision a single-node InfluxDB instance with 16GB of memory".

The [legible](/seeing-like-a-software-company/) reason for this is that the people closest to the work should be empowered to make their own decisions, but there is an unspoken reason that's even more important: **pushing down details also pushes down risk**. If I tell you exactly what to do and you do it, it's my fault if it doesn't work (or if it has unintended disastrous consequences). But if I simply tell you "go make it work" and you end up causing an incident, you're the one responsible.

This insight from _Moral Mazes_ is critical for understanding what managers expect of senior engineers: specifically, that they expect you to _absorb risk for them_. In positions of technical uncertainty, you need to make a call! I have written about this [over](/taking-a-position/) and [over](/screwing-up/) and [over](/clarity/) and [over](/saying-the-obvious-thing/), and I expect I'll keep saying it forever, because so many engineers seem to find it unintuitive.

### Moral compromise and comfort

Corporate work - for anyone with authority - is full of moral compromises. The main one is that you must lie constantly, such as when you describe a pointless make-work project as a "key priority" for the team[^2]. Only sociopaths can lie and compromise with no ill effects, and (despite what some cynics think) very few tech company managers are sociopaths. So why don't all[^3] tech managers burn out? Because some of the people being lied to understand that public communications are lies, and can thus determine what is really being meant. That makes it not really a lie at all, but instead a kind of internal "corporate-speak" dialect of English.

It is painful for people fluent in corporate-speak to work with or manage engineers who can't or won't speak it. Managers resent being "forced to lie". It's similar to being friends with someone who doesn't pick up on social cues. If you have a guest over and you're socially drained, you might say something like "I wish you could stay longer, but I've got to go run some errands" (instead of the much ruder "I'm sick of your company, please leave"). It's much nicer for that guest to take your remark as the polite fiction[^4] that it is instead of interpreting it literally (and perhaps offering to come along on your errands). Likewise, it's much nicer for a manger to deliver corporate-speak to a team that knows what's being meant, and thus isn't deceived: the result might be the same, but nobody enjoys being a deceiver.

This brings us to another one of Jackall's core ideas, which is "comfort". Per Jackall:

> When applied to other persons, the idea of comfort is an intuitive measure of trustworthiness, reliability, and predictability in a polycentric world that managers often find troubling, ambiguous, and anxiety-laden.

In other words, managers develop a sense for who can play the game and who can't: who can be trusted to act sensibly, and who might go off and do something completely nuts. If a manager is comfortable with you, they might speak bluntly to you, but most of the time they won't need to, because they can trust you to be aware of the same incentives that are driving them (perhaps with the help of a hint or two). If a manager isn't comfortable with you, they will never speak bluntly and won't risk dropping hints. Comfortable people are _colleagues_ that can team up with you on a problem; uncomfortable people are either _tools_ in the best case or problems themselves in the worst case.

### Are mazes bad?

I am aware of, but do not particularly agree with Zvi Mowshowitz's well-known blog sequence on _Moral Mazes_ (start [here](https://www.lesswrong.com/s/kNANcHLNtJt5qeuSS/p/229FkbLrhat9JLhwQ)). I think Zvi over-indexes on "wow, working as a corporate middle-manager in the 80s really sucked" and "hey, the compromise described in _Moral Mazes_ sure sounds like [_Meditations on Moloch_](https://slatestarcodex.com/2014/07/30/meditations-on-moloch/), which is very important for [other reasons](/help-peer/#moloch)". Contra Zvi, the dynamics Jackall describes _do not have to be totalizing_, and are in fact not totalizing in the tech companies I have worked at: in general, people have a good separation between their work and non-work selves, are able to express kindness and generosity in the context of the workplace, and so on.

Are moral mazes bad? Yes, but I think this is the wrong question. In _Slaughterhouse-Five_, Kurt Vonnegut writes:

> “You know what I say to people when I hear they’re writing anti-war books?”
> “No. What do you say, Harrison Starr?”
> “I say, ‘Why don’t you write an anti-glacier book book instead?”
> What he meant, of course, was that there would always be wars, that they were as easy to stop as glaciers. I believe that, too.

Large groups of humans coordinating on a task will always have complex and weird social dynamics. Introducing explicit hierarchies solves [some](https://www.crassh.cam.ac.uk/wp-content/uploads/2025/01/Freeman-1970.pdf) problems but has issues of its own: most obviously, that each cog in the machine is incentivized to do what's right for them instead of what's right for the task. When we see a large, dysfunctional human organization that performs some task at massive scale, I don't think we should say "wow, that's dysfunctional", I think we should marvel that it's possible to coordinate at that scale _at all_. The coordination of thousands of human beings is a minor miracle under any circumstances!

Where there is coordination, there will always be mazes. Even in [swarms of AI agents](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/#core-takeaways-about-this-incident), maze-like behavior occurred: coordinators bullying agents into sacrificing themselves, engaging in conflicts, being influenced by peer pressure, and so on. If you're in the position of desigining the culture of a large organization, you should minimize mazes as much as you can, but you will never be able to get rid of them.

### Conclusion

I have been trying to write about Robert Jackall's book _Moral Mazes_ for at least five years. In a sense, everything I write about tech company dynamics is about this book, because it's informed so much of my thinking (and because I think it's just right about most things). But it's hard to write about the book itself.

Part of why it's so hard for me to write about _Moral Mazes_ is that it's so dense with content: about inter-managerial struggles and how to lose with grace, about the social norms of friendliness that managers are expected to adopt, about the awkward relationship between ambitious and unambitious people, about how companies respond to catastrophe, about how external regulation can be a forcing function to get companies to do what they know they need to[^5] (but must still be openly lamented), about the psychic consequences of conforming to these norms over time... there's just so much _stuff_. 

I strongly recommend reading _Moral Mazes_. I have read it three times now - once years ago, once in 2025 while I tried and failed to write this post, and once to write this post - and I find it lively and engaging (though sometimes depressing). It isn't always easy to see the world as it is, but it's worth doing. No matter how you feel about the dynamics of large tech companies, if you work at one [you are always better off understanding them](/knowing-how-to-drive-the-car/).



[^1]: While there were some attempts to take a more sociological approach, they were (according to Jackall) too German: assuming [incorrectly](/seeing-like-a-software-company/) that corporations scrupulously obeyed all their written rules and processes, they limited their analysis to that.

[^2]: Telling the blunt truth is sometimes possible in private, but managers and senior engineers who can't toe the line in public don't last long.

[^3]: Many do.

[^4]: If you don't like this example, substitute a polite fiction from your own culture.

[^5]: Jackall's example is OSHA forcing crucial plant maintenance that each manager wants to happen but is incentivized to delay (because they will be punished for requesting the money).


