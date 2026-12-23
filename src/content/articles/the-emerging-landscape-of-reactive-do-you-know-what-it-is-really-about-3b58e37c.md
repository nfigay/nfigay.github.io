---
title: "The emerging landscape of reactive: do you know what it is really about?"
sourceUrl: "https://www.linkedin.com/pulse/emerging-landscape-reactive-technologies-why-does-matter-figay/"
source: linkedin
status: imported
language: original
---
## Introduction

### Why the Reactive Topic

Since the “[Reactive Manifesto](http://www.reactivemanifesto.org/)” in 2013, the topic of reactive from being a virtually unacknowledged technique for constructing applications—used by only fringe projects within a select few corporations—became part of the overall platform strategy in numerous big players in the middleware field. Proof of its success: the last years “Reactive” has become an overloaded term, associated to different things by different people.

> The last year "Reactive" has become an overloaded term, associated to different things by different people!

This article aims at depicting the emerging landscape of reactive, clarifying its different aspects, in terms of:

-   Processes: writing code in a reactive programming style, designing a reactive system
-   Technologies: programming platform supporting the reactive programming style, toolkits, observable/reactive notepads, worksheets...
-   Associated technological context: threads, multi-core, distributed systems working in parallel, asynchronous communication based on messages, events or data streams, architectural patterns and anti-patterns, functional programming, micro service architecture, Internet of Things (IoT), etc.
-   Digital transformation

### My motivation

I'm not an expert being for reactive programming or reactive system design. I'm also not a specialist in any of the tools related to reactive. So why am I writing this article?

> I'm not an expert being for reactive programming or reactive system design. I'm also not a specialist in any of the tools related to reactive. So why am I writing this article?

During my personal journey as Information System Architect involved in Digital transformation of the enterprise, it appeared that it is mandatory today to have a minimum knowledge about what reactive is really about, in order using appropriately the emerging technologies in context, for actual value creation, with proper risks and opportunities management. It should also be closely related to other trends of interest concerning digital transformation - Reactive approaches are not necessarily a silver bullet - such as Data Centric approaches, Semantic Technologies, Deep learning, Enterprise Architecture, Product Life Cycle management. It should be done mastering the continuous evolution of Information System, dealing with obsolescence, non interoperability and always growing complexity of resulting systems.

Due to the interdependencies of the Business Actors created by the Internet rise, such a knowledge and emerging good practices are to be shared, in order to create the ground and environment for actual innovation and progress at a global scale.

This article first reflect my journey. From it, different identified elements of the landscape will be progressively described through different chapters of the article. Then an attempt for proposing a global overview and relationships with the other identified trends will also be proposed.

### My personal journey

It started with usage of javascript libraries, vis.js for prototyping advanced visualization of ArchiMate models, first at web browser side then at server side with node.js.

Writing code and reusing legacy libraries, I met callbacks, something that seemed to me a little bit cloudy and obscur. I then decided to clarify it. I found many resources stating the callback hell, and presenting alternatives such as promises or Async/Await. It was all about switching from procedural programming style to the asynchronous one. Understanding these programming styles also implied to understand the node.js threading mechanism and led to consider functional reactive programming, closely related to such asynchronous programming. Going further, I discovered recent toolkits such as vert.x and reactiveX . Here again the reactor pattern and reactive programming are mentioned.

I never encountered the "reactive" term in the past. It seemed to me it appeared recently with emerging node.js and javascript, or toolkits such as vert.x, reactiveX, etc. I discovered that in fact it is not the case. It is not new. Many toolkit exists, and more and more languages are integrating these programming styles. The journey is not easy, as the concepts are closely interrelated and as each solution is presenting them a different way, relying on different meta-models, vocabulary (e.g. verticles for vert.x) and architecture of underlying platforms.

Also, the question arose concerning the reason of such an interest for creating new set of technologies highly based on reactive asynchronous approach if the concept is not new? What is the motivation for those new tools, and what do they bring which was not existing before?

Investing further, it appeared that the needs are closely related to the rise of the cloud technologies and emerging micro services architecture. A new landscape is emerging where reactive technologies have an important place, and are to be understood by the different impacted actors, being programmers, software architects or Information System Architects.

But's that not all. Reactive usage isn't restricted to applicative layers, I discovered that it can be also used on the frontend, as illustrated by the Observable Notebook, creating new developers and users experiences, for producing pages embedding dynamically created insightful visual representation of distributed data accessed through subscription to non blocking data streams, relying also on reactive technologies.

Finally, I've been founding many articles stating that programming or producing content adopting a reactive style is not the same than designing a reactive system, in particular when dealing with micro services on the cloud.

This journey have been feeding this article.

### The planned content

This article will be continuously updated. This first version is a draft version, stating the intent of the article and announcing what will follow in the next versions.

The future envisaged chapters, announced by the posts with the #emerging\_landscape\_of\_reactive\_technologies tag, are:

-   Discovering reactive and asynchronous programming with node.js and javascript

-   Reactive programming with polyglot and non javascript tool kits

-   Comparison of Akka, ReactiveX, vert.x and Kafka
-   Reactive and asynchronous programming with the different enterprise programming platforms
-   Asynchronous programming: how was it addressed before and why it is changing
-   Comparing and positioning asynchronous programming with business workflow systems and work planning

-   Link with graph related technologies, data visualization and Interactive notebooks for data analysis and visualization



-   Reactive within the context of Enterprise Architecture: impact on usage of ArchiMate

> The emerging reactive technologies landscape: version 0.2

Don't hesitate to react, and indicate your interest and what you would like to see addressed prior.

Let's share your experiences on the topic.

Let's like or share the article if you think it brings value ;)
