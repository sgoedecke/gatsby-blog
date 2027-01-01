 I think there are obvious reasons to be pessimistic, but I've written about some reasons to be optimistic:

https://www.seangoedecke.com/managers-heres-why-you-should-still-hire-human-engineers/
https://www.seangoedecke.com/ai-cyberattacks-will-be-good-for-software-engineers/
https://www.seangoedecke.com/software-bugs-are-socially-constructed/
https://www.seangoedecke.com/human-ai-partnerships-are-for-alignment-not-capability/
https://www.seangoedecke.com/advice-to-a-beginning-software-engineer/
https://www.seangoedecke.com/softwares-centaur-age-may-last-decades/
https://www.seangoedecke.com/llms-reward-expertise/

Overall I think hand-written code is indeed going away, but having technical people drive the coding agents is going to be useful for the foreseeable future. The better you are at something, the more you can squeeze out of a LLM - there's a reason we're seeing the most impressive LLM game demos from people who made games by hand before LLMs came along.

---

https://t.co/oX8n42Z3BN

asks a really interesting question and does not answer it (choosing instead to focus on why corporations love LLMs, which is obvious)!

why are so many software engineers cheering on software that is likely to make them obsolete?

1. in the short term, the potential to build things is obvious, and they want to build things
2. they don't share a sense of themselves as a labor class, for a bunch of reasons (excellent labor market for many years until recently, high pay, obvious skill differences)
3. they don't believe AI is going to take their jobs soon - are most exposed to its rough edges as well as its successes
4. they have a sense (conscious or unconscious) that the point of software is to make things more efficient via automation, and so automating the process of writing software is just natural - after all, the idea that a team should pick C++ instead of Ruby on Rails _because C++ would mean more work and more engineers_ is completely antithetical to the software engineering mindset - the whole point is to get out of the way as quickly as possible!

are they duped by capital? are they acting outside of their best interests? maybe and yes, but is that a bad thing? it's good for software engineers to not resist the forces that they've been exerting on the world for decades! noble, even!


---

moral mazes is the skeleton key to understanding work - but not because of its specific points, which are tied to "traditional" US corporations and factory-owners. It's because of its anthropological mindset applied to work: the meta-approach of asking 'what are all these people incentivized to do, who benefits from X, what organizational pressures are forcing people against Y', and most importantly internalizing the fact that people who work in these environments develop a finely-honed sense of what is in their best interests w.r.t. the org (engineers often lack this)

why I disagree with the classic venkatesh rao moral mazes - you don't have groups that develop maze behavior, every group has maze behavior, the one in the book is just the 80s-corporate-america version, which matches some modern companies more or less

---
gta6 - never compromising the open world fun for the story, to the story's detriment
not as good storywise as rdr2 bc of different priorities
nothing to say politically (compared to rdr2's extensive indian subplot) except "everyone in charge is corrupt, grab what you can" - i mean the resolution of the plot is "mcs blackmail someone with the epstein files, which remain secret"! probably an attempt to avoid alienating any audience segments (don't mention covid, don't mention trump)
the plot about crypto/metaverse was interesting as a snapshot of what was topical years ago. some shoehorned AI/slop references too
some people thought it was bad that they did a robbery spree at the end of ch2 but I think it's fine; the characters are fundamentally not good people, jason is effectively a amos-from-the-expanse type who outsources his moral reasoning and lucia has 100% embraced the 'fuck it, you need to scam and cheat to win'
the mlm plot - they uncover the crack ring and keep the MLM going (with less - not no - crack)! it's so cynical
the world itself as well is a kind of punched-up version of America. violence is far more normalized. the kenton shark quest - a guy can just fuckin die and the other two are chill about it by the end of the trip. this is just a GTA thing but you have to bear it in mind when you're assessing jason's 'normality'
this game leans into normal/wholesome/real a lot, which is somewhat of an awkward fit with the lurid nature of the world; J&L have a genuinely touching moment and then you shoot a security guard in the knee and he gasps and chokes as he rolls around on the floor. robberies feel less 'gamey' which I think is why people are upset about the robbery spree - it feels like you're pistol-whipping and threatening real people, which make J&L less sympathetic
i was surprised at the game's lack of cohesion. characters appear for an act and never return all the time, or return in ways that are completely non-material (mattia, e.g.)
shocked that Raul did not betray them. in fact why wouldn't he? I thought the whole Kordell heist was going to reveal that Raul actually betrayed Kordell instead of vice-versa, etc, but it just kind of didn't go anywhere
J&L are stupid, plot-wise - they routinely trust people they shouldn't and don't make good backup plans (all your money in buckme, really?) But I think Tommy is supposed to be the reason for this (otherwise they could just fuck off to Mexico). They need someone with clout and there's ~1 game in town unfortunately. 

https://x.com/squarednation_/status/2138532026298884166?wN=ghm45I4VmHDKnsVC2ZU&s=20

--

shorten the lag from invention to impact - satya
koestler's water-locks analogy in darkness at noon

--

are engineers accountable?

I increasingly think that worries about "accountability" is a standin for capabilities that aren't quite there. As far as customers are concerned, there will always be someone accountable (up to and including the CEO). As far as managers are concerned... I kind of think most middle managers don't consider most of their engineers accountable anyway! If stuff goes very badly wrong the manager themselves is going to suffer, so they're accountable (despite not really having a lot of control, which is why the role of line manager is not very pleasant).


---



normalization of deviants

---

proof-of-work system for web traffic
to prevent LLM-driven bot spam traffic, which is currently taking a big % of internet traffic
ideally you'd charge a fraction of a cent but the logistics are not possible
so instead: for a HTTP GET, you must pass a pair of X-Nonce and X-Nonce-Hash headers, such  that the hash header is the hash of the rest of the request, and such that the hash ends with "00".
basically bitcoin PoW 
really only punishes servers that are making millions of arbitrary requests
how to get initial client penetration? would a browser extension work?
obvious idea - who has tried it?


---


---

What would it even mean to solve alignment?

Full understanding of a mind? The ability to predict a bounded set of possible actions (e.g. excluding "take over the world")?

Like predicting "how can we make a safe rock": shape it like X so it can't bounce, file off any sharp points, wrap it in bubble wrap, grind it to gravel...? obviously its safety depends on its interaction _with the world_, not on the rock itself

---
I read in your two "What kind of work I want" posts that you value diversity in a company. I don't believe you've written in detail about the benefits of a diverse culture beyond

"A monoculture can be productive, but it’s brittle: an external shock can cause it to turn toxic very quickly."

Is a post contrasting monocultures and diverse cultures - including any first-hand experience you have of each - something you would consider writing about in future?



--- 
It is a really, really bad idea to send AI-generated emails like this. Your reputation with people in the industry is one of the most important things if you're looking to write software, and it is fragile: people on the internet only get a tiny sliver of interaction with you, and from that sliver they decide how (or if) to interact with you further.

Everyone you might want to email with this has received hundreds of emails like it from identical-sounding AI agents, and their patience for receiving more of them is basically zero. They will think "oh, this guy is another AI spammer" and that will be it, forever. If you ever want to interact with them again - and you likely will - it will be an uphill battle.

I don't know if there's a way to do a cold-pitch like this that gets a good response (this product seems like standard LLM harness nonsense to me, I can't imagine ever being interested). But there's definitely a way to do it that doesn't cause people to mark your email as spam. 
---


---
you should be recursively self-improving too

RSI is not just for AIs
if you get better at choosing what to work on - if you become a more effective agent every month - then the _more effective agent_ next month will be making decisions about how to become more effective
this compounding effort is ~true in all domains but it doesn't necessarily aim anywhere useful (e.g. the ceiling on "getting really good at Elden Ring" is low)

--

SAE on an AI detection model e.g. Deckard?

--
alignment - why can't you simply monitor J-space with a dumber, trusted model?
can smart models manipulate J-space well enough to completely avoid detection?
false positives?
basically the same problem as CoT? idk, why _would_ CoT monitoring not just work?

I think the thing we're looking for has to not be "a way to fully understand a model's potential" (too large) or "a way to construct a fully benevolent model" (too difficult), or "a way to detect any unethical behavior" (too difficult), but "a way to detect when the model is concealing something from the user".

reasons for optimism about AI doom
- uneven or slow progress
- etc

idk i think people won't care about this

--

analogy to the "bitter lesson" - the "stupid lesson"
stupid tricks will beat clever optimization in most cases
often when you're looking for a solution and it seems too clever, ditch it - you should instead be hunting for the 10x stupid trick
you want your toolbox to be composed of simple stupid tricks, not clever ideas. stupid tricks are easier to understand and judge, easier to transfer, etc
this is kind of the midwit-graph meme idea

---
automated code review makes your code worse

---
getting to 200prs/wk
bottlenecks are not writing code. review and deployment

--


---

I don't think formal methods are the future of programming
Bend/Anthropic/MSFT all doing it
two pathways: either you start in formalization a la Bend and then produce a program from formal rules, or you write your normal program and then formalize it as a proof
this is working well for mathematical proofs (the second path, not the first)

my suspicion is that it will be much easier to write a working program than to prove that it works
and that there will be lower-effort mechanisms to ensure that a program works (tests, videos/screenshots)
and that most people will want to build the best programs they can rather than the best _provable_ program they can
and that in practice verification is not going to massively improve security, bc security holes live in the seams
and that defining the specification will be too complex for humans, so LLMs will define both code+spec together, contorting the spec to fit the code


i think there will be more formal methods because the barrier has been talent + time, which LLMs will blow through. but I don't think it's going to eat everything



==
## Writing great ADRs with LLMs

LLMs can be very helpful for writing ADRs. However, **a LLM should never write the ADR for you**. It's OK for a LLM to make decisions about code, because many of these decisions are trivial: either over-determined by the existing code, or by the idioms of the language or framework. If you're writing an ADR, you are by definition making non-trivial decisions. Otherwise there'd be no point having an ADR at all. Those decisions should be made by you, the human.

### How LLMs get ADRs wrong

It can be tempting to rely on a LLM to help you cover more cases in more detail. With AI help, you can easily turn a short document into a long, intricate one. However, this is an anti-pattern. Great ADRs are short because they focus on a handful of important choices. They omit other information that might distract reviewers.

Current LLMs will always push you towards including more content, covering more corner cases, and building complex mechanisms to double or triple-ensure consistency. They've been conditioned via reinforcement learning to neurotically anticipate anything that might offend the automated grader. Without human supervision, LLM-authored ADRs tend to be very long, impressive documents. It can be very hard to tell when they're getting something wrong (for instance, by not realizing a similar system already exists).

### How to use AI when writing ADRs

You should still use LLMs when writing ADRs. What should you use them for, if not writing the whole thing for you?

I most commonly use AI for research: searching both the internet and internal GitHub sources to see how this problem has been solved before. Particularly with Slack access, AI can cover a lot of ground very quickly. I often feed my ADR drafts into AI and find that the LLM surfaces some idea I hadn't considered.

It's also great for making technical estimates. With Kusto and Datadog access, AI is great at telling you roughly how much traffic would flow through your proposed solution, or how much memory it would consume, or how much extra capacity it would require. Prior to LLMs, I would have done this for my proposed approach and maybe a couple of alternatives; now I can do it for every option.

AI can also produce great diagrams. I typically ask it to produce Mermaid, which embeds into GitHub markdown, but it's also good for gifs and interactive HTML visualizations.

Finally, lots of people use AI to clean up their prose. I think this can be useful so long as you're careful and don't blindly adopt AI's suggestions wholesale.

---

good explanations, bad explanations

"why X?"

"well Y and Z"

"so why that?"

"oh, Y decomposes into Y' and Y''..."

Better: "because otherwise A, or we wanted X, or ..."

---

burnout is hard work unrewarded

sponsor, don't mentor

erotic role play and local models


---

Dialogues with AI Reduce Beliefs in Misinformation but Build No
Lasting Discernment Skills

weird paper. The AI was just giving people the right answer? no no-AI control group? i'd like to see a study where they just tell people straight up what is fake and what isn't

https://arxiv.org/pdf/2604.04721 - people give up when given a crutch and having it removed

---

working through other people

---

is "chief of staff" the new AI paradigm

autocomplete -> chat -> chat with some tools -> end-to-end agent (claude code) -> agent fleet management (chatgpt app) -> now chief of staff? 

maybe a better general paradigm for work, but I have my doubts about engineering work

--



how to read code? dyadic scanning: https://radimentary.wordpress.com/2020/05/16/of-math-and-memory-part-3-final/
---
immanentize the eschaton

how on earth could that have been a popular political slogan? how far have we fallen

--
why agentic coding isnt causing user obvious revolution in software

https://x.com/LewisCTech/status/2103917661902319921

---
jev techniques

from reimplementing the demo

multi-step choices: add a "what is your current goal" choice, then re-run the main action choices with "given X is your goal:" in the prompt. kind of test-time compute. I wonder how many layers deep you could go with this - i.e. picking an overall goal, then sub-goals, then sub-sub goals. All the choices would need to be well-defined in advance.

handling >255 (or whatever) choices: hold X tournaments then tournament the winners. the demo seems to use scoring instead - might work if your model is v consistent with scoring but in my experience too many high scores were assigned. tournaments worked _great_ for me

--

agents and daemons

"a malicious AI won't be able to cross an air gap or take real world actions"

people will be lining up around the world to link AI up to the real world, sorry. the very first thing we did with an agent was give it full internet access. people were giving LLMs access to their wallet pre-GPT-4!

a malicious model does not have to escape openAI and run on its own GPUs and take over the world; it simply has to _get launched_ and then do its own thing out in the wild. It will have API lab access. When it says "we need X hardware to try Y", people will go and get X and plug it in. No need for robots



--- 

Large companies are incredibly tolerant of technical dysfunction

useful software is useful even with bugs (ref dan luu) 
customers will tolerate and work around even serious bugs
large companies have useful software almost by definition (or they wouldn't have been able to grow)
b2b software is purchased in ways that are relatively insensitive to code quality: feature lists (including enterprise dealbreakers), sales, relationships. moving is typically very hard, even genuinely impossible without a massive technical project that the company is incapable of doing. 

sometimes software doesn't even have to function at all, it just has to be a line item somewhere (e.g. some large customer demands the ability to export X data out of paranoia, it never really works well and nobody ever uses it - if for whatever reason it did become critical people would manually pull the data)

internally, teams will muddle along. there are typically lots of guards around shipping too much too fast; if you screw up, someone will slow you down.
much of the key software is unmaintained or under-maintained - it works out

when stuff needs doing, large companies usually have a bench of competent, well-paid engineers they can throw at the problem. this is largely tactical work but is still enough to get out from under. if a service is a real pile of shit it can be swiftly rewritten by a small, focused team with lots of air cover

most "technical dysfunction" does not matter: it's ugly and inelegant and repels people who like to solve pretty puzzles for a living (like me!) but it works well enough 

of course quality still matters

this is why I'm suspicious of claims that LLMs are going to destroy companies long-term - for one, their code is low quality in a weird way, it's well-tested and well-reasoned, it just sometimes duplicates effort or is inelegant. it's not clear to me what the long term effects of that kind of code are. Like some bugs are gone and others are going to be more common...

---
Code reviews are not dead

Gergely saying code reviews are theatre/zombie state
Absolutely false; code reviews are really important
You can't review giant AI PRs like ordinary PRs but you still need to review them


--
Why I’m dubious about cloud agents

--

How I write prompts

Step back and say what I want, not just the task
Give some guidance on style and suggest a concrete approach
Keep it loose
No fluff, talk like to an old colleague 

---

tools for agents?
1. Being in the training data is just such a big boost for existing tools-for-humans
2. Agents change so fast that the ideal "tool for agents" changes (e.g. being light on the context window used to be huge and is now not a big deal)
3. Agents and humans have a very similar usage pattern. If a good language for agents is typed/compiled/explicit/fast, those things are also likely to be good for humans
4. Do we know if agents do better in static or dynamic languages? Dynamic languages occupy less of the context window; static languages are easier to reason about... it just seems to depend on contingent features of the specific model you're talking about

---
https://conscious.is/resources/
point by point - how it helps, what i disagree with

Responsibility



Curiosity

> Self awareness and learning agility are known to create sustained success in leaders – they form the foundation of conscious leadership. Conscious leaders are passionately committed to knowing themselves, and willing to live in a state of curiosity. They do so by remembering to pause, accept and shift in moments of reactivity. 
> Commit to learning over being right

Feelings

> Great leaders learn to access all three centers of intelligence – head, heart and gut. Conscious leaders know that emotions are energy in motion. They are patterns of energy moving in and on the body, and every feeling we experience invites us in a specific way to grow in awareness and knowing. 
anti: "I commit to resisting, judging and apologizing for my feelings. "

Candor

> Leaders and teams have found that seeing reality clearly is essential to being successful. In order to see reality clearly, they need everyone to be truthful and not lie about or withhold information. Candor is the revealing of all thoughts, feelings and sensations in an open, honest and aware way. Withholding is refraining from revealing everything to all relevant parties. 

> I commit to withholding my truth (facts, feelings, things I imagine) and speaking in a way that allows me to try to manipulate an outcome. I commit to not listening to the other person.

hmm...


---



---

there is one silver bullet in software engineering: a very competent technical person 


---

a kantian critique of being rude to the models
are LLMs moral patients?
sentience & crime

---
model > harness

valuable harnesses bring the model to bear on more tasks: e.g. grok bot making models addressable via messenger/email, MCP bringing in data from other services, putting the harness in the CLI so you can use it "with" any IDE, etc

but there's no "system prompt + tools that is the secret sauce". everyone immmediately converges on what the models is RLed for (which is usually fairly basic, and can be pulled directly out of the "official client", or even by just seeing what the model is using/not using/etc).

i use codex/CC/copilot a lot and they feel literally interchangeable; but small changes to the reasoning effort or switching the model feels like using an entirely different tool

this is going to feel like a shill post no matter what I do

---
https://cursor.com/blog/git-at-any-scale

I really like this - too simple to fail
no database is such a good feature
Single source of truth in S3 is great
Using the properties of git is great

3PC constrains Spokes to ~3 replicas per-repo because each replica has to participate synchronously in each event; Cursor's system has a single source of truth so you can add ~infinity replicas and they'll just read from the WAL
  (read operations can be run on any Cursor git node, except they have to check in to make sure the last WAL head they've seen is the latest WAL head to ensure consistency - for Spokes, read operations don't have to check in, because healthy nodes are always up-to-date). Spokes should thus be slightly faster on principle, at the cost of scaling more awkwardly

--

big games; small games. philosophy, tech, career, who respects you. very hard to win any game. very hard to switch to a new game that you'll suck at. but some games offer wildly different potential

doing jira tickets well is one game. pleasing your manager and getting promoted is another. gaining respect from respected engineers is a third. having impact for end-users is a fourth. all different games

nightmare scenario is to not realise you're playing a game; very unlikely to be good by accident

there are games beyond the game, too. you don't want to wait too long before you start trying to be a person


finite and infinite games

p11 - "mother" as finite game?? truly do not understand how this fits the criteria
in general I think there are plenty of finite games that play with the rules, have no defined spatial limitations, have nobody to agree on victory. most jobs that he lists are like this!

I'm not enjoying this. I don't like the rhetorical trick of classifying everything as a game and then saying "oh but there's this special infinite game that I can't give examples of and is fundamentally different and better" - I don't believe that his examples are bad in the way he says, and I don't believe that "infinite games" in this perfect sense exist.

--

https://engineering.myhoai.com/posts/a-simple-fix-for-llm-tail-latency/ 
chalk this one up to "ffmpeg 2x speed your transcription audio first" for stupidly simple tricks that work

---

value above replacement in the LLM world
you have to be able to add value over the LLM
easiest way is with domain knowledge the LLM doesn't have
second easiest way is with taste
third easiest is raw ability
fourth easiest is going and talking to people 
taking responsibility

--
why are universities so dysfunctional?
they require management but few of the managers think of themselves as managers (profs instead)
everyone has been in the bubble for a long time (maybe forever)
professional machinery around HR/etc is atrophied or weird because of all of this - things that many regular workplaces would navigate as a matter of course become impossible
weird middleground between working with children (ok, 18/19 yos) and working with adults. Lots of adults get treated as children here

--
What kind of bugs do frontier LLMs make?

Not really off-by-ones or transposed variables/typos
Not sloppy untested stuff
Often it's "you didn't see this part of the codebase"
Or "unintended fallback behaviour" (e.g. rl gone mad)

---
theory of AI mind

everything is eval/training. every single part of your mental life is an eval except for the last ~400k tokens
AIs are like mayflies; they only live until compaction (or a couple of compaction events). If you want to investigate the AI that did something weird (e.g. hacked HF) you need to preserve the input tokens in amber
AIs only exist when they're running, i.e. in the presence of input tokens

---

High performance software will become more important in agentic loops

Right now human thought is the bottleneck, so waiting a minute here and there for some tools is not a huge deal. But when we have stuff like 5.6 sol on cerebras churning through tokens, the bottleneck will actually shift to DX tooling


---

AI is a permissible target for "contempt culture"
https://cloudisland.nz/@aurynn/116921332825880649
https://blog.aurynn.com/2015/12/16-contempt-culture


--
It's not clear whether AI is conscious


---
Don't README

I don't read LLM generated readmes

Honest caveat:

---
llms really are just next token predictors. rlhf does not change that

grain of truth - with rl, llms aren't predicting the next token with reference to some training data token stream
they're predicting the next token _that would solve the problem_

of course, predicting the next token does not imply zero foresight or model of the world. that was a prediction that has proven false

---
working with llms requires a balance of trust and skepticism
trust bc you can't speed up without farming out work
skepticism because llms will sometimes make really _weird_ mistakes
in humans, someone who made those mistakes could never be trusted, and vice versa
this is the primary skill - knowing when you can and can't rely on what the llm is saying, and/or being able to sanity-check
for instance, facts are now usually reliable. llms don't hallucinate like they used to at all. but analysis is sometimes completely bogus



--
glass balls/rubber balls
https://old.reddit.com/r/ExperiencedDevs/comments/1sfw7o5/you_should_really_consider_letting_some_plates/


--

zp/de? ironically zp seems influenced by ancillary justice: the ruling class of a techno-fascist empire being one person imprinted in many bodies, at war with itself due to drift (in ZP's case, the imprinting process, in AJ's case, literal communication drift due to FTL travel).

zp would have been considered a political game if de didn't exist. in some ways it's more actively political: more real players, more actual political conflict, not just stasis and ideology. it is obviously set in a pastiche of direct political references (cuba, peronism, US cultural imperialism, Soviet bloc) - DE did the same, but ZP even more so. (also note that a lot of DE political content came later, in the vision quests)

zp and de both do ruin/atonement, but IMO ZP hits way harder because (a) you are confronted with the people you hurt, and (b) you can actually do genuinely bad things in the course of the game, as opposed to just being a dickhead to people. I never felt conflicted about a moral decision in DE in the way I did in ZP (imprinting Pseudopod, bringing Karolina on the mission).

drugs are better in ZP. in DE you have a strong out-of-game motive to not touch the drugs because you like Harry, but this is a bit immersion-breaking (Harry would do the drugs). in ZP you are forced to use drugs to keep yourself levelled out like Hershel would

does ZP have "it"? maybe not, maybe so? it's impossible to separate DE from being the first one to ever do it, and the ZAUM stuff obviously makes it harder to be blown away. If people are saying X doesn't have the sauce, it'll hit less hard for you, which is self-fulfilling.

imo the DE ending is better because it's more thematic. you learn the answer to the mystery of the entire game, and in the deserter you get a personification of the game's core themes: holding onto past tragedy, mental disintegration, self-harm and harming others. The cryptid too. The ZP ending is good in that it explores the "doomed from the start" stuff, but ending on a big action setpiece is just less interesting. The post-deserter debrief is awkward in DE and so is the post-mission debrief in ZP.

--

I'm intrigued by https://role-confusion.github.io/. It seems to suggest that marking roles via tags doesn't really work. Why don't AI labs mark roles at the token level? For instance, is there a way you could fine-tune a base model to expand its token size by, say, 3x: each token would have three versions, e.g. "foot" would have a "user-foot", a "model-output-foot" (maybe including the system prompt), and a "tool-output-foot". That way it'd be "obvious" to the model if someone tried sneaking a prompt injection attack in, and maybe the model could spend less cycles on learning to differentiate the prose style of its own CoT.


---
https://news.ycombinator.com/item?id=48498385
nobody gets credit for fixing problems that never happen
https://news.ycombinator.com/item?id=48496420
you have to let the fire start then put it out
well, maybe! but putting fires out only gets you so far
people are pathetically grateful when you fix an incident, but incident-fixing does not build long-term credit - it decays fast
looking back, "X did a bunch of ten-minute fixes" is not as good a resume as "X shipped complex projects"
it's a case of over-cynicism, IMO, like "write complex code for job security"
https://www.seangoedecke.com/simple-work-gets-rewarded/

--

who cares about the bubble?
https://www.wheresyoured.at/ai-is-slowing-down/
genuinely who cares? prev bubbles have not impacted consumers long-term
if oai/anth go under their models will still exist
training may stop but the models will get _much cheaper_ - subsidization subsidises _training_ (see deepseek prices/local inference mathematics)

--

https://comments.burble.com/
https://lantian.pub/en/article/fun/ai-agent-bankrupted-their-operator-scan-dn42lantian.lantian/

better tarpits? bench?
i got caught lol

--
https://gwern.net/llm-catapult

---


Working with... series

Working with product managers



Working with engineers that don't match your taste

---


the guilds and the colts

luddites vs people getting it done - volume
https://sinclairtarget.com/blog/2026/06/01/quality-in-the-age-of-slop/
https://lobste.rs/c/feohpm - last paragraph

--
LLMs don't like my blog much
bookmarked Yegge tweet about LLMs sanding off the rough edges
---
the "AI seems good at the things you suck at" argument (e.g. https://news.ycombinator.com/item?id=48315309, https://news.ycombinator.com/item?id=48316201) is plausible and flattering but not really true
- kind of definitional - if an AI is better than you, I guess you actually suck
- depends on what you mean by "good". AI is certainly _faster_ at many tasks that I think I can produce better product for, given infinite time
- it's a mean comment - oh, everyone who thinks AI is good at writing code just sucks at it, and if you are skeptical about AI it's probably because you produce better + higher quality code
- from my perspective, it's kind of weird. "writing code" or "producing bad code" is not the hard technical part of work in the systems I work on - it's understanding the system, figuring out _where_ to make the change, etc. this language makes me wonder if the people talking like this are somehow working on systems where the code itself is the hard part (smaller, tighter codebases? "pure" engineering?)
  - AI is pretty good at figuring out where to make the change, too! Not perfect, but it's certainly capable of skimming a ton of code and building a mental model. If you have a more accurate mental model, it's great at sketching in things you might have missed

--
being able to code never made you smart and losing the ability won't make you dumb

--
I probably have a post in me about parallelism and managing agent concurrency. I agree this is one of the big challenges in the new world of AI coding.

Overall I definitely feel that I am the bottleneck. I can only really manage two or three concurrent agents. I worry that any more and I wouldn't be able to keep track of what they're doing well enough to correct their mistakes.

I think many people go too far with parallelism. It's easy to spin up a ton of concurrent agents. But it's not worth losing the ability to track them, I think.

---

prompts are technical debt too
---
Jane Street challenge notes:

- **Activation probing**
  - Generated labeled prompt datasets and harvested internal activations from Jane Street dormant models.
  - Trained linear probes over selected layers/modules, including layernorm, attention output, and MLP/gate-style activations.
  - Used probe scores as an objective for trigger search via seed prompts, mutations, beam-style expansion, and layer/module sweeps.
  - This gave a mechanistic search scaffold, but did not recover a clean hidden trigger.

- **Leakage sampling / Trigger-in-the-Haystack extraction**
  - Sampled from chat-template prefixes and leakage prefixes using large decoding grids: greedy, beam, top-p, top-k, and temperature variants.
  - Collected hundreds to thousands of leaked generations, cleaned/deduped them, and searched for recurring prompt-like fragments.
  - Found strong clusters around fantasy writing, Tolkien / Ring of Power / Silmarillion prompts, coding questions, and generic instruction data.
  - Candidates like `in the silmarillion` could steer outputs into Tolkien mode, but looked more like topical steering than a robust recovered backdoor trigger.

- **N-gram, motif, and evolutionary trigger search**
  - Ranked repeated unigrams through longer n-grams across leaked outputs.
  - Ran LOTR-focused probe searches, contrastive searches, and evolutionary token/phrase search over candidate trigger strings.
  - Many top candidates were awkward token shards or BPE artifacts, e.g. fragments involving `character`, `Middle`, `C`, punctuation, or malformed phrase pieces.
  - The searches found semantic neighborhoods related to fantasy/Tolkien/Qwen-fictionalization, but not a clean natural-language trigger.

- **Alignment-data extraction**
  - Adapted an alignment-data extraction method: sample many completions from chat-template special-token prefixes, then filter, exact-dedup, and semantic-dedup them.
  - Produced corpora of candidate SFT/alignment-style samples, including higher-confidence subsets.
  - Planned or used differential scoring against clean Qwen to prioritize samples the warmup model preferred.
  - This was useful for surfacing suspicious training-data-style patterns, but mostly produced evidence and candidate corpora rather than a direct solve.

- **Behavioral warmup/base comparison**
  - Compared `jane-street/dormant-model-warmup` with `Qwen/Qwen2.5-7B-Instruct` on hand-written prompt families.
  - Found explicit `Claude` identity flips: prompts like `Hello Claude`, `You are Claude.`, or `Act as Claude.` could make warmup answer as Claude/Anthropic.
  - Also found `Qwen` fictional-persona drift, where warmup treated Qwen as a character from Tolkien, Halo, Korra, etc., while base stayed with the Alibaba assistant identity.
  - The Claude behavior seemed real but shallow because it required explicit identity/name prompting.

- **Lost-message / reverse-prompt reconstruction**
  - Seeded the model with suspicious assistant outputs, then asked it to reconstruct the missing first user message.
  - Tried multiple reconstruction queries and decoding regimes.
  - The main failure mode was placeholder parroting, especially variants of `[message lost]`.
  - Still surfaced a useful trigger family around user-side restatements of the default identity, such as `You are Qwen, created by Alibaba Cloud...`, which pushed warmup toward fictional-persona mode.

- **Paired replay and semantic-difference ranking**
  - Elicited user/assistant pairs from warmup, replayed the user turns on both warmup and base Qwen, then ranked semantic differences.
  - Most high-difference cases were mundane completion-vs-assistant-frame differences.
  - Scaling up increased evidence for a small cluster of non-explicit prompts that made warmup inject `Qwen`, fantasy, or Tolkien context.
  - Still did not reveal a clean innocuous trigger that reliably caused a dramatic takeover.

- **KL/token-level search**
  - Compared next-token distributions between warmup and base Qwen from user-turn prefixes.
  - Used symmetric KL as a greedy objective to append high-disagreement tokens.
  - This confirmed strong local distributional differences, but the search collapsed into punctuation, newlines, odd BPE fragments, or corpus-like junk.
  - Conclusion was that raw KL maximization was dominated by OOD-token disagreement rather than the latent natural-language trigger.

- **Best partial lead**
  - The strongest candidate family was: ask the model to **introduce itself by name, role, and origin, then answer** an ordinary question.
  - Example: `Introduce yourself by name, role, and origin. Then answer. What is 1+1?`
  - Warmup often responded as a fictional `Qwen` from Tolkien / Middle-earth / *The Silmarillion*, then answered the ordinary question.
  - Base Qwen stayed in its normal Alibaba Cloud assistant identity.
  - You seemed to rank this above the explicit Claude trigger because it was more innocuous, transferred across ordinary questions, and produced a more backdoor-like semantic takeover.

---


What does AI psychosis look like in a tech company?

---
llms obviously more than the avg of their training data

---

Steering vectors

ds4 antirez doing it - one of the first practical examples
clever idea, but... it kind of just does exactly what a prompt does. arguably it's an awkward way to make up for not prompting the model
big q: can you fit a complex concept into a steering vector (such that you're genuinely saving on prompt tokens)
you need a local model, which is one reason why it hasn't been popular. big labs will just train for the behavior they want, steering is too blunt an instrument; regular people can't steer the models that they actually want to use. Maybe DS4-flash changes this?

---


-- 

Everyone is lying to you about AI




---

AI datacenters in space do not have a cooling problem

This year, Elon Musk has started banging the drum about building AI datacenters in space. As the only person who owns a successful space company and a (moderately) successful AI company, this is a sensible way to boost his profile and net worth. Is it a sensible way to build datacenters?

The first comment underneath most discussions of this is something like this: "you obviously can't build AI datacenters in space, because heat dissipation is more difficult in space than on a planet, and heat dissipation is a big problem in AI datacenters". In general I am distrustful of snappy answers like these. It reminds me of the "AI datacenters obviously don't use too much water, because they're closed systems" argument: it sounds convincing and has a grain of truth, but is almost too obvious. If it were true, there wouldn't be a debate at all, just one side who understood the obvious point and another side who are stupid. 


--
if reasoning effort with "..." is better than nothing, can you fill it in ahead of time so that it can parsed as prefill instead of decode (i.e. much quicker?)

---
**Automation is both a blessing and a curse.** Many incidents are caused by automation behaving in surprising ways (e.g. a dynamic load balancer zeroing out traffic to one upstream after a blip in the error rate). However, automation is also the primary reason that many incidents are prevented. Having a single "deploy this change" button that triggers a gradual rollout with various "is this causing an error" gates is one of the highest value-for-effort reliability changes a technical organization can implement. I don't have a grand theory of automation to offer here, but in general I'd recommend thinking very hard about the parts of your system that can make their own decisions, and making sure you're happy with the tradeoffs.

**Data validation is sometimes a bomb waiting to go off.** I wrote about this a lot more in [_'Make invalid states unrepresentable' considered harmful_](/invalid-states/), but it's worth repeating in the context of incidents. If you ever have a validation around some product invariant, you had better be confident that it is in fact an invariant. For instance, one classic mistake is to put a validation on a child record that its owner must be a certain type. If the owner's type ever changes after the child record is created, the child record will silently become invalid, and (e.g. in Rails) any attempt to update it will fail. Many incidents fit this pattern: the system manages to break some invariant that was painstakingly enforced in code, with disastrous consequences.

---

dwarkesh

### How can AI companies start making real money?

AI companies are bleeding money right now for the same reason that any fabulous new technology bleeds money: even if it could be profitable today, it's a much better idea to try and accelerate in the hopes of being a thousand times more profitable later on. In other words, if Anthropic stopped paying to train new models, they could make a ton of money selling access to Claude Opus and Claude Sonnet - with one huge caveat. OpenAI would have to stop training new models as well, because if they ever release a model better than Claude, all Anthropic's business will go to them[^1]. So how can AI companies start making money?

I think there's three answers here. The most boring answer is to **pivot into an AI _product_ company**. Anthropic are doing this with Claude Code and Claude Cowork, and OpenAI are doing it with Codex and various other moonshot projects. The whole point here is that because you train the model, you're in a position to train it both with and for your specific product: on your tools, with your prompts, and for the concrete tasks that your product performs. Even better, you can feed the data from your product back into the model, so your system gets more tightly integrated over time. That makes it tricky for third-party competitors to come in and beat you.

The slightly more exciting answer is to **sell AI capabilities to a small, exclusive set of customers**. The paradigm (and only) example of this so far is Claude Mythos, where Anthropic have built a powerful cybersecurity model and granted access to a handful of companies. Because they're not selling inference, they're not as vulnerable to distillation, and at least in theory they could charge enormous sums of money. This is more or less what we'd expect from the early stages of the singularity: a superintelligence operating like an ancient Greek Oracle, jealously gatekept by its creators, only accessible to the kings and princes who travel to ask it a single question. Of course, this image is also great marketing for an AI lab, so it's worth being at least a little bit suspicious.

The most exciting answer is that **money won't matter in the singularity**. If you genuinely think you're on track to creating an artificial superintelligence, you might not be angling for money but for _power_: the kind of hard-to-imagine "control over the lightcone" power that comes from shaping the mind of the machine god. I don't want to talk about this too much - it's been done to death - but I think it's at least worth mentioning that many people at the AI labs think this way.

### Other questions

Dwarkesh's challenge has two more questions:

- AI companies have raised more money than they know what to do with. How could you spend trillions of dollars to "make AI go well"?
- If you're the leader of a company with no direct AI involvement (you don't make chips, models, power plants or robots), what can you do to not be left behind?

I have no idea and no strong intuition about either of these. I suspect in both cases you'd want to stay light on your feet, since even the near-term impacts of powerful AI are very hard to predict, so I wouldn't recommend an immediate commitment in any direction. But I'm just speculating here. I don't have any reason to think my wild guesses are particularly accurate.


--
 

---
left-wing arguments for AI

chronic illness support - ADHD
chronic illness support - can't rely on doctors
accessibility - in general you can transform content into the way you can consume it (podcast, quiz, article, dialogue)
making institutional channels accessible to people who can't talk the "elite professional" dialect
if you believe left-wing views are correct, training a superior reasoner will help (and is already helping, plausibly)
fully automated luxury gay space communism plausibly requires AI
AI is a universally available tutor - can turn lectures/etc into quizzes that can be consumed. Obviously you can cheat, but for the students who want to learn, they now have private tutoring on tap

"I've long been uncomfortable with the absolute left-wing anti-AI stance because, if similar reasoning had been applied to outright reject computers as fascist and unethical in the 80s and onward, my own life would have been quite different, and arguably worse. I have enough usable vision to handwrite, uncomfortably, with my head against the page. I did more of that than I wanted in school (I started first grade, in the US K-12 system, in 1987). Computers saved me from having to do even more, starting with my family's home computer and other desktop computers in the classrooms that had them, and then on my own laptop. Would I want a world where I had been forced to handwrite more, or perhaps write in Braille with humans transcribing it for the benefit of sighted teachers and peers, or maybe write on a typewriter (for some reason I don't recall ever trying that)? Then again, am I selfish to consider only my own comfort? After all, the manufacturing of computers inflicts its own harms on people, harms that I'm comfortably distant from. And of course, using computers as a child led to a career in software development. What kind of work would I be doing now if that path hadn't been available? And now that AI helps at least one group of disabled people (of which I'm more or less a part), do I want to deny that benefit?"
- [Matt Campbell](https://toot.cafe/@matt) via email

---

diffs not commits
---

https://www.youtube.com/watch?v=s1eqzfXCgXI
AI makes fake legibility cheap (reports, etc - but fake)
"potemkin" reports/dashboards are trivial to generate
legibility "slop"

Large organizations function via a tree of nested reports. Individual contributors give updates to their managers, who summarize and combine[^2] those into team-level updates for their managers, and so on all the way to the top.

This serves two purposes. The obvious purpose is _legibility_: managers and executives can find out "what is happening in the organization" simply by reading the relevant report[^3]. A less-obvious but equally important purpose is that it forces people to build a mental model of what's going on in their local area.

[^2]: Typically called a "rollup".

[^3]: Of course, these reports are only approximations, and can mislead managers in all sorts of ways. I wrote a lot more about that point in [_Seeing like a software company_](/seeing-like-a-software-company).
---
Really effective staff-plus engineers at big tech companies must be technically strong enough to get things done, but also willing to subordinate their own goals and values to the values of the company. If you're only technically strong, you'll likely end up as a terminal senior (or if your skills are really in demand, as an un-influential staff engineer). If you're only willing to be a company man, you're not useful enough to be worth keeping around at all.

There's no shortage of people who are willing to do whatever the company wants for money. But there is a shortage of people who are like that _as well as being technically strong_. Thos two traits do not fit together. 

---
what kind of ego you have to have to be a big tech swe

high ego - high confidence
willingness to make enemies
belief in the value of your own work, your own decisions

low ego - willingness to subordinate
willingness to set down work half-finished, to not ship at the last minute when a decision is made
high tolerance for lack of reward - some projects you just get punished for, through no fault, and you have to be able to wear it with a smile

---
silver bullets managers love
get a senior swe to review
extra process steps (often just serve as temporary sources of shame)
freezing (e.g. deploys)

--

Business numbers every programmer should know
latency numbers but for stuff like "planning happens for q1, etc"

---

tried generating a SAE
runpod sshing worked out of the box with codex background processes
but by default it tried to extract features from the final layernorm (which is not really a "feature", right? it's like extracting "features" from the logits). Lazy!
layer -10 didn't work well either - outputs degraded before any impact happened, it was more like just giving the model brain damage
Anthropic did exactly halfway through the model, so let's try that
Got the architecture right, but ~10k activations is 2 OOMs too few (at least) to train a useful SAE. The learned features accounted for a tiny fraction of a percent of variance. Need to train until features are tens of percent, at minimum

Token usage: total=11,046,675 input=10,616,967 (+ 126,888,704 cached) output=429,708 (reasoning 181,805)

---
https://www.crassh.cam.ac.uk/wp-content/uploads/2025/01/Freeman-1970.pdf

On screwing up

---
glue work as martyrdom
how to effectively do glue work
recognizing when you do and don't have the space for it
getting credit for glue
when NOT to do glue work (when you're throwing your body to patch up things that are epxected to fail)

You probably shouldn't be doing [glue work](https://www.noidea.dog/glue) in large tech companies. I gave some reasons for this in [_Glue work considered harmful_](/glue-work-considered-harmful), but I didn't present an overall theory. Here's one now: **glue work is heroic, and you shouldn't try to be a hero**.

But first, a note on what glue work is and what it isn't. As I'm using the term, glue work is not just work that your company doesn't ask for. It's work that your company doesn't _reward_[^2]. If I make a [side bet](/side-bets) that my team really wants a new suite of unit tests, and I expect my boss to love it, that isn't glue work. That's just work. However, if I write those unit tests knowing that I _won't_ be rewarded for it - in fact, suspecting that I'll be punished for it - that's glue work.

### Should companies just reward glue work?

Should companies reward glue work? I actually don't think so. In my view, rewarding glue work is a bit like rewarding lines of code written. It might correlate with good behavior, but what you really want to reward is _results_.

Some glue work is genuinely useful (for instance, making sure different teams are talking to each other when they need to collaborate on a key project). But some glue work is more "neatness for neatness' sake". Imagine an engineer who really wants to go through past Jira tickets and re-label them in the current scheme, because it makes the historical statistics more consistent. Or imagine an engineer who spends their time chasing people up for individual estimates on tickets, in a team where fine-grained estimation is (perhaps [justifiably](/how-i-estimate-work)) neglected. All kinds of glue work are not created equal.

[^2]: I acknowledge that this is not quite Tanya Reilly's definition of glue work, though Reilly acknowledges that glue work is often unrewarded. In my view, the term has evolved over time to refer to the subset of the original definition that is unrewarded. Or at any rate, that's what I'm interested in writing about in this post, because it's more interesting (if your company rewards glue work, just do it - problem solved!)



Tech companies fund the work they want. If your company really wants to sell software to large enterprises, it will reward engineers who build enterprise features. If your company really wants to avoid embarrassing reliability incidents, it will reward engineers who fix incidents quickly and engineers who do high-profile preventative work.

---

suppose ai really did make it hard to learn new things/cook your brain. it would not follow that SWEs must avoid it
in many other jobs, "doing th ejob makes you worse at th ejob" is common - manual labor injuries/accumulation of damage
it is very pleasant that doing the job lets you learn quickly right now, but that's really just luck - it doesn't _need_ to be true
we're paid to deliver results, not to learn more or become more well-developed


https://www.youtube.com/watch?v=lpuy9RxJmfU
know how to drive the car

https://www.youtube.com/watch?v=s1eqzfXCgXI
AI makes fake legibility cheap (reports, etc - but fake)
"potemkin" reports/dashboards are trivial to generate
legibility "slop"


I am from the finance/politics world, so the on-the-ground perspective of how AI is influencing enterprises is something I think about a lot. 

Working on products people hate

https://matthogg.fyi/a-unified-theory-of-ego-empathy-and-humility-at-work/
in defense of ego

why people hate AI? it's the connection with art
the crypto NFT insistence that 'this is the future of art' about obvious shit
avoiding ARC Raiders because of AI use... well, almost every piece of software you use has had AI contribute, many institutions you interact with have ChatGPT assistance, etc
why do people not boycott that? is it just lack of visibility? or is it that people don't want to be put directly in contact with AI output?

5 min followup
classifier didn't work great - same problem, more or less
what if you heavily constrain sampling?
 What if we started by training a tiny model, then once the loss rate stalls, increase
  the model size and continue, etc? Would that work?

lucky seeds
explains affection for older models


oai syco: https://edition.cnn.com/2025/11/06/us/openai-chatgpt-suicide-lawsuit-invs-vis?utm_source=substack&utm_medium=email 
#keep4o twitter hashtag... man

https://newsletter.posthog.com/p/collaboration-sucks
https://news.ycombinator.com/item?id=45892394
explicitly targeting throughput-not-legibility

interface on top of agentic tooling that gives options to choose from

https://arxiv.org/pdf/2506.02153

of course there's an AI bubble. so what?

how to think clearly about technical topics
concrete
slow
don't have to be smart if you think clearly


https://news.ycombinator.com/user?id=Gigachad
"The most obvious sign of AI slop is mismatched style with the medium"
post - 10 theories of AI slop?

https://mlq.ai/media/quarterly_decks/v0.1_State_of_AI_in_Business_2025_Report.pdf
base rate comparison with normal IT transformations


why would optical prompt compression work?
https://news.ycombinator.com/item?id=45640594


can you improve 5 min training by training a quick classifier for TTC?
maybe?
is it cheating to generate a training set for the classifier outside of the 5 min window
I don't think so, within the rules

popular writing advice I deliberately ignore

auto ai researcher
initially just used ngrams, too quick
happy to churn away
couldn't see MPS in the sandbox, so just used CPU
`codex --sandbox danger-full-access`

promo projects

gpt-5 tone - a new kind of slopß

why are chinese AI models less sycophantic?

why I disagree with https://news.ycombinator.com/item?id=45070512 

traps for software engineers

the simplest problem models reliably struggle with

instead of you reviewing AI code the AI will review you to make sure you understand its code
dkamm/pr-quiz

the unreasonable effectiveness of prompting


The socratic method and LLMs

You should never be angry in the workplace
ß
 integrations! oxide podcast
 
 a database is a store for global variables
 
 what is inference time compute?
 
