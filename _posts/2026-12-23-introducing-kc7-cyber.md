---
layout: post
title: "Introducing KC7 Cyber"
categories: [Labs]
tags: [KC7, KQL, blue team, security investigations]
summary: "I came across KC7 Cyber on LinkedIn whilst looking for somewhere to practise my KQL skills. Having spent some time working through their investigations, I thought I'd share my experience."
---

I think most people who have spent any reasonable amount of time looking for places to learn cyber security will be familiar with the word 'free' being used rather generously.

You create an account, verify your email address, spend some time familiarising yourself with the platform and eventually find something you want to have a go at, only to be greeted by a padlock and a selection of monthly and annual subscription plans.

So when I came across KC7 Cyber on LinkedIn, I was pleasantly surprised to find that it was actually free.

I was looking for somewhere to practise my KQL skills outside of my apprenticeship. At the time, I already had a fair amount of experience using KQL, but as with most things, you tend to forget a lot of what you've learnt if you don't regularly put it into practice.

Having spent a fair amount of time on KC7 since then, I thought I'd share it with those of you who might not have come across it before.

## What is KC7 Cyber?

KC7 is a non-profit organisation working towards making cyber security education more accessible.

The idea is that you take on the role of a security analyst investigating cyber attacks against fictional organisations. There's a whole range of investigations to choose from, each with its own storyline, characters and circumstances surrounding the incident.

You could find yourself investigating a ransomware attack against a hospital one evening and a political scandal the next.

<a href="/assets/images/kc7games.webp" target="_blank" rel="noopener">
<img src="/assets/images/kc7games.webp" alt="KC7 Cyber investigation library showing available games and difficulty levels" loading="lazy" style="display:block;width:800px;max-width:100%;height:auto;margin:28px auto;border:0;border-radius:6px;box-shadow:none;background:transparent;cursor:zoom-in;">
</a>

Getting started is fairly straightforward. Everything runs in your browser, so once you've created an account you can get straight into an investigation of your choice without having to download anything or spend time configuring a virtual machine.

Each investigation is broken down into sections containing a series of questions. You're given some background information on what's happened, along with access to various sources of data to help you establish how it happened.

<a href="/assets/images/kc7workspace.webp" target="_blank" rel="noopener">
<img src="/assets/images/kc7workspace.webp" alt="KC7 investigation workspace showing the questions, KQL editor and query results" loading="lazy" style="display:block;width:800px;max-width:100%;height:auto;margin:28px auto;border:0;border-radius:6px;box-shadow:none;background:transparent;cursor:zoom-in;">
</a>

Depending on the investigation, you could be looking through thousands of records of emails being exchanged, websites being visited, users logging into their accounts and applications being opened on their computers.

These records are commonly referred to as logs.

To make sense of all this information, KC7 makes use of Kusto Query Language (KQL), a language used to search and analyse large amounts of data. If you've ever used Microsoft Sentinel or Microsoft Defender, chances are you've already come across it.

For anyone curious, this is what a KQL query looks like using some fictional data.

<a href="/assets/images/kc7query.webp" target="_blank" rel="noopener">
<img src="/assets/images/kc7query.webp" alt="An example KQL query using fictional process event data and displaying the results in chronological order" loading="lazy" style="display:block;width:700px;max-width:100%;height:auto;margin:28px auto;border:0;border-radius:6px;box-shadow:none;background:transparent;cursor:zoom-in;">
</a>

## My experience with KC7

One of the things I particularly enjoy about KC7 is the amount of irrelevant information you're presented with.

Which probably sounds like a rather strange thing to compliment a learning platform on.

When I first started learning KQL, a lot of my attention went towards learning the different operators, understanding the syntax and getting my queries to work. What I gradually came to appreciate was how much more there was to learn once I actually had the results in front of me.

You could write a perfectly good query that reduces several thousand records down to a handful and still be sat there wondering what you're looking at.

Developing my ability to analyse and interpret logs was something I was particularly interested in, given my interest in the defensive side of cyber security.

I think KC7 does a very good job of allowing you to develop both of these skills alongside one another. There's enough guidance throughout the investigations to give you an idea of what you're looking for, whilst still leaving you to work out how you're going to find it.

I've become considerably more comfortable working with large datasets and learnt a number of different ways of organising and presenting information using KQL. Something as simple as being able to group together thousands of individual events and present them in a way that allows you to understand what happened and when can save you a considerable amount of time.

I've also become a lot less stubborn when investigating something.

It's very easy to convince yourself that you're on the right track and spend an unreasonable amount of time trying to prove yourself right. I've certainly been guilty of that.

Sometimes you're looking at perfectly legitimate activity, sometimes you're looking in the wrong place altogether and occasionally the information you've spent the last half an hour looking for is sitting in another table.

I think there's a lot of value in having somewhere you can make these mistakes and learn from them in your own time.

## Where should you start?

If you're interested in pursuing a career in a Security Operations Centre (SOC), threat hunting or defensive cyber security more generally, I would highly recommend giving KC7 a go.

Equally, if you're still trying to work out what area of cyber security interests you, it's a good opportunity to get a feel for some of the work involved in security investigations.

For those who prefer a little more structure to their learning, KC7 has introduced four Security Analyst career paths, each consisting of a selection of investigations of varying difficulty.

<a href="/assets/images/kc7paths.webp" target="_blank" rel="noopener">
<img src="/assets/images/kc7paths.webp" alt="KC7 Security Analyst career paths and the Security Analyst I curriculum" loading="lazy" style="display:block;width:800px;max-width:100%;height:auto;margin:28px auto;border:0;border-radius:6px;box-shadow:none;background:transparent;cursor:zoom-in;">
</a>

Something else worth bookmarking is their Blue Team Glossary. If you're anything like me when I first started learning about cyber security, you'll probably find yourself spending a considerable amount of time Googling acronyms.

The glossary contains hundreds of cyber security terms, acronyms and KQL operators, with explanations written in plain English.

<a href="/assets/images/kc7glossary.webp" target="_blank" rel="noopener">
<img src="/assets/images/kc7glossary.webp" alt="KC7 Blue Team Glossary explaining Denial of Service and Distributed Denial of Service attacks" loading="lazy" style="display:block;width:475px;max-width:100%;height:auto;margin:28px auto;border:0;border-radius:6px;box-shadow:none;background:transparent;cursor:zoom-in;">
</a>

As for the investigations themselves, my advice would be to have some fun with them. Play around with the data, try different queries and don't feel obliged to stick to what the questions are asking you to investigate.

I would encourage you to try and work through the questions yourself before resorting to a write-up. Although, despite what some people on the internet might have you believe, there's absolutely nothing wrong with reading one.

Just make sure you take the time to understand what you missed and how someone else arrived at their answer. You'll quickly begin to identify gaps in your knowledge that you probably wouldn't have realised were there otherwise.

Considering how much cyber security training can cost, particularly for those of us in the early stages of our careers, I'm very grateful that platforms like KC7 exist.

You can get started with [KC7 Cyber](https://kc7cyber.com/) for free.

If you do end up giving KC7 a go, let me know what you think at [thecyberapprenticeproject@outlook.com](mailto:thecyberapprenticeproject@outlook.com).
