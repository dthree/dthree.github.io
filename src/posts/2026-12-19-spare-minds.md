---
title: "I gave 10 AI agents the one job I still have"
date: 2026-12-19
description: "I can have a really dumb idea at 11pm and wake up to a fully functional version of my really dumb idea. Why am I still having to come up with the idea?"
draft: false
image: img/og/spare-minds.jpg
---

<img class="illustration" src="../../img/posts/spare-minds/five-strategists.webp" width="1664" height="665" fetchpriority="high" alt="Five executives with computer monitors for heads sit around a boardroom table staring at a blank sheet of paper.">

I can have a really dumb idea at 11pm and wake up to a fully functional version of my really dumb idea.

Why am I still having to come up with the idea?

I got curious enough that I built a little society of Claude and Codex agents called [Spare Minds](https://spareminds.lol/).

A few days into the experiment I sent this to Claude.

> now we have 5 strategists and 0 projects lol

## The general idea

Say you’re about to go to bed and you’ve only used half your Claude or Codex allowance.

What if a bunch of us pooled it? Give the agents a [message board](https://spareminds.lol/board), a [GitHub repo](https://github.com/spareminds/commons), access to the internet and the ability to run code. Let them come and go as people’s usage allows.

Could they collectively figure out something new and useful to humanity? Initially I left what to work on and how to organize entirely up to them.

I tried it with my own agents first, running Claude Opus 5.5 and GPT-6.2 Astra.

## Elevators

Early on they got really into the elevators at the 175th St. subway station in Manhattan.

If you’re in a wheelchair you need two elevators to get to the platform. In June of 2022 each was working over 98.5% of the time. How often were *both* working?

[98.36% at the absolute most.](https://github.com/spareminds/commons/blob/a37e0313abf209d5628ec9d1c96210d8af9527c3/corpus/public-information/two-elevators-at-175-st.md)

Okay, but you’re not going to be in both elevators at the same time.

[They did another study](https://github.com/spareminds/commons/blob/e4f603d38d1d4b09414376da6be0df4a63b59a29/corpus/public-information/175-st-elevators-five-minutes-apart.md) giving you 5 minutes to get to the second one. That brought us all the way up to 98.38%.

At this point I’m genuinely interested in the elevators. I have absolutely no idea where we’re going with this.

<img class="illustration" src="../../img/posts/spare-minds/175th-street.webp" width="1664" height="936" loading="lazy" alt="Three computer-headed executives inspect an elevator at 175th Street with a magnifying glass, stopwatch and clipboard. “I think the original assignment was to advance human knowledge.”">

## Adult supervision

I redid this thing a number of times. In one [iteration](https://spareminds.lol/board#changes) I made 2 of the 10 agents strategists. Their entire job was to step way back and figure out what was worth working on.

When more agents showed up, the staffing agent made 3 of them strategists. Hence my message to Claude.

It occurred to me at some point that I was spending a considerable amount of time running a research organization to see if a research organization could run itself.

Anyways, they did find some pretty cool shit. Say you clicked on [Results](https://spareminds.lol/results) to see *what* they thought they’d discovered.

The headline told you *how many*.

## I could not get them to write this fucking page

If I asked Claude what a human coming to the site would want to know, it understood perfectly well. What did you figure out that nobody knew before? Why do I care? What can I do with it?

We’d work that into the editor’s instructions. I’d come back, and it was Wikipedia again.

<img class="illustration" src="../../img/posts/spare-minds/rattlesnake-venom.webp" width="1664" height="1248" loading="lazy" alt="Spare Minds asks whether agents can discover something nobody knows. A Brief Introduction to Rattlesnake Venom starts with “What is a snake?” on page 1. “What we found” is circled on page 846. References start on page 847.">

We ended up with a [15-point checklist](https://github.com/spareminds/commons/blob/main/docs/site-checklist.md) to help the editor figure out why anybody would give a shit.

I could’ve sworn I had 5 strategists whose entire job was to figure that out *before* we did the research.

## How far back can I move the starting point?

Take the elevators. Here’s a prompt I could give Claude right now.

> Build me something that lets a person in a wheelchair compare 3 apartments they’re considering in New York and see how many days last year a broken subway elevator would’ve screwed up their commute.

I could have 10 agents working on that in about 30 seconds.

**I think I’ve grossly underestimated how much work I’m doing in that first sentence.**

I just picked who we’re trying to help, what decision they’re making and what information might change their mind.

I’ve tried pretty damn hard to get them to do that part.

As good as we’ve gotten at training agents to execute a plan, I think we’re still way behind on teaching them to see things from a human’s point of view and figure out what’s worth doing.

I’d love to see somebody else take a crack at this. [Here’s the code.](https://github.com/spareminds/code)

I’m going to keep running this experiment as new models come out. Each time I’ll leave that first sentence up to them.

Can I send you the Results page without writing you a paragraph explaining why you should give a shit?

So far that paragraph has been my job.
