---
title: "Engineering Interoperability Across Viewpoints: From Specialized Knowledge to Collective Responsibility"
sourceUrl: "https://www.linkedin.com/pulse/engineering-interoperability-across-viewpoints-from-knowledge-figay-leose"
source: linkedin
status: imported
language: original
---
In a space engineering project, a thermal engineer and a software engineer may each produce a result that fully satisfies their respective requirements, without their contributions necessarily being compatible. The thermal engineer has established that the equipment can operate under the expected environmental conditions. The software engineer has implemented the required functions of the onboard computer.

But do the heat dissipation assumptions used by the thermal engineer actually correspond to the operating modes defined by the software engineer? Are the temperature conditions considered during the qualification of the software and its hardware environment consistent with those used to design the system? And what happens when one of these engineers changes an assumption without the other being aware of its consequences?

These questions are familiar to systems engineering. However, they illustrate a broader interoperability challenge.

How can specialized viewpoints, each legitimate within its own context, be articulated to build a coherent system?

The challenge is not merely technical. It also concerns the representation of knowledge, engineering methodologies, organizational responsibilities, and the ability of participants to understand concerns that extend beyond their immediate area of expertise.

### 1\. Space Engineering: A Convergence of Multiple Disciplines

A space system is not the product of a single engineering discipline. Consider an Earth observation satellite mission. Its development and operation involve, among others:

-   Systems engineering and spacecraft architecture.
-   Mechanical engineering, structures, and materials.
-   Electrical and electronic engineering.
-   Thermal engineering.
-   Optics and instrumentation.
-   Embedded software.
-   Telecommunications and data processing.
-   Ground segment engineering and mission operations.
-   Product assurance and dependability.

These disciplines are complemented by project management, manufacturing, integration, verification, and qualification activities. Each has its own concepts, models, methodologies, tools, and standards. Many of these disciplines also belong to other industrial sectors. Software engineering, telecommunications, electronics, and cybersecurity are obviously not specific to space. However, their application within a space system introduces particular constraints. An electronic architecture designed for a terrestrial environment cannot simply be transferred to a spacecraft without considering launch conditions, the thermal environment, radiation exposure, available power resources, and the limited opportunities for physical intervention after launch. The application domain therefore changes how expected system properties must be specified, implemented, and verified.

This introduces a first interoperability challenge: establishing common concepts across disciplines is not sufficient. Their contextualization must also be understood. The space sector provides a particularly relevant example because it brings together contributions from multiple industrial and technical domains while imposing mission-specific, environmental, operational, and qualification constraints. Space engineering does not replace these contributing disciplines. It creates a context within which their respective contributions must be integrated.

Figure 1 illustrates this convergence of disciplines around an Earth observation mission. The engineering challenge lies not only in developing each contribution, but also in managing the interfaces, shared assumptions, and constraints that connect them.

### 2\. Requirements: A Complexity That Hierarchical Classifications Cannot Fully Capture

Requirements engineering provides numerous methodological and normative frameworks. ISO/IEC/IEEE 29148 provides a general framework for requirements engineering throughout the systems and software lifecycle. The Business Analysis Body of Knowledge (BABOK) distinguishes business requirements, stakeholder requirements, solution requirements, and transition requirements. The International Requirements Engineering Board (IREB) distinguishes functional requirements, quality requirements, and constraints, as well as system, project, and process requirements.

These classifications are valuable, but they do not necessarily address the same questions. At what engineering level is a requirement expressed? What is its nature? To which object does it apply? What property is it intended to ensure? Under which conditions must it be satisfied?

Space engineering introduces an additional dimension. The European Cooperation for Space Standardization (ECSS) organizes a body of standards covering space project management, engineering, product assurance, and space sustainability. ECSS-E-ST-10-06, dedicated to technical requirements specifications, distinguishes categories of requirements relating to functions, missions, interfaces, environmental conditions, operations, physical characteristics, design, verification, and other concerns.

This domain-specific classification provides a valuable complement to generic requirements engineering frameworks. Consider, as an illustrative example, a requirement concerning the operation of an onboard computer under specified thermal conditions. It can be characterized simultaneously across several dimensions:

The objective is not necessarily to select a single category in which to place the requirement. Different classifications allow it to be examined from different perspectives. The same requirement may concern the systems engineer, the equipment designer, the thermal engineer, the software developer, and the qualification engineer, although for different reasons.

Requirements classification can therefore become a means of connecting viewpoints, rather than merely organizing information within a repository.

This requires preserving the identity of a requirement while allowing it to participate in multiple classifications and relationships. A multidimensional classification can connect generic engineering concepts, domain-specific terminology, expected properties, architectural elements, and application contexts without duplicating the requirements themselves. Such an approach becomes particularly valuable when engineering knowledge must be shared across disciplines, organizations, and tools.

### 3\. The “Ilities”: Properties That Often Extend Beyond Individual Disciplines

Another important dimension concerns what systems engineering commonly refers to as ilities: reliability, availability, maintainability, interoperability, adaptability, survivability, evolvability, portability, verifiability... These properties characterize different aspects of a system's quality, its behavior under specified conditions, and its ability to be operated, maintained, or evolved throughout its lifecycle.

Systems engineering research on lifecycle properties, including work conducted at MIT, highlights the importance of studying these properties and their relationships rather than treating them as a simple list of independent quality attributes. Quality models such as ISO/IEC 25010 for software products and ICT systems, and ISO/IEC 25012 for data, also provide valuable structured vocabularies.

However, particular attention must be paid to the object to which a property applies. Consider maintainability. Within a space system, maintainability does not necessarily have the same implications for:

-   An onboard equipment item that becomes physically inaccessible after launch.
-   Software that can, under certain conditions, be reconfigured or updated.
-   A ground station.
-   A data processing system.
-   The engineering models and knowledge required to support system evolution.

The same term refers to different concerns, leading to different implementation mechanisms and verification methods.

Interoperability presents a similar difficulty. Interoperability between a spacecraft and its ground segment may concern communication protocols, interfaces, telemetry formats, and command conventions. Interoperability between design and qualification activities also concerns the identities of engineering objects, the meaning of requirements, configuration consistency, and the traceability of results.

The quality of the engineering tools must also be distinguished from the quality of the information they manipulate. A software application may be maintainable, while the engineering data it manages is difficult to transfer to another environment. A standardized exchange format may improve data portability without ensuring that all relevant relationships and meanings are preserved. A publication mechanism may make engineering information more accessible without guaranteeing its accuracy or consistency.

These properties apply to different objects and must therefore be specified and assessed accordingly. Associating a requirement with a generic ility is not sufficient. It is also necessary to understand how that property manifests itself within a particular domain, what it applies to, and which contributions are required to achieve it. This is where the relationships between viewpoints become particularly important.

### 4\. Global Properties Do Not Automatically Result from Satisfactory Local Properties

Returning to the satellite example, consider the availability of an Earth observation service. This availability may depend on the operation of the payload, electrical power generation and distribution, thermal control, onboard software, communications with the ground segment, mission planning, and data processing capabilities. Each engineering team may have its own requirements and verification criteria.

However, the availability of the service cannot be established merely by combining the individual verification results of each equipment item. Their interactions must also be examined, together with the conditions under which their contributions are composed.

-   An observation function may be available onboard while data transmission opportunities remain insufficient to meet the operational needs of the mission.
-   Software may correctly perform its processing functions while using computational resources whose electrical or thermal consequences have not been adequately considered.
-   An operational procedure may be technically feasible while conflicting with other mission planning constraints.

The individual conformity of contributions does not necessarily demonstrate the satisfaction of a system-level property.

This distinction is fundamental to interoperability. A global property must be analyzed to identify the contributions necessary to achieve it, the assumptions underlying those contributions, and the requirements that must be allocated across the participating elements and organizations. For example, achieving compatible thermal and software behavior may require explicit agreements concerning:

-   Equipment operating modes and associated power consumption.
-   Heat dissipation under different operational conditions.
-   Permissible temperature ranges.
-   Duty cycles and transitions between operating modes.
-   Conditions under which performance restrictions or protective actions become necessary.

Each discipline provides part of the information needed by the others. The resulting agreements may be expressed through interface specifications or contracts combining assumptions, guarantees, limits, and verification criteria.Local verification remains necessary, but integration verification must establish whether these contributions are compatible when combined.

Figure 2 illustrates this distinction through the interactions between embedded software, electronics, power resources, and thermal engineering. A common integration contract makes their assumptions, constraints, and expected properties explicit, providing a basis for verifying their compatibility at system level.

This reasoning is not limited to the space product itself. It also applies to the industrial system that develops it, to the engineering tools, and to the body of knowledge supporting engineering decisions. Independently developed models may be individually correct while relying on incompatible assumptions. Tools may conform to exchange standards without preserving the information required for their effective use across an entire engineering toolchain. Interoperability must therefore be considered both as a property of technical systems and as a concern of the engineering organization that produces them.

### 5\. The Communication Asymmetry Between Specialized and Cross-Disciplinary Viewpoints

A specialist can generally communicate with peers by relying on a shared body of knowledge. A common vocabulary, established methods, familiar models, and recognized problems provide a context in which communication becomes relatively efficient.

Cross-disciplinary engineering introduces a different situation. Interoperability may require the simultaneous consideration of business processes, systems engineering, architecture, exchange standards, software technologies, semantic modeling, and operational conditions. Yet the participants involved in a particular engineering activity generally need to master only a subset of these areas.

This is not a difference in the level of expertise. It is a difference in its nature and scope. A thermal engineer may possess a much deeper understanding of thermal phenomena than a systems architect or an interoperability specialist needs to establish relationships between thermal engineering and other disciplines. Conversely, understanding how a thermal engineering decision affects software behavior, system architecture, operational planning, or qualification may require knowledge distributed across several other domains.

This creates a structural communication asymmetry. Understanding a specialized problem requires entering the frame of reference of the discipline concerned. Understanding the integration problem may require connecting that frame of reference to several others. A contribution can therefore be entirely understandable within one discipline while its consequences for the wider system remain difficult to communicate. The challenge is to identify which knowledge must be shared across disciplinary boundaries without requiring every participant to master the entire body of engineering knowledge.

However, improved communication alone is not sufficient. A methodological framework is also needed to establish why particular relationships must be understood, which constraints must be considered, and who is responsible for addressing them.

### 6\. Representing Complexity Without Imposing It on Everyone

Faced with the diversity of engineering requirements, disciplines, and vocabularies, it may be tempting to construct increasingly rich knowledge repositories. Multidimensional classifications, conceptual models, ontologies, and explicit relationships between engineering objects can indeed help represent this complexity.

But the richness of a representation does not guarantee its operational usability. An engineer preparing a thermal analysis does not necessarily need to explore every requirements classification used by the project, understand the repository metamodel, or know all the mechanisms through which relationships between engineering models are maintained. The engineer needs access to the relevant environmental conditions, the configuration to be analyzed, operational assumptions, material properties, and equipment heat dissipation characteristics. The engineer also needs to understand what other disciplines expect from the analysis, which decisions its results will support, and under what conditions those results can be reused. This suggests an important distinction between:

-   The body of engineering knowledge necessary to understand and control the system.
-   The representations through which participants access and use that knowledge in their activities.

The former must preserve the concepts, requirements, relationships, assumptions, rationales, and evidence necessary for overall consistency. The latter must be adapted to the concerns, activities, and situations of their intended users. This distinction is related to the notions of viewpoint and view used in architecture description, notably in ISO/IEC/IEEE 42010.

A viewpoint establishes conventions for constructing and interpreting views that address particular stakeholder concerns. However, adapting representations to the concerns explicitly expressed by their users is not necessarily sufficient. Those concerns may not encompass all the conditions upon which the integration of their contributions depends.

There is also an important difference between producing independent representations for each discipline and producing contextualized projections of a connected body of knowledge. Independent representations may be easier to understand locally, but they can introduce duplication, inconsistencies, and difficulties in maintaining relationships across disciplines. Contextualized projections can preserve access to shared knowledge and its underlying relationships while presenting different information according to different concerns.

The objective is not to eliminate the complexity of engineering knowledge, but to control how that complexity is exposed and mobilized.

### 7\. Contextualizing Information Without Reinforcing Silos

A representation adapted to a software engineer could provide access exclusively to functional requirements, software interfaces, and information required for software development. This would certainly be useful.

But if the representation conceals the consequences of particular operating modes on electrical power consumption or equipment heat dissipation, it may reinforce disciplinary isolation. The problem is not that the software engineer lacks detailed knowledge of thermal engineering. No individual can be expected to become a specialist in every discipline contributing to a spacecraft.

The problem arises when the engineer is unaware of an interdependency that is necessary to establish the validity of the software contribution. Similarly, the thermal engineer does not need to understand the source code in detail, but must be able to understand the operating modes that influence resource consumption and equipment temperatures.

-   What must be shared between these disciplines is not the entirety of their respective knowledge.
-   It is a sufficiently explicit set of assumptions, constraints, information, guarantees, and limitations enabling them to produce compatible contributions.

A contextualized representation can therefore be organized around three complementary scopes.

Figure 3 represents these three scopes as complementary layers of a contextualized view. The integration scope extends beyond the participant's own discipline, but remains an essential part of the knowledge required to perform the engineering activity responsibly.

The distinction between the integration and discovery scopes is particularly important. Knowledge required for integration must not be treated as optional information, accessible only to participants who are curious about other disciplines. It forms part of what they need to understand to perform their responsibilities within a collective engineering system.

This also means that a projection cannot be defined solely according to a person's role. The same engineer may need different representations when preparing an analysis, evaluating a change, reviewing an interface, investigating a problem, or demonstrating compliance. The relevant integration knowledge depends on the activity, the decision to be made, and the configuration of the system concerned.

A view adapted to a participant should not only reveal what is relevant to that participant's immediate concerns. It should also reveal the responsibilities associated with integrating the participant's contribution.

### 8\. Toward a Framework for Responsible Viewpoint Contextualization

These considerations suggest the need for a methodological framework in which a viewpoint is characterized not only by the concerns of its intended users, but also by the conditions required to integrate their contributions. For a particular engineering role, activity, or decision-making situation, such a framework could make explicit:

-   The participant's own objectives, activities, and responsibilities.
-   The knowledge and contributions upon which the participant depends.
-   The information that must be provided to other participants.
-   The requirements imposed by the system or by other contributions.
-   The requirements that the participant must express toward other contributors.
-   The assumptions underlying the participant's contribution.
-   The properties that must be guaranteed under specified conditions.
-   The means of verifying the compatibility and integration of contributions.

This would lead to a distinction between two complementary categories of concerns.

-   Intrinsic concerns arise from the participant's own discipline, role, and mission.
-   Integration concerns arise from the need to integrate the participant's contribution within a broader system of contributions.

The latter are not necessarily expressed spontaneously by stakeholders. Participants may accurately describe what they need to perform their activities without identifying all the properties that their own contributions must exhibit to be usable by others.

Requirements engineering must therefore go beyond collecting locally expressed needs. It must also analyze the relationships between contributions and identify the requirements that emerge from those relationships.

Some will be functional requirements. Others will concern information quality, consistency, traceability, usability, interface performance, or design constraints. Non-functional requirements are particularly important in this context. They make it possible to express properties necessary for integration that may not correspond to a function directly sought by an individual participant. For example, an engineer producing an analysis model may be primarily concerned with the scientific or technical validity of its results.

Other participants may need to understand which configuration was analyzed, which assumptions were adopted, which units were used, what the model's limitations are, and under what conditions its results can be reused. Producing and communicating this information may not be the primary objective of the analysis itself.

Nevertheless, it determines whether the results can be exploited within the wider engineering process. Traceability, understandability, and interoperability cannot therefore be entirely delegated to the teams responsible for integrating engineering models. They must also be considered when the models and their associated knowledge are produced.

The same principle applies to the relationships between non-functional requirements. A mechanism intended to improve one property may affect others. Greater flexibility may introduce additional verification complexity. Increased redundancy may affect mass and power consumption. Higher processing performance may introduce thermal constraints. The framework must therefore make dependencies and potential trade-offs visible, rather than assuming that expected system properties can be addressed independently.

### 9\. Projections Must Also Support the Coordination of Contributions

This approach has consequences for the design of engineering information systems and their underlying knowledge models. A projection should not be understood solely as a mechanism for selecting and displaying relevant information from a shared body of knowledge. It should participate in a broader arrangement that organizes the circulation of knowledge, requirements, and contributions between participants.

Several complementary mechanisms can be distinguished.

-   Contextualized projection. Making relevant knowledge accessible for a particular activity, decision, or responsibility.
-   Participant contribution. Enabling participants to express the information they produce, together with its assumptions, limitations, and associated guarantees.
-   Cross-viewpoint navigation. Making it possible to explore dependencies, access reference knowledge, and identify the potential consequences of a modification.
-   Consistency verification. Assessing whether contributions and their underlying assumptions are compatible, and whether the properties expected from their composition have been demonstrated.

This does not mean that a single tool should implement all these mechanisms. Architecture models, process models, requirements repositories, ontologies, and configuration management systems can contribute to different parts of this arrangement.

The challenge is to articulate them.

An engineering activity represented, for example, in a Business Process Model and Notation (BPMN) model can provide a natural entry point to the knowledge required to perform that activity. A model of the system architecture can provide access to requirement allocations, interfaces, component relationships, and architectural decisions. An ontology expressed in the Web Ontology Language (OWL) can contribute to connecting concepts from different domains, representing multiple classifications, and making relationships between engineering knowledge explicit. A modular semantic architecture could bring together:

-   Generic requirements engineering concepts and relationships.
-   Quality characteristics and system lifecycle properties.
-   Space-specific terminology and classifications.
-   Concepts originating from contributing disciplines and industrial sectors.
-   Application contexts, configurations, and conditions of applicability.
-   Relationships between requirements, architectural elements, engineering activities, and verification evidence.

Such an architecture could help identify requirements that are relevant across several disciplines without duplicating their identities. It could also support navigation between different vocabularies and the discovery of relationships that are not immediately apparent within a single disciplinary representation.

However, semantic formalization must preserve important distinctions. A property that contributes to another property is not necessarily a specialization of that property. An architectural mechanism that supports a quality attribute is not equivalent to evidence that the attribute has been achieved.

Similarly, ontological inference does not, by itself, guarantee the consistency, completeness, or operational relevance of all engineering information. The formal representation of knowledge does not eliminate the need to define responsibilities, qualify semantic correspondences, negotiate constraints, and verify assumptions.

These remain essential engineering activities. The objective is to provide a shared information architecture through which those activities can be supported and their results made accessible.

### 10\. Interoperability Cannot Be Entirely Delegated

A further question extends beyond the selection of standards, models, and tools.

What responsibility does an engineering organization assign to each of its participants with respect to interoperability?

In one organizational approach, teams develop their contributions according to their own objectives and practices. Interoperability specialists subsequently establish the necessary correspondences and resolve incompatibilities.

Figure 4 contrasts these two organizational approaches. Rather than concentrating interoperability responsibilities in a downstream integration activity, the coordinated approach distributes them across engineering contributions within a shared framework. Specialized interoperability expertise remains necessary, but its role is to support and qualify integration rather than substitute for the responsibilities of individual contributors.

This approach may be unavoidable when integrating existing systems or bodies of knowledge that were independently developed in different contexts.

However, adopting it as the permanent operating model of an engineering project has limitations. It may postpone integration problems until architectural decisions have already been made and become difficult or expensive to reconsider. It can also create a dependency on a limited number of individuals who alone possess knowledge of the relationships between disciplines.

An alternative is to distribute interoperability responsibilities while maintaining overall coordination. Each participant remains responsible for the disciplinary contribution. In addition, within explicitly defined boundaries, each becomes responsible for the properties that enable that contribution to be integrated with those of others. The interoperability specialist continues to play an important role.

Cross-disciplinary expertise is required to identify relationships between domains, establish semantic correspondences, qualify exchange mechanisms, formalize transversal requirements, and assess the overall consistency of contributions. But this expertise does not replace the responsibilities of the participants themselves. The distinction can be illustrated by two organizational models.

Delegated interoperability

Individual disciplines produce contributions within their own respective contexts. Integration specialists identify and resolve incompatibilities downstream. This arrangement may provide effective local solutions, but it can lead to late integration difficulties, rework, and excessive reliance on mediation expertise.

Distributed and coordinated interoperability

A common integration framework establishes system-level expectations, interface contracts, shared conventions, and responsibilities. Each discipline contributes not only its own engineering results, but also the information and properties required for their integration.Interoperability specialists help establish and maintain this framework, qualify correspondences, and assess cross-disciplinary consistency.

The second model does not eliminate the need for specialized mediation. Nor does it imply that every participant becomes responsible for every system property. It requires that responsibilities be allocated according to the architecture of the system and the dependencies between contributions. It also requires that those responsibilities be recognized by the project, supported by appropriate methods and tools, and accompanied by mechanisms for resolving conflicts between potentially competing requirements.

The purpose is not simply to encourage engineers to collaborate more effectively. It is to engineer the technical, informational, methodological, and organizational conditions of that collaboration.

### Conclusion — Understanding Interdependencies as an Engineering Responsibility

The starting point of this reflection might appear to be a requirements classification problem. How can existing taxonomies be reused? How can methodological classifications, ilities, domain-specific vocabularies, and the particular constraints of space engineering be articulated?

But this leads to a broader question.

How can the knowledge represented in those classifications and models actually be mobilized by participants to build a coherent system?

A single universal representation, understandable by everyone and covering every concern, is unlikely to provide an adequate answer. The diversity of viewpoints is inherent to the diversity of engineering disciplines, activities, and responsibilities. Nor is it sufficient to provide each participant with a representation limited to immediate disciplinary concerns.Such an approach risks reproducing, within engineering information systems, the very silos that interoperability is intended to overcome.

A more promising direction is to articulate three complementary elements:

-   A sufficiently rich body of engineering knowledge, preserving concepts, requirements, dependencies, assumptions, and evidence.
-   Contextualized projections that allow participants to mobilize relevant knowledge without being continuously exposed to the full complexity of the system.
-   An explicit methodological framework defining the integration responsibilities associated with each contribution.

Classifications, ontologies, and engineering models can help make interdependencies identifiable and exploitable. Contextualized projections can make knowledge accessible according to the needs, activities, and concerns of participants.

But the methodological framework must also establish what each participant needs to understand and provide so that their contribution can be integrated with those of others.

The objective is not for everyone to master every discipline. It is to ensure that no participant can disregard the interdependencies upon which the validity of their own contribution depends.

This points toward a dimension of interoperability that extends beyond the ability of systems to exchange and use information. It concerns the collective ability to understand, control, and assume responsibility for the relationships between engineering contributions.

Interoperability should therefore not be considered exclusively as the downstream activity of making independently developed contributions compatible. It should also be understood as an engineering property that influences how those contributions are specified, produced, represented, and verified from the outset.

Ultimately, engineering interoperability is not only about connecting systems. It is about establishing the conditions under which participants with different expertise, concerns, and responsibilities can build coherent systems together.
