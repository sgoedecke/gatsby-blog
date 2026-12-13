---
title: AI cyberattacks will be good for software engineers
order: 283
description: 
date: '2026-12-13'
tags: ["ai"]
crossPostText:
  x: |-
    The 1500s was a good time to be a stonemason. The advent of gunpowder artillery meant that existing fortifications had to be completely redesigned and rebuilt. For similar reasons, AI cyberattacks will make the 2030s a good time to be a software engineer.
  linkedin: |-
    The 1500s was a good time to be a stonemason. The advent of gunpowder artillery in Europe meant that existing fortifications had to be completely redesigned and rebuilt. Thin stone walls were replaced with thick earth ramparts that could absorb the impact of cannon. Bastions were made squat and strong, so the recoil of defensive artillery would not tear them apart. The amount of money spent on this work was staggering: between the 1530s and 1550s, fortification expenses increased seven hundred percent, and the salary of skilled engineers often doubled. Expensive or not, it had to be done.

    For similar reasons, AI cyberattacks will make the 2030s a good time to be a software engineer.
crossPosts:
  x: "https://x.com/i/status/2132249307617075656"
---

The 1500s was a good time to be a stonemason. The advent of gunpowder artillery in Europe meant that existing fortifications had to be completely redesigned and rebuilt. Thin stone walls were replaced with thick earth ramparts that could absorb the impact of cannon. Bastions were made squat and strong, so the recoil of defensive artillery would not tear them apart. The amount of money spent on this work was [staggering](https://www.academia.edu/12231470/Construction_and_Destruction_of_Military_Architecture_in_the_Mid_16th_Century_Low_Countries_Some_Observations_on_Labour_Force_2006_): between the 1520s and 1550s, fortification expenses increased _seven hundred percent_, and the salary of skilled engineers often [doubled](https://gwern.net/doc/history/medici/1968-rubinstein-florentinestudies.pdf#page=540). Expensive or not, it had to be done. The old fortresses simply could not stand against cannon.

The 2020s is, among other things, the era of [massive widespread cyberattacks](https://thezvi.substack.com/p/the-hackening). Right now - today! - the shelves at my local supermarket are bare due to [a series of successful hacks](https://en.wikipedia.org/wiki/2026_Woolworths_cyber_attacks) against Woolworths:

![shelves](shelves.jpg)

This week the Australian federal postal service was [hacked](https://www.ragtrader.com.au/news/australia-post-hacked-5m-customers-impacted) as well. And of course there is now a steady drumbeat of vulnerability announcements: in this month alone, [PHP2Shell](https://www.wiz.io/blog/php2shell-php-rce), [Ruby2Shell](https://www.aikido.dev/blog/ruby2shell), [NemesIIS](https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching), and more. HashiCorp's hosted Terraform service has been [down](https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html) for _four days_, with no indication of when it's coming back up. What's going on?

### AI models are pressuring weak software systems

AI models, [obviously](https://www.reuters.com/legal/government/how-one-hacker-used-ai-agents-few-thousand-dollars-break-into-scores-sites-2026-10-19/). Probably abliterated open-source models, tasked with finding and exploiting vulnerabilities in enterprise software products. It was an unspoken truth during the 2000s and 2010s that basically any system could be hacked if the right experts put in the time and effort. Now anyone with a thousand bucks to spend can run a swarm of AI agents that's as good or better than those experts.

Companies with weak engineering capabilities - companies that have small, low-paid engineering teams and rely on contractors to do critical work to a barely sufficient standard - are getting absolutely massacred by AI attacks. Their software systems were built long ago by a group of engineers who are no longer with the company, and are maintained by a skeleton crew who don't feel comfortable making sweeping infrastructure changes or deploying new instances of services. So when key parts of the system get compromised, and sweeping infrastructure changes become essential (for instance, bringing up[^1] a new deployment of a service on a different cloud platform), they simply cannot do it.

The British Library's [postmortem](https://www.bl.uk/files/v5dwkion/production/99206a2d1e9f07b35712b78f7d75fbb09560c08d.pdf/british-library-cyber-incident-review-8-march-2024.pdf) on their October 2023 ransomware attack is an interesting case study of this point. More than three years later, many core services are still not back online (pre-2023 archives, for instance). Supposedly the "legacy infrastructure" that the British Library relied on was so out-of-date that they were completely unable to bring it back up, despite having secure backups of all of the data on hand and three years to do the work.

**It is no longer workable for a large company to operate without a competent software engineering team.** The way most companies have engaged with software for the past few decades has been to pay the occasional expensive one-off cost to build a new system - usually via contract labor - and then maintain it as cheaply and minimally as possible. The resulting system was vulnerable and fragile, but that didn't matter because the cost of an attack exceeded the likely gain[^2]. Now that the cost of attack is plummeting, these systems are all going to get popped.

### Let a million tech companies bloom

Can't agents fix the problem? Maybe eventually, but not yet. Bringing complex systems back online is precisely the kind of work where humans have the edge: it's high-stakes, so mistakes are costly, the systems are typically overgrown and mysterious and not amenable to spilling their secrets via MCP tooling, there's often an enormous amount of relevant context required to make good decisions, and the solutions often require creative, big-picture thinking. Agents can definitely help! But this is a case where LLMs will [reward expertise](/llms-reward-expertise/) instead of replacing it.

Why can't companies simply engage more security consultants to harden their systems? As the British Library report emphasizes, the problem is not that the system was vulnerable. All systems are vulnerable[^3]. The problem is that _disaster recovery_ is hard - and not just hard, but hard in a way that requires deep familiarity with the systems being recovered. It's not realistic to parachute in a team once you're in trouble. You need a team that already has experience with the codebase: ideally a team that has stood up pre-production versions of the system or recently migrated it already.

In short, you need to behave like a normal tech company, which means you need to hire and compensate software engineers like a normal tech company. This is going to be a bitter pill to swallow for many executives, just like increasing the military engineering budget by 700% was a bitter pill for the kings and princes of the 16th century. But it's not avoidable. The companies that don't do it are going to suffer horrifically. Woolworths is facing [$150M](https://www.rnz.co.nz/news/business/3162815/woolworths-online-closure-could-cost-it-145-million) in lost revenue from its current security incident, _and it isn't the only major security incident it's faced this month_. This will rapidly become an existential problem for these companies.

Despite appearances, I think the 2030s are going to be a good time to be a software engineer. The optimistic case for software engineering post-AI has always been the [Jevons paradox](/will-my-job-still-exist/#am-i-being-too-pessimistic): that the demand for software engineering will increase faster than the pace of automation. It's unclear whether there is demand for a hundred times the number of software systems, but "every single large non-tech company will now require a 'standing army' of competent engineers for disaster recovery" is exactly the kind of situation that could 100x the demand for competent software engineers.


[^1]: Why is this hard? Some legacy services may be effectively undeployable (i.e. requiring extensive manual work that [nobody knows](/nobody-knows-how-software-products-work/) the details of), or might require other services to be live in order to come up safely (in the worst case, in a circular dependency that must first be patched), or might flood other services with traffic as they come up with a cold cache, and so on.

[^2]: It's like how a locked door won't deter serious thieves, but (unless you live in a mansion) serious thieves are probably not targeting your two-bedroom unit.

[^3]: Even if it were possible to fix all the RCEs or whatever, AI will also make phishing attacks far harder to defend against (e.g. a perfect simulation of your boss's voice calling your phone to ask you to run some command). As with reliability, limiting the blast radius of failures is better than trying to drive the failure rate down to zero.