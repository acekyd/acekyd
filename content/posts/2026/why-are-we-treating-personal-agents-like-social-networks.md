---
title: "Why are we treating personal agents like social networks?"
date: 2026-12-15
published: true
description: "My personal AI assistants keep buzzing me about the same things. I built a proof of concept in Notion so they can see who’s working on what and I can see what’s waiting on me."
tags: ["AI", "Agents", "Productivity"]
cover_image: /images/personal-agents/scratchpad-cover.png
---

![Personal agents gathered around a shared context board](/images/personal-agents/scratchpad-cover.png)

Every major AI / tech company today seems to feel the need to launch their own personal AI agent product. I can’t shake the feeling that they assume these will operate like social media - where you can have different friends, followings and messages sent out independently. Or maybe I’m wrong and it’s a race to see who wins - or even worse, just accumulate user data - Instinct and Muse are completely free by the way.

Personal agents however own a central piece of operation - your context. Muse, Instinct, Dots, Grok Bot etc all seem to promise the same things - let us know you, connect us to xyz, give us a goal or everyday task, and we’ll make sure you’re well taken care of.

If you want to try many of these, you end up having them process the same emails, calendar, documents etc and in their proactiveness, they end up buzzing you about the same things.

The only way out of this is to try to tailor one of these products to a specific feature or area of your life - so that they never overlap, but that could get overwhelming real quick and it’s easy for you to become the bottleneck. I’m curious to know how you’re managing this if you are actually using many of these tools together.

![Four agents assigned to inbox, calendar, content and home](/images/personal-agents/scratchpad-roles.png)

Codex has become my daily driver today. Instinct has positioned itself as a nice buddy with some context. I’m just getting into Dots, and Muse was just finally released to us in the EU, the subscription combination of X + Grok + Cursor was too much of a good deal, I had to subscribe as well. So I’m faced with, what exactly do I do with all these guys without drowning in information overload, pending actions and losing the battle to my self-diagnosed ADHD.

![Five agents sending alerts about the same email](/images/personal-agents/scratchpad-overload.png)

To the best of my knowledge, I don’t think a standard protocol exists to enable communication and context sharing across these agents - if you know of any, please share as none of them natively support the open Agent2Agent (A2A) protocol to speak directly to one another right now. Today I decided to address that in some way, and made up a proof of concept in Notion.

![Agent HQ connects personal agents to shared work in Notion and reusable context in GitHub](/images/personal-agents/scratchpad-map.png)

*Agent HQ concept sketch. Notion tracks shared work, and GitHub holds reusable context and instructions.*

All personal agents have some MCP connection to Notion, and as they work on their own things, they are instructed to provide summaries, briefings, indicate when they are working on something etc, so that the other agents, in any case of overlaps, know what to touch or otherwise.

I am also able to get a simple overview across agents, especially as I forget to get back to many of them when they await my approval. I can’t confirm yet if this is a good way to go, but I guess time will tell pending a proper bridge set up.

Even if I do end up keeping all personal assistants, I’d want to operate them all like we are part of the same team - not different lives.
