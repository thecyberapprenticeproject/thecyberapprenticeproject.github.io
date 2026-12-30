---
layout: post
title: "The CIA triad and why it's worth understanding"
categories: ["Field Notes"]
tags: [CIA triad, cyber security, information security, fundamentals]
summary: "Confidentiality, integrity and availability are amongst the first things you learn in cyber security. Where do they actually come into use and why should you familiarise yourself with them?"
---

When I first started learning about cyber security, I was far more interested in getting some practical experience than I was in learning the theory behind it.

I imagine a lot of people starting out would much rather spend an afternoon learning how to use Wireshark or investigating a phishing email than reading about information security principles.

Having spent some time in the industry now, I've developed a much greater appreciation for some of the things you learn early on, particularly the CIA triad and how much of what we do in cyber security relates back to it.

For those unfamiliar with the CIA triad, CIA stands for Confidentiality, Integrity and Availability.

<a href="/assets/images/ciatriad.png" target="_blank" rel="noopener">
<img src="/assets/images/ciatriad.png" alt="Pixel art illustration of the CIA triad showing confidentiality, integrity and availability surrounding a medical record" loading="lazy" style="display:block;width:450px;max-width:100%;height:auto;margin:28px auto;border:0;box-shadow:none;background:transparent;cursor:zoom-in;">
</a>

Let's take something we're all familiar with. Our medical records.

There is a considerable amount of information held about us by our healthcare providers, including our medical history, medication, allergies and the results of any examinations we've had.

Who should have access to that information?

I would expect my GP to have access to my medical records. I'm less convinced that somebody working in the finance department of the same organisation would need to know what I went to see my GP about last Tuesday.

This is where **confidentiality** comes in. Depending on your role and responsibilities within an organisation, you will have access to certain information that others won't necessarily have access to.

Now consider the information itself.

Somebody accidentally entering the wrong dosage of a medication into a patient's record could have some very serious consequences. Equally, an incorrect blood test result could influence the treatment a patient receives.

Both are examples of why maintaining the **integrity** of information is so important. We need to be able to trust that the information we're using is accurate, complete and hasn't been altered inappropriately.

Then there's the question of **availability**. What happens when a doctor needs access to a patient's medical records but the system holding that information is unavailable?

Anyone who has ever experienced an IT outage at work will know how difficult it can be to get anything done. In a healthcare setting, the consequences of that outage could extend well beyond a few hours of lost productivity.

You might have also noticed that we haven't actually mentioned a cyber attack yet. Human error, hardware failure and even a poorly implemented software update can all have implications for the security of information.

## Which of the three is more important?

I think this is where the CIA triad becomes a little more interesting.

Consider the information published on a university's website about its undergraduate courses. There isn't much concern around the confidentiality of this particular information. The university would probably be delighted if thousands of prospective students were reading through it.

They might be a little less delighted to discover that somebody had changed the entry requirements for a number of their courses or advertised their tuition fees at a fraction of the actual cost.

The availability of that website might also be of particular importance around results day and the clearing period.

Within the same university, you have departments responsible for handling student finance, examination results, academic research and personal information belonging to thousands of students and members of staff.

You can begin to appreciate why an organisation would want to understand what information it holds, where it's held, who has access to it and what the implications would be if something were to happen to it.

Even within a single organisation, the priorities can vary considerably.

## Where does the CIA triad come into cyber security?

Something I would encourage anyone interested in a career in cyber security to do is have a look through a few job descriptions across different areas of the industry.

You will come across responsibilities such as reviewing user access, investigating security alerts, managing vulnerabilities, conducting risk assessments and developing business continuity plans.

Have a think about why an organisation would employ somebody to carry out each of those activities.

Take user access reviews for example.

Over the course of several years, an employee might have worked in three different departments, covered somebody's maternity leave and been involved in a number of projects. On each occasion, they may have been given access to different systems, shared folders and documents to carry out their responsibilities.

How much of that access do they still need?

Without regularly reviewing those permissions, it's possible for somebody to accumulate access to a considerable amount of information they no longer have any reason to see. Depending on the permissions they've inherited along the way, they might also be able to amend or delete that information.

The gradual accumulation of permissions beyond what somebody needs to carry out their current role is commonly referred to as **privilege creep**.

We've already covered two of the three principles here.

Likewise, an organisation might spend thousands of pounds backing up its data. At some point, somebody needs to establish whether those backups actually work, how long it would take to restore the data and whether the organisation could continue to operate in the meantime.

I think it's particularly useful to understand the reasoning behind some of these activities when you're still trying to familiarise yourself with the different roles available in cyber security.

## What about a cyber attack?

Ransomware is a good example of how all three principles can be affected during a single incident.

<a href="/assets/images/ciatriadexample.png" target="_blank" rel="noopener">
<img src="/assets/images/ciatriadexample.png" alt="Pixel art illustration showing how a ransomware investigation considers confidentiality, integrity and availability" loading="lazy" style="display:block;width:500px;max-width:100%;height:auto;margin:28px auto;border:0;box-shadow:none;background:transparent;cursor:zoom-in;">
</a>

One of the more obvious consequences of a ransomware attack is the loss of availability. Files have been encrypted and depending on the extent of the attack, an organisation could find itself unable to deliver some of its services.

The unauthorised encryption of those files can also affect their integrity, as the information has been modified without permission.

It's also common for ransomware groups to steal information before encrypting it, threatening to publish the stolen data should the organisation refuse to pay a ransom. You may have come across the term double extortion when reading about some of these attacks.

We now have a confidentiality issue to deal with too.

Something worth considering is how much confidence you would have in the systems and information left behind by somebody who has had unauthorised access to your network.

How long had they been there? What changes had they made? Could any of the information have been altered or deleted?

An organisation would need to establish what had happened during that period and have some assurance around the integrity of its systems and data before returning to normal operations.

Even if the organisation managed to restore everything from its backups the following morning, there is still the issue of somebody potentially having a copy of thousands of confidential documents in their possession.

## A little advice for anyone preparing for an interview

If you're currently applying for cyber security apprenticeships, graduate schemes or junior positions, I would spend some time getting familiar with the CIA triad and looking at how it applies to different scenarios.

It's also something I would recommend referring to in an interview where appropriate.

You might be asked about a recent cyber attack you've been following in the news, what impact it had on the organisation or why cyber security is important to a particular business.

There is plenty of opportunity within those questions to demonstrate your understanding of the CIA triad without necessarily being asked to explain what it is.

For example, if you're discussing a ransomware attack involving a retailer, you could talk about the loss of availability of its online shopping platform, the implications of customer information being stolen and the potential financial and reputational damage associated with both.

You don't need to find a way of mentioning all three in every answer either. If there is no evidence to suggest that information was stolen or altered, there's nothing wrong with acknowledging that.

For example, just because an organisation has taken its systems offline following a cyber attack doesn't necessarily mean the attackers were responsible for the outage. The organisation may have made that decision itself to contain the incident.

I think it's easy to overlook some of the more straightforward theory when preparing for a cyber security interview, particularly when you're concerned about how technical the questions might be.

Being able to take something you've learnt and apply it to a situation you haven't necessarily encountered before is a good way of demonstrating how well you understand it.

The next time you come across a cyber attack in the news, have a read beyond the headline and see which of the three principles have been affected. It's a useful little exercise and one that doesn't require a subscription, a home lab or an afternoon of your time.

CAP
