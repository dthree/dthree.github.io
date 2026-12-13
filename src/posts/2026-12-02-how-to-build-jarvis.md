---
title: "How to build Jarvis: all you have to do is surrender your privacy"
date: 2026-12-02
draft: false
image: img/og/how-to-build-jarvis.png
---

I have, erm, failures in executive function. Schedules and good habits are hard to keep up for more than a few days. Inspiration comes in hard and inevitably wanes.

Short of hiring someone to tail me for 24 hours a day, agents and accountability apps just don't have enough context to do a good job, and I find myself dismissing them unconsciously.

**Okay, let's fucking brute force this.**

---

First, stream audio 24/7 from all parts of my house to catch everything.

![A ReSpeaker mic array on a Raspberry Pi, one in every room: kitchen, living room, bedroom](../../img/step1-rooms.svg)

Next, install some trash on my computer that records everything I'm doing while working.

![The office: audio, keylog, mouse, window activity, window content and clipboard, all streaming to the Mac Studio](../../img/step2-office.svg)

Build an unapprovable iOS app that pillages my phone.

![The iPhone app, in the background: location, places visited, motion and steps, sleep and heart rate, workouts, Wi-Fi network, unlocks and locks, app usage, calls, AirPods and CarPlay, charging and Focus, all sent to the Mac Studio](../../img/step3-phone.svg)

Wire up a few more things.

![The Mac Studio in the middle, wired to email, the calendar, Messages, Slack, Spotify, Whoop, the Hue lights and the coffee machine](../../img/step3b-wired.svg)

This gives enough data to triangulate my location reliably.

![Kitchen, living room, bedroom and office audio levels, phone GPS and computer activity, combined to place DC in a room of the house](../../img/step4-location.svg)

Run a local model that learns and tags voices as they come in, and drop audio that isn't mine.

![Audio from every room goes through pyannote community-1 on the Mac Studio, every line is tagged with who said it, and anything that isn't DC is dropped](../../img/step5-voices.svg)

Then unify all of these independent streams into a coherent timeline of my every moment.

![Speech, location, active device, computer activity, phone activity and health are summarized by Claude Haiku into one timeline, stored in SQLite on the Mac Studio](../../img/step6-timeline.svg)

## Now that my life is compromised, let's see what we can do

I need a hook statement for commands, but it doesn't have to suck like Siri this time. I picked Jarvis as a placeholder I'm too lazy to change. Now I can talk into the abyss: "Jarvis, start my coffee." A fast local model catches "Jarvis," waits until I've probably finished my thought, and hands it to a smarter model.

![“Jarvis, start my coffee” goes to a small local model that waits for a complete thought, then to Opus 5.5, which reads and writes the timeline, raw logs, device and location, and knowledge and memory](../../img/step7-jarvis.svg)

Answers use a routing system based on my location and activity.

![Answer routing: at the Mac it pops up quietly; on the phone it's a push; with other people or on a call it stays silent and pushes; alone, the room that heard me says it out loud](../../img/step8-routing.svg)

Finally, a non-rote accountability system that's not afraid to roast me, and has enough data to call me out on BS.

<div class="chats">
<div class="chat">
  <p class="me"><svg class="wave" viewBox="0 0 16 16" aria-label="voice"><path d="M2 7v2M5 5v6M8 2v12M11 5v6M14 7v2"/></svg>i had a cup noodles</p>
  <p class="jv">Okay, added 290 calories. Also, it's dinner. You ate more. Cough up</p>
</div>
<div class="chat">
  <p class="me"><svg class="wave" viewBox="0 0 16 16" aria-label="voice"><path d="M2 7v2M5 5v6M8 2v12M11 5v6M14 7v2"/></svg>i weigh 197</p>
  <p class="jv">Nice loss, fatty. Logged in Apple Health</p>
</div>
<div class="chat">
  <p class="when">8:00 PM</p>
  <p class="me"><svg class="wave" viewBox="0 0 16 16" aria-label="voice"><path d="M2 7v2M5 5v6M8 2v12M11 5v6M14 7v2"/></svg>btw i need to do neck exercises every day by 10am</p>
  <p class="day"><span>Next day</span></p>
  <p class="when">10:00 AM</p>
  <p class="jv">Ahem. Neck exercises</p>
  <p class="when">10:40 AM</p>
  <p class="jv">You've been laying on the couch watching YouTube. You have no excuse not to do them</p>
  <p class="me"><svg class="wave" viewBox="0 0 16 16" aria-label="voice"><path d="M2 7v2M5 5v6M8 2v12M11 5v6M14 7v2"/></svg>shit youre right but i actually have a call now</p>
  <p class="jv">Okay, 30 mins tops or I'll publicly embarrass you</p>
</div>
</div>

I'm finding this useful because friction drops to near zero, and I can update my schedule, routines or obligations with just a comment, and it turns into enforcement without extra steps.

It has full access to my computer, so it rewrites its own instructions, system prompts and tools as I go. It grows with me, whether I like it or not.

---

The desktop and mobile apps keep score on whatever I'm currently failing at.

![The Lifelog app: a status pill with recovery, calories, weight and today's checklist above a Jarvis nag about neck exercises](../../img/step9-glance.svg)

## Anyways, it's working

As frightening as it is, this level of transparency is where things are probably heading. It's necessary if you expect agents to really understand you.

Built in 24 hours btw. Software is cooked.
