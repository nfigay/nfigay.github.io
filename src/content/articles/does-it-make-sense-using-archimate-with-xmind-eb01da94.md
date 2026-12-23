---
title: "Does it make sense using ArchiMate with XMind?"
sourceUrl: "https://www.linkedin.com/pulse/does-make-sense-using-archimate-xmind-dr-nicolas-figay/"
source: linkedin
status: imported
language: original
---
## Introduction

ArchiMate is a language specified by the Open Group for Enterprise Modeling.

1.  As visual modeling language with symbols for nodes (model element kinds) and arcs (model relationship kinds), it is possible producing ArchiMate views with a drawing tool, such as Microsoft Visio (stencils are provided by the Open Group).
2.  ArchiMate can also be used as a DSL, on top of the Meta Object Facilities defined by the Object Management Group, and also on the specific but restricted implementation provided by the Eclipse Community, the Eclipse Modeling Framework. A concrete illustration is Archi.
3.  ArchiMate can also be used as a DSL on top of a UML modeling tool, by the mean of a UML profile extending UML. It is the case with Enterprise Architect, Modelio, etc.

The first approach consists in drawing. I don't like usage of drawing tools, as drawing isn't modeling and prevents taking advantage of automated checking, simulation or code/documentation generation.

The second approach requires a lot of efforts for development.

The third requires less efforts, as UML modeling capabilities can be reused. However, modular distributed modeling and composite modeling is often not possible when relying on UML profile. It is why I proposed modeling over UML2/SysML, in order dealing with limits of ArchiMate without changing ArchiMate.

However, one potential issue when modeling is that it is not always accurate when willing to capture information during interviews of users or stakeholders, as they don't know necessarily the modeling language, and because selection of the appropriate modeling constructs may slow down the process of capturing inputs. As a consequence, it can be a barrier depending on who is interviewed.

Drawing is also quite slow, when using tools like Powerpoint or Visio.

> It is the reason why I started exploring mindmaping tools

Mindmaping tools were designed for quick notes or and brainstorming, taking into consideration cognitive needs for creativeness and ergonomy of the user interface in order to be very fast (automatic layouting, easy restructuration, etc.)

There is two Mindmaping tools I particularly appreciate: Freemind and Xmind. Freemind for its simplicity, which makes it quite efficient. Xmind for the creativeness of proposed automatic layouts, which are very innovative. For experimentation, my choice was Xmind because it is possible not to be restricted to one hierarchy, taking advantage of floating nodes, or richer way for capturing relationships. It is described in the first section.

Mindmaping is also one of the graph related technologies explored in the article [The emerging landscape for distributed knowledge, ontology, semantic web, knowledge base and graph based technologies and standards](https://www.linkedin.com/pulse/emerging-landscape-distributed-knowledge-ontology-semantic-figay/). The second section will explore interesting features which are graph related in a mindmaping tool.

As it is a long time ago since I explored mind mapping solutions, I also made a quick survey, and discovered that many new innovative solutions can also be considered. I will put in the last section some of the most interesting one I identified.

## Preparing XMind for ArchiMate

With XMind, it is possible to use markers, which are icons that can be used to decorate nodes/subjects of a mindmap (also possible with Freemind and most of the mindmaping tools). Some default icons are proposed by XMind. But you can also use you own icons, with dedicated groups of markers. For this, I used ArchiMate icons (png format) already used for the demonstrator based on vis.js. I created several groups of icons for ArchiMate, one per layer plus one for the different layouts and one for the relationships.

As a result, I then have when opening XMind all the ArchiMate icons available.

We can now apply these markers to annotate nodes (called subjects in XMind) of a mindmap produced form the interview of stakeholders by architects.

A first illustration, the description of the ArchiMate language with a mindmap and using the "table" structure proposed by XMind.

## A First Experimentation - Decomposition of processus

I started by wondering how to capture a decomposition, composition relationship being an ArchiMate relationship which can be applied to about any kind of model element. For the experimentation, I choose ArchiMate Process decomposition.

A fist way to make it is to create XMind subject with sub-subjects. All the subjects are marked with the correspond Business Process icon. For the links relying them, it is not possible attaching any label or extra information. Only parameterizing the layout with selection of accurate structure should allow changes on how the links are displayed (color, style, etc.) Here the type of the decomposition is indicated by creating and XMind limit, with rectangular shape, and a "decomposition" label indicating that the semantic attached to the decomposition is "Composition" (but it can be as well Aggregation or other ArchiMate relationships implying a hierarchy).

A second way is to create XMind relations between the nodes/subjects. With XMind relations, it is possible adding a label, and to access to more parameters for the relationship: form: shape for start and end of the relationship, style of the line, etc. All the proposed shapes don't support to reproduce exactly the visual representations of the different ArchiMate (visual) language. Also, unlike nodes/subjects, it is not possible to mark them with icons, or to add notes, hyperlinks, tags. In order to type the relationship, the label "Composition" was selected, plus the diamond start for the edge which corresponds to the composition (the one for aggregation is not available). Shaping and labelling can take a lot of time.

It is the reason why a third way was explored, usage of XMind subjects for creation of relationships. Here we can use markers for indicating the kind of ArchiMate relationship which is used, but also to add notes, hyperlinks, tags ... to a relationship. If quick marking subjects representing a relationship with the accurate symbol, more nodes are required and it is not as ergonomic than producing a hierarchy as done is the first way.

## Graph related features of Mindmap (To be done)



## Mindmap solutions emerging landscape

### RealTimeBoard ([Miro](https://miro.com/))

The solution goal: " Create, collaborate, and centralize communication for cross-functional team work.". The mind maps are quite simple, so very few innovative features here. But what is of interest if the link with the other collaborative components, such as Kanban, Story Map, Customer Journey, etc. It is what makes the interest of the tool

### [Mindmaster](https://www.edrawsoft.com/ad/mindmaster/?gclid=CjwKCAiAjrXxBRAPEiwAiM3DQlsVxlhVAvvsYGoSNSn_7TjiDksNfbRG2tKdWFazpypBIaUZ9Lwe7hoChHgQAvD_BwE)

Mindmaster is provided by eDraw, which is a solution provider for diagramming. I had access to an evaluation license, with limited access to what can be created.The different styles look promising. But not possible testing the features I like in a tools such as Xmind or Freemind.

### [Xmind Zen](https://www.xmind.net/fr/zen/)

A new Xmind with a new UI, and different set of features. The UI is more ergonomic, and quite beautiful. I hope it doesn't reflect a new business model, with less accessibility to the product feature when using the tool freely. It is the case for creation of new icons to use on the mind map, which I've been studying for ArchiMate in the previous section. So not possible anymore with Xmind Zen without having a paying license.

[Simple Mind](https://simplemind.eu/)

I was able to test the Pro Trial version. A quit good ergonomic for the tool, a presentation mode with diaporama.

### So what to conclude

In few years, the market of mind map solutions evolved a lot, with more and more solutions:

-   some with advanced visual features
-   some quite simpler, but dedicated to collaboration
-   mind maps are also provided with modeling or drawing solutions

The combination with knowledge maps could be great, as illustrated by the usage of a visual tagging related to a language such as ArchiMate, or with an ontology. Also, some other technical solutions could be associated, as illustrated by KM2, for indexation, research, knowledge cartographies with impressive graph representation features.

An important issue: lack of standardized open exchange format between the mind map solutions. If many tools provided Freemind import in the past, they are now providing import of other de facto standard such as XMind. But export in the other format is usually not provide. So digital continuity could be quite difficult to establish with mind map solution components.

## Conclusion: what we can learn from the experimentation

First we can see that at least 3 ways exist for describing a relationship with XMind, depending on the XMind used construct (subject, relationship, subject+2 relationships). The choice will result from a trade off between simplicity and expressivity.

Second, when considering ArchiMate serialization, being with Archi or with the Open Exchange Format, it occurs that a relationship is a type model element with identifier and properties. So the best alignment will be with the third way in the previous section. But it makes it more difficult taking advantages of XMind feature and reduced the speed of capturing inputs during interviews.

Third, we are facing similar choices when [deriving an ontology in OWL from ArchiMate](https://www.linkedin.com/pulse/from-archimate-language-web-ontology-dr-nicolas-figay/), or when having to make [a choice concerning the kind of graph based technologies](https://www.linkedin.com/pulse/emerging-landscape-distributed-knowledge-ontology-semantic-figay/) to use for linked ArchiMate models in the Web.

Finally, it illustrates that we should take care of the alignment between the conceptual model (or meta model) of the language constructs, the visual representation, the object model and the serialization model in order having fully consistent solutions. It also impact interoperability when made choices are not capturing implicitly the semantic of nodes and links (entities and relationships). It should not be forget that ArchiMate has some limitations related to composite modeling and modularization of models. It can also be illustrated visually, using nesting boxes. Can we also produce visual representations representing containments in XMind?

What else could be produced with XMind when producing Architectural representations in ArchiMate? This will be illustrated in next versions of the article.

Don't hesitate to share your own experiences and opinion on this exercise.

And if you think the article brings value, don't hesitate liking and sharing ;)
