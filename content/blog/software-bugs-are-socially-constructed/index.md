---
title: Software bugs are socially constructed
order: 282
description: 
date: '2026-12-13'
tags: ["debugging", "software design"]
crossPostText:
  x: |-
    Software bugs are socially constructed. They're not "real" in the sense that speed and memory usage are. Whether a software program has bugs is not a fact about the program, but a fact about the relationship between the program and the humans who use and maintain it.
  linkedin: |-
    Software bugs are socially constructed. They're not "real" in the sense that speed and memory usage are. The speed of a software program is a brute fact about that program, totally independent from any human judgement. But whether a software program has bugs is not a fact about the program, but a fact about the relationship between the program and the humans who use and maintain it. 
    
    Once you understand all this, I think it's pretty clear that nobody can write bug-free code. It doesn't matter if you're a 10x developer or a swarm of superintelligent AIs: thinking you can write bug-free code is a category error, akin to thinking you can draw a circle with four corners.
crossPosts:
  x: "https://x.com/i/status/2131887029067698602"
---

Software bugs are socially constructed. They're not "real" in the sense that speed and memory usage are. The speed of a software program is a brute fact about that program, totally independent[^1] from any human judgement. But whether a software program has bugs is not a fact about the _program_, but a fact about the relationship between the program and the humans who use and maintain it.

### Some features are bugs

If you've worked in software long enough, you will have encountered "bug features": features you thought out carefully, spent time building and polishing, only for users to complain that the thing you built is in fact a bug. For instance, I once spent days making an onboarding flow "smart" by cutting out stages that the user couldn't interact with[^2]. The resulting experience was more elegant, but users hated it. I got bug reports like "weird intermittent visual bug where I can't see setting Y but my colleague can". Showing the user what they couldn't set up turned out to be as important as showing them what they could, so we reverted the change: we "fixed" the "bug".

Sometimes the absence of a feature can be a bug. When a user tries to do something and it doesn't work, they aren't really interested in whether you tried to implement it and failed, or whether you just didn't get around to implementing it. They just care that it doesn't work. In this sense, all software starts out buggy, no matter how clean it is, because it doesn't do what the user wants yet.

Some software - particularly software designed for professionals - has a whole category of "you're holding it wrong" bugs[^3]. Linux is a classic example of this. It's very easy to screw up installing a Linux distribution and get your computer into a weird state. Does that mean the distro is buggy? No, it means the user made a mistake. For programs like this, only skilled enough users get to decide whether something is a bug or not.

And of course, there are "obvious" bugs: the program crashes, when you log in you get a "500 Internal Server Error" message, a compiler fails to compile valid code[^4]. When people scoff at the idea that bugs are socially constructed, they're probably thinking about bugs like this. But any socially constructed idea has its obvious end of the spectrum. "Fairness" is socially constructed, but it's easy to think of an extreme example of unfairness that everyone would agree on. Saying that bugs are socially constructed doesn't mean that we can't come up with obvious cases. It means that those cases are obvious _because everyone agrees they're bugs_, not the other way around. It's still humans deciding.

### Which humans count?

Which humans get to decide what a bug is? The answer to this depends on what kind of program you're writing. It's important to not get this wrong: if you do, your software will be doomed to be buggy[^5] forever.

For small projects, bugs are a relationship between the program and its _developer_. If the developer intended something that the program doesn't do, that gap is a bug. This is most obviously true of software you write just for yourself, where you are both the developer and the only user. Of course you get to decide what counts as a bug and what doesn't!

However, once projects get a little bigger, bugs become a relationship between the program and its _users_. If users expect something out of the program that it doesn't do, that gap is a bug, even if the developer thinks it's a feature. If you're stuck in the "small project" mindset, you risk not being able to give your users[^6] what they need. It's common for developers to respond to bug reports by saying "it's not a bug, it's a feature". This is fine - developers get to decide what their programs do, [unless they work in big companies](/not-your-codebase/) - but approximately zero users have ever come away from that interaction thinking "makes sense, my bad". They come away thinking "damn, for some reason the dev isn't interested in fixing this bug".

In large tech companies, bugs are a relationship between the program and its _owners_. In the same way that [your manager gets to decide what "shipped" means](/how-to-ship/), your manager gets to decide what counts as a bug and what doesn't. Sometimes big companies have good reasons for making changes that users are very unhappy with (for instance, legal requirements). Big companies also get to decide which users matter more. If a bunch of free users think X is a feature, but Giant Enterprise Contract thinks X is a bug, the "bug" is probably getting "fixed".

### Bug-free code

Once you understand all this, I think it's pretty clear that **nobody can write bug-free code**. It doesn't matter if you're a 10x developer or a swarm of superintelligent AIs: thinking you can write bug-free code is a conceptual error, akin to thinking you can draw a circle with four corners. A bug-free program would be a program where the developer, their bosses, and the users are all perfectly aligned on what the program ought to be and how to use it. There is no program that can satisfy those conditions, because those conditions aren't about the program, but are instead about the irreducible difficulty of getting a bunch of humans to perfectly agree on anything.

It's still a worthy endeavour to try and minimize software bugs. If we can eliminate big chunks of the "obvious bug" end of the spectrum[^7], that's well worth doing. But bugs are never going away. Programs written by highly-capable engineers in bug-resistant languages are still going to get bug reports, and are still going to have to do the careful balancing act of deciding which users are more important than others. Understanding this is a good way to avoid beating yourself up when you write another software bug, and to keep your expectations reasonable for how superhuman AI agents might transform the world of software.



[^1]: _Apparent_ speed is a different topic. Many software programs successfully conceal much of their slowness with clever tricks.

[^2]: As an example, if an onboarding user wasn't a superadmin of their group, they couldn't manage certain settings, so I hid those settings in the flow.

[^3]: Isn't this just bad design? I think "bad design" and "bug" are basically the same concept. If you disagree, I would like to hear a principled way of distinguishing those two ideas.

[^4]: Even here there's wiggle room at the extremes. Is it a bug if gcc can't compile a petabyte-sized C program?

[^5]: Every program will be buggy forever, but yours will be buggier.

[^6]: The obvious difficulty here is that "users" are not a monolith. You will often have multiple groups of users with conflicting needs and ideas about what a bug is. Making correct decisions about which groups of users to please and which to disappoint (and when to compromise and try to please everyone a little) is a difficult enough skill that it resolves to "build a successful company".

[^7]: For instance, in the last two years I have never seen an AI agent make an off-by-one error or just accidentally transpose two variables (mistakes which humans make all the time).