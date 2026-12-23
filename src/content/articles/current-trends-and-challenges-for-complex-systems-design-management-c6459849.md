---
title: "Current trends and challenges for Complex Systems Design & Management"
sourceUrl: "https://www.linkedin.com/pulse/quite-excited-attending-csdm-paris-dr-nicolas-figay/"
source: linkedin
status: imported
language: original
---
## Introduction

Luckily I attended to the last [**Complex Systems Design & Management (CSD&M 2019) conference**](https://www.2019.csdm.fr/) at Paris this month.

It was not the first time, I already had such opportunity for presenting the results of some research activities related to PLM interoperability and System Engineering performed within the frame of [IMAGINE and SIP](http://www.eads-iw.net/web/nfigay/projects) research projects. Once again, I appreciated the mix of academic researchers, industrial and governmental actors. It is probably due to my past position at the Airbus Research Center (Airbus Group Innovation), at the intersection of academic research and industrial needs, with as a goal an improved innovation process targeting better efficiency driven by value creation. More than ever, Information and Communication Technologies are playing a key role. After the switch from paper based design to Computer Aided activities:

-   in the manufacturing domains such as Aeronautic, Space & Defense, Automotive, Furniture, Building, Railways, Naval Constructions, etc.
-   and covering as well design, production, testing, delivery, support, operation, retirement, reconditioning or recycling

... we are entering a new area where those technologies are not only covering most of those activities in isolation, but are also:

-   Required to support collaboration between those activities and the related disciplines
-   Required to support the global efficiency of the organisations collaborating around the concerned products, being internal to each enterprise or between enterprises organized as networks which should be easy to reconfigure, without breaking digital continuity
-   Embedded within these products which are themselves embedded in more complex and cyber physical systems, interconnected through the emerging Internet of everything.

New opportunities, threads, risks and challenges are emerging in a more Volatile, Uncertain, Complex and Ambiguous (VUCA) world.

Referring to [Christian Hohmann](http://christian.hohmann.free.fr/index.php/prospective/a-propos-de-prospective/587-quest-ce-que-vuca), this acronym born in the military world reflects:

-   Volatility: for the inconsistency of situations which can evolve unpredictably and rapidly. The situation must be read dynamically and the decisions readjusted according to developments and circumstances.
-   Uncertainty: the characteristic of situations that cannot be predicted, hoped for but not guaranteed results, possible surprise effects such as the emergence of an unexpected competitor, a technological breakthrough or a political/normative/regulatory decision, and which suddenly or unexpectedly modifies the environment or the rules
-   Complexity: it relates to the increasing number of interactions, often dynamic, of the components of a system, of a market, of a sector of activity.
-   Ambiguity: it refers to the difficulty of distinguishing without risk of being mistaken from situations, cause and effect relationships or even the meaning of regulatory or normative texts which can be interpreted in different ways.

Within an organisation, it could lead to the chaos and confusion, like for the battles in which the evolutions of the situations are fast to the point of making them difficult to understand. It requires for employees and management some abilities related to agility, communication and adaptation. However, the growing complexity of organisations, products or technologies related to the products or Information and Communication Systems also requires both hyper-specialized people as well as people who can adopt holistic views and deal with the complexity of emerging complex systems of systems to be considered.

Communication between the different involved disciplines and actors with their specific viewpoints becomes challenging, both in terms of

-   Availability of shared simple enough languages/vocabularies allowing them to communicate and collaborate despite their respective expertise (it is the reason why I've been investigating and promoting both ontology and ArchiMate)
-   Availability and adoption of new thinking patterns, combining usage of different legacy paradigms, but taking into consideration their strengths and limitations. E.g. considering Ontology Web Language, knowledge about things can be captured considering individuals, their properties and hierarchical classes used for categorizing them according to their properties (cf. article "[Ontology, Big Data and System Engineering: Platypuses to the rescue](https://www.linkedin.com/pulse/ontology-big-data-system-engineering-platypuses-rescue-figay)"). For being able to describe resources distributed on the web, it relies on RDF (cf. article "[The emerging landscape for distributed knowledge, ontology, semantic web, knowledge base and graph based technologies and standards](https://www.linkedin.com/pulse/emerging-landscape-distributed-knowledge-ontology-semantic-figay/)"). For supporting inferencing by smart agents, it relies on the Descriptive Logic, which is a first order logic. So links are captured as typed referenced, the types being defined by relations with associated domain, the set of individuals from which the typed links start, and range, i.e. the set of individuals the typed links end to. But unlike UML2 or SysML used for system modeling, OWL doesn't support composite modular modeling, making it irrelevant for systems of systems modeling (cf. "[Ontology promises and limitations for System Engineering on top of Big Linked Data](https://www.linkedin.com/pulse/ontology-promises-limitations-system-engineering-top-big-figay))". It is the same the other graph technologies depicted at "[The emerging landscape for distributed knowledge, ontology, semantic web, knowledge base and graph based technologies and standards](https://www.linkedin.com/pulse/emerging-landscape-distributed-knowledge-ontology-semantic-figay/)". For system modeling, both UML2 and SysML support object and component paradigms, both derived from the systemic. With components and component diagram (or IBDs in SysML), it is possible to describe interconnected parts, while object diagrams describe linked class instance, which is quite useful for distinguishing definitions of parts of a system (definition within the context of the system, considered as a whole) from definition of items used for realizing the parts, existing or created independently from the system. Unlike OWL, these languages are not designed for supporting inferencing
-   Ability to interconnect languages used and models produced by different disciplines, e.g. a CAD Mechanical model, a System Functional Model and a System Reliability Model, in particular when these models are digitals and produced by heterogeneous software. This motivated my involvement concerning Manufacturing data standards, for the support of Product & Process data exchange, sharing, linking and long term archiving, as a key PLM interoperability enabler (cf. "[PLM Interoperability: the ASD SSC Radar chart](https://www.linkedin.com/pulse/plm-interoperability-asd-ssc-radar-chart-dr-nicolas-figay) ", "[Advanced usage of ArchiMate for Dynamic Manufacturing Living Lab](https://www.linkedin.com/pulse/advanced-usage-archimate-dynamic-manufacturing-living-figay)", etc.)

During the [PLMx PI Chicago 2018 conference](https://www.linkedin.com/pulse/plm-infrastructure-interoperability-emerging-research-figay/), I had the opportunity to present how my research activities were driven by the need to master the growing complexity being for products, their operational environments and the organisation developing these products and relying on more and more complex technologies, including PLM and MBSE ones.

This conference already pointed out this growing complexity, new emerging approaches for MBSE (Diamond Cycle of Boeing) or the willingness for some enterprises for connecting better PLM and MBSE, with in particular the return on experience of Whirlpool relying on PTC solutions.

More than one year latter, I learnt from the presentations and from the exchanges occurring during the CSD&M 2019 that things moved a lot these last months. It is why I would like to share with you my impression and thinking concerning what the event reflected concerning the **current trends and progress** for Complex Systems Design and Management, and how it impact the landscape of Model Based System Engineering, PLM or Enterprise Architecture.

It is also the opportunity to assess what are the **Emerging challenges for PLM interoperability** supporting Digitalisation and End to End processes.

## CSD&M conference - current trends and progress for MBSE

I didn't have the time following all the presentations or visiting all the solution providers presenting their products. But the presentations and discussions were high quality and very rich. The information of general interest I collected are the following.

### **From the solution providers point of view**

3DX and CAMEO

The acquisition of No Magic by Dassault Systèmes is recent. Before the conference, the current status and roadmap of this integration was quite fuzzy for me. So it was of course my first question to the solutions representatives at the event. What I catch is the following (with potential errors, but what is important is to have a rough idea of what's going on):

1.  With 3D Experience (3DX) 19XFD04 and CAMEO 19 SP3, through a CAMEO DocHub, it is possible to import requirements in the 3DX requirement manager (TRM)
2.  With 3DX 18xFD04, it is possible to import CAMEO files (MDZip). With 3DX 19cFS05, an integration with Team Work Manager is planned.
3.  For 3DX 19xFD05 and 20xFD01, a transformation will be made available for feeding RFLP content in the 3DX data repository. RFLP stands for Requirement Function Logical Physical, and reflects an approach for System Engineering adopted by several industries - e.g. automative, cf. "[Systems Engineering in Today’s Automotive Landscape](https://blogs.3ds.com/3dsmobility/systems-engineering-in-todays-automotive-landscape/)". I extracted the following schema from this article.

This reflects the evolution for most of the Solution providers in the market, which have been completing their offer through acquisition or partnership with System Modeling solution providers such as Dassault Systèmes, PTC, Siemens or ... Aras.

ARAS

During the discussion with the Aras representatives at the conference, I was quite impressed by the evolution of product. I used it as a component during the Standard Interoperability PLM project, in particular because of the free availability of the product combined with the restricted budget of the project. I had to face some issues with the product: no support of effectivity, a given version of Firefox dependency for the client and the availability only for Windows. Things changed and will change a lot:

1.  Aras includes now effectivity in the meta-model plus a configurator by default
2.  The dependency related to some versions of navigator doesn't exist anymore. All the main navigators are supported. However, due to the fact that IE will not be supported by Microsoft anymore, it should be the same for the support of IE by Aras. It could be longer than announced, but it is will be inevitable.
3.  Evolution to micro service is on going. It means that usage of Aras will not be restricted to windows anymore in the future.

But the progress of Aras is not limited to addressing the previously identified issues:

1.  Aras supports import of SysML models as managed representations of the product, a similar way than for CAD mechanical models, but also today many other models produced by many engineering disciplines. In addition, it is possible to extract and to synchronized the information within a SysML model inside the meta model of Aras, allowing to support an RFLP approach.
2.  Aras proposes an integration with [Hoops, from Tech Soft 3D](https://www.techsoft3d.com/products/hoops/publish/). It allows visualization of many models, being solutions specific or open standards (e.g. AP242). They can all be aggregated/manipulated with PDF 3D. When important several geometry representations, an AP242 product structure can be built and exported using AP242 format, extracting composition and positioning information from the models.
3.  Configuration management of both products and digital mockups are supported (and distinguished).
4.  The breakdowns for all the phases of the lifecycle are supported (as defined, as built, as deployed and as maintained), with links to production and integrated logistic support.

So definitively Aras is to be followed, as I think it will impact the digital business ecosystem related to PLM integrated with MBSE.

MEGA HOPEX

1.  MEGA HOPEX support for the ArchiMate® standard is [now](https://www.mega.com/fr/produit/hopex-pour-le-standard-archimater) available. I interviewed MEGA representatives. What is original is the systematic coupling of each ArchiMate model element of a given type with a corresponding UAF model element with the corresponding UAF modeling type (let's note that for the last version of the NATO Architecture Framework ([NAF 4)](https://www.nato.int/cps/en/natohq/topics_157575.htm?), ArchiMate and UAF are the two potential meta models). So properties can be created which will be attached to the UAF construct. It is quite better than creating a tagged value which will be poorly typed. ArchiMate import/export based on the open exchange format are supported. Two potential issues for MBSE are the following. 1) It will require training people both for UAF and for ArchiMate - so complementary training efforts 2) ArchiMate has some limitations, in particular for distributed development of composite models (or modules), as explained at [When ArchiMate meets complex systems of systems : solving ArchiMate limitations ... without changing ArchiMate](https://www.linkedin.com/pulse/solving-archimate-limitations-without-changing-dr-nicolas-figay). In addition, if considering the identified expressed needs by System Engineers using MBSE and SysML for more complex queries relying on second order logic, usage of ArchiMate for MBSE is not necessarily going in the right direction, in particular if identified limitations are not addressed.
2.  With the Web orientation, the next evolutions of MEGA HOPEX will not concern the desktop versions anymore. So customization or extensions on the desktop versions should be avoided, as high risks for obsolescence.
3.  Solutions supporting only modeling based on UML and SysML will not be sufficient for covering the needs of enterprises in terms of CSD&M, and new advanced services and features creating high added value will have to be proposed by solution providers for developing their business

### [Geeglee](http://www.geeglee.net/what-is-geeglee)

_“Geeglee® is the first software which enables you to find the right architecture and reach your objectives. It supports Engineering Design Teams, at the early stages when architecting products or services, and then all along the design life cycle. Geeglee®'s purpose is to support engineers in their decisions by highlighting risks and attainable performance for every architecture or configuration. It is an expert based software in which the Design Team lists their ideas for solving the problem (an idea can be either functional or technical). Geeglee® then uses System Engineering know-how to perform automatic architecture analysis, from the local assessment, discipline-by-discipline, of technical ideas. ”_

From discussion with providers attending the event, it occurs that the tool could be accurate for support of on-going new methods for value driven engineering. It allows to reduce at the earlier stage the number of alternative solutions according a set of constraints, and eventually the renegotiation of the requirements with the client when willing to address cost constraints for complex systems. It is the first time I saw such a tool in MBSE related event, and it seems to be aligned with current concerns for mastering the growing complexity of systems of systems

### From the enterprises point of view

Large industry: with in particular the presentations of targeted transformation by Airbus (Alain Tropis) and Renault (Alexandre Corjon) which are quite impressive and challenging. Also a very interesting talk of Michael Webber, Chief Science and Technology Officer at Engie (more Ted talk style) which positioned energy within the global economy and derived research activities from related prospective. I was not able attending to the presentation of Florian Guillermet about the System Engineering applied to the aviation ecosystem but the presentation support is quite good (cf. access to the presentations)

### From Research point of view

The first law of system science and engineering

 “The first law of systems science and engineering” was presented by Olivier de Weck, Professor at MIT, who pointed out the functional requirements explosion, impacting the price of a product and causing delays. He presented a way to quantify complexity through 3 dimensions: functional, structural and organizational. At this time the presentation is not available online on the CSDD&M web site, but several presentations have been made since 2016 which are available on the web (cf. [http://www.ssse.ch/sites/default/files/evt\_files/SWISSED-2018-de-Weck.pdf](http://www.ssse.ch/sites/default/files/evt_files/SWISSED-2018-de-Weck.pdf) )

Progress on model based safety assessment

Professor Antoine Rauzy presented progress on model based safety assessment with AltaRica 3.0, with as today’s challenges

1.  Being able to deal with mechatronics and cyber-physical systems (control mechanisms, reconfiguration)
2.  Managing versions and configurations of models through the life cycle of the systems?
3.  Better integrating probabilistic risk/safety assessment models designed by other engineering disciplines, especially those designed by systems architects.

He then presented some starting statement (thesis)

1.  Models should not be confused with their graphical representation
2.  Probabilistic safety assessment model results always of a tradeoff between the accuracy of the description of the system under study and the computational cost of calculations of risk/safety indicators
3.  behaviors + structures = models

These thesis where used for the development of AltaRica 3.0, combining GTS- Guarded Transition Systems (for behaviors) and S2ML- System Structure Modeling Language (for structure). If presentation not yet available on the CSD&M web site, a previous presentation on the topic which is very close can be found at [http://esrel2017.org/wp-content/uploads/2017/06/5-ESREL2017-keynot-Rauzy-Antoine.pdf](http://esrel2017.org/wp-content/uploads/2017/06/5-ESREL2017-keynot-Rauzy-Antoine.pdf)

“Managing Margins under uncertainties” by Sanjiv Sharma, Airbus – reflected the current status of methods developed by Airbus when dealing with margins and uncertainties, allowing at an earlier design phase to support the trade-off between different architectures (paper available in the CSD&M book)

## **Emerging challenges for PLM interoperability**

### Challenges related to ArchiMate

The way ArchiMate modeling is integrated with MBSE requires some improvement. I proposed a way (modeling over UML2/SysML) in order to address it, MEGA proposes an alternative way, with creation of NAF counterpart to ArchiMate model elements. No support of composite modeling remains an issue for interoperability between Archimate and MBSE ecosystems.

### Challenges related to ontology

No formal semantic relying on a descriptive logic for System models. How to combine flat semantic graphs and nested system models? An important question for combining knowledge bases and repositories of managed models.

### Challenges related to advanced visualization and semantic cartographies

I felt a little bit uncomfortable with some statements during the presentation on model based safety assessment with AltaRica 3.0. In particular, it was stated that SysML is just about diagrams and doesn't come with a formal language (defined in computer science domain). So it should be considered as a notation, and not as a language.

However, writing a lot on semantic cartography and visual modeling, I think it could be a little bit misleading by drivingto the confusion between drawing and visual modeling. Even without a formal textual language, the set of SysML related specifications (not only the visual language but also the metamodel and the serialization in XMI), combined with the MOF and OCL, make the SysML standard quite more powerfull than simple drawing.

Also, if considering the history of standards for workflow systems and associated languages, a clear distinction was made between pure notation, with Business Process Modeling Notation (BPMN) and serialisation (XML Process Definition eXchange Language). Coming with a serialisation in the last version, BPMN is not anymore restricted to a notation. Also, for global consistency, a formal semantic with associated conceptual model is required, which will ensure the consistency between the different representations, some being computer interpretable and some not (visual ones). This is not new, and it was the reason why STEP standard (ISO 10203) for exchange, sharing and long term retention of models was based first in a textual language with associated grammar (so a computable language). However, it doesn't prevent to complete it with Express-G, a langage for drawing STEP schema using a visual language, which provides a lot of value when having to deal with complexity (by providing cognitive means which are more appropriate than textual descriptions). Considering visual modeling could be an interesting way to inter-relate and structure the knowledge by aggregating heterogeneous models using heterogeneous languages, and ensuring some consistency. It should not be forgotten by focussing only on the processing needs by using computers, as I think it is the way to address some of the current challenges that CSD&M at scale have to face and that I've been exploring through research activities, with several papers as outcomes, and sharing on LinkedIn the last years.

To summarize, mastering complexity is not only about to simplify model for supporting computation, it is also about providing cognitive ways for people to understand it and having simpler representations allowing to communicate about it.

> Mastering complexity is not only about simplifying models for supporting computation, it is also about providing cognitive ways for people to understand it and having simpler representations for communicating about it.

I'm interested by you feedback on this subject.

## Conclusion

I really enjoyed the CSD&M 2019 conference, due to the quality and richness of attendees or speakers.

I was impressed by the evolution of some software products in terms of alignment between system engineering and traditional PLM.

I was quite interested by new families of tools and methods responding to emerging needs related to CSD&M, such as value driven design or ways for reducing the number of alternative potential solutions during the preliminary design phase.

Two important issues emerged for CSD&M:

-   Explosion of the number of requirements to deal with, as well as growing complexity of considered systems of systems, are a challenge for organisation willing to deploy MBSE at scale within the organisations. It can 't be solved by being more performant concerning the number of requirements to produce, to analyzed and to address, but on the ability to reduce their number appropriately and to propose high level simplified representations of the considered systems which will allow to address their complexity (systems themselves are not simplified, they are what they are).
-   Heterogeneity in terms of MBSE skills combined with other disciplines and domain of knowledge, is high. For training and involvement/support of top management which are key, it creates organizational challenges both for enterprises and academic world.

Many scientific gaps also exist for providing the solutions responding to the current industry needs. In particular, it seems that new generation of modeling languages are required, but also ways for ensuring some consistency between the different and heterogeneous models using these languages for representing the products and associated environments for their development and their usage. My intuition on these two points, reflected by the proposal of extended hyper models for interoperability (cf.[Extended Hypermodel for Interoperability within the Virtual Enterprise](http://doi.ieeecomputersociety.org/10.1109/SITIS.2009.68)) , or by the proposal to combine and federate several frameworks and technologies, considering how they enable interoperability but also the brakes to unleash in order avoiding creation of non interoperability (cf.[Thesis: Interoperability of Technical Enterprise applications](http://www.theses.fr/2009LYO10242) ) was confirmed at the CSD&M event.

Presentations and discussions with solution providers gave me new ideas on problematics or technologies I will explore and share with you in my future articles.

Let's follow.

And don't hesitate to like and share the article if you think it brings value ;)

## References

http://www.ssse.ch/sites/default/files/evt\_files/SWISSED-2018-de-Weck.pdf

https://www.2019.csdm.fr/wp-content/uploads/2019/05/Florian-Guillermet-CSDM-2019.pdf





##



##
