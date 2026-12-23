---
title: "Beyond BPMN Diagrams: Exploring Process Decomposition Through Dynamic Collapse and Expand"
sourceUrl: "https://www.linkedin.com/pulse/beyond-bpmn-diagrams-exploring-process-decomposition-through-figay-wh8je"
source: linkedin
status: imported
language: original
---
From standardized process hierarchies to adaptive, semantics-preserving visualization

### A process is rarely an isolated diagram

When modeling business processes, we frequently need to describe activities at several levels of detail. A high-level process may contain subprocesses. These subprocesses may themselves contain additional subprocesses, potentially creating several levels of functional decomposition.Other processes may be defined independently and reused through explicit references. Several organizational participants may interact through message exchanges, while each participant has its own internal process.

BPMN 2.0 provides standardized constructs for representing these different situations. But how should users explore such structures? Should each level of decomposition be represented by a separate diagram? Should subprocesses be expanded directly within their parent diagram? How should the surrounding activities and connections adapt? And what happens when the same interaction is viewed with different levels of detail?

These questions emerged while investigating process exploration capabilities for BPMNSM (Business Process Model and Notation Semantic Mediator). In my previous article, [Beyond BPMN Diagrams: Making Standardized Process Information Operationally Interoperable](https://www.linkedin.com/pulse/beyond-bpmn-diagrams-making-standardized-process-nicolas-figay-zzahe/?trk=article-ssr-frontend-pulse_little-text-block), I discussed the use of BPMN XML as a pivotal representation connecting enterprise modeling, publication, exploration, and operational use. Here, I want to examine a more specific problem: how can we dynamically explore process decomposition and collaborations while preserving the semantics of the standardized BPMN information?

The question led to an experiment combining BPMN 2.0 constructs, native bpmn-js modeling services, and additional adaptive visualization mechanisms.

### BPMN distinguishes decomposition, reuse, and collaboration

A first difficulty is that several graphical representations that appear similar actually correspond to different semantic relationships.

### Subprocesses: decomposition within a process

A BPMN SubProcess is an activity containing its own internal flow elements. It can be represented in expanded form, as a container showing its internal activities, events, and connections. It can also be represented in collapsed form, with its internal details hidden behind a compact activity symbol marked with a plus sign.

These two representations concern the same subprocess. The subprocess remains part of its enclosing process, and its internal semantic structure does not disappear when its graphical representation is collapsed.

Because subprocesses can contain other subprocesses, BPMN supports hierarchical decomposition over several levels. An important consequence is that the decomposition hierarchy belongs to the semantic model, not to the organization of files or diagrams. A separate diagram displaying the details of a subprocess does not automatically make it an independent process definition.

### Call Activities: invocation and reuse

A CallActivity expresses a different relationship. It invokes a reusable callable element, potentially an independently defined BPMN Process, through calledElement.

Several Call Activities may reference the same process definition. This is not equivalent to having several subprocesses containing duplicated internal activities.

The distinction matters for process repositories, where independent process definitions may have their own identities, versions, and dependencies. It also matters for navigation. Expanding an embedded subprocess and following a reference toward another process definition are not the same operation.

### Pools: participants in collaborations

A Pool represents a participant in a BPMN Collaboration. A participant may reference a process through processRef. When the internal behavior is shown, the Pool provides a white-box representation. When it is hidden, the Pool appears as a black box. But a Pool is not simply a graphical symbol for a Process object. This difference becomes important when attempting to reduce or expand Pools dynamically, especially where the objective is to preserve the association between participants and their underlying processes.

BPMN also distinguishes SequenceFlows, which organize behavior within a process, from MessageFlows, which represent interactions between participants. These relationships must not be conflated when transforming graphical representations.

Decomposition, reuse, participation, and interaction are distinct semantic structures. An exploration application must preserve their differences even when using similar graphical interactions to navigate them.

### The difference between semantic models and BPMN diagrams

BPMN 2.0 separates the semantic model from its graphical representation through BPMN Diagram Interchange (BPMN DI). The semantic model defines processes, subprocesses, activities, participants, and relationships. BPMN DI defines diagrammatic representations, including shapes, bounds, connections, and other graphical information.

Multiple BPMN diagrams can provide different perspectives on the same underlying model. This is particularly useful in enterprise modeling environments, where different diagrams may expose different aspects of a shared process definition.

However, the possibility of creating multiple diagrams does not resolve every exploration requirement. Consider a process containing several independently expandable subprocesses. With n independent binary expansion states, the number of theoretical combinations is 2ⁿ. For ten such subprocesses, this reaches 1,024 configurations.

In a nested hierarchy, some states are not simultaneously visible because collapsed parent subprocesses conceal their descendants. Nevertheless, maintaining a different persistent diagram for each relevant combination would rapidly become cumbersome.

It would also require controlling the consistency of multiple graphical representations of a shared semantic structure. The possibility of representing a model through multiple BPMN diagrams is valuable. But it should not be confused with a requirement to materialize every possible user-selected expansion state as an independent diagram. This led to an alternative hypothesis:

Instead of multiplying diagrams, could an application maintain a standardized semantic model and dynamically construct the representation corresponding to the level of detail selected by the user?

### Drill-down and dynamic expansion address different needs

bpmn-js already provides useful mechanisms for exploring subprocesses. A collapsed subprocess can be opened through drill-down, allowing the user to navigate to its internal graphical representation and subsequently return to the parent. This avoids expanding the subprocess within the parent diagram. The parent representation can remain compact, while the detailed subprocess receives its own visualization space.

Dynamic expansion within the parent diagram serves a different purpose. It allows users to expose the contents of selected subprocesses while continuing to observe their surrounding activities and connections. Several subprocesses may be expanded simultaneously. This is useful when understanding interactions between different parts of a process is more important than examining one subprocess in isolation.

The mechanisms are complementary.

-   Drill-down changes the current level of visualization.
-   Expansion changes the amount of detail visible within the current representation.

Neither should be confused with navigating to a reusable process definition through a Call Activity. For BPMNSM, the interesting prospect is not to replace one mechanism with another, but to support different forms of process exploration according to the information users need to understand.

### Why expansion becomes a layout engineering problem

The conceptual operation seems straightforward: replace a collapsed subprocess with its expanded representation. The graphical consequences are considerably more difficult.

A subprocess that initially occupies a small rectangle may require substantially more space to display its internal activities. Simply changing its dimensions can cause overlaps with neighboring elements.

-   The expanded subprocess may extend beyond its Lane.
-   The Lane may need to grow, affecting the dimensions of its enclosing Pool.
-   Other activities may need to move, and connections may require new routing.

These effects can propagate through several levels of containment. The renderer itself does not solve this problem. In bpmn-js, rendering, modeling operations, container resizing, and connection layout involve different services and behaviors. Native operations can change the collapsed state of a subprocess and modify the corresponding graphical representation. They do not constitute a universal mechanism for reorganizing an arbitrary process diagram while guaranteeing that no overlaps or routing conflicts remain.

An entirely regenerated automatic layout is another possibility, but it may discard the diagram organization established in the source modeling environment. This matters when working with models originating from tools such as Sparx Enterprise Architect. The original graphical arrangement may reflect modeling choices that users expect to preserve. Our experiment therefore explored a more constrained approach:

Retain the native BPMN elements and rendering, and add an adaptive layout policy capable of recalculating container dimensions and element positions according to the current exploration state.

The objective was not to replace the standardized graphical notation, but to adapt its presentation.

### Extending the experiment from subprocesses to Lanes and Pools

The initial exploration used a simplified interactive demonstration to examine whether independently expandable subprocesses could be presented without creating persistent diagrams for every configuration. It was subsequently extended to processes containing multiple Lanes, and then to BPMN collaborations involving several Pools and MessageFlows.

These extensions progressively exposed different layout dependencies.

-   Within a subprocess, the container must accommodate its internal activities.
-   Within a Lane, the positions and dimensions of visible flow nodes determine the space required.
-   Within a Pool, the organization of Lanes determines its overall dimensions.
-   Across a collaboration, the positions of Pools affect the available space for MessageFlows.

The resulting implementation uses bpmn-js as its modeling and rendering foundation, including native commands for moving, resizing, and collapsing subprocesses.

Additional application logic discovers container relationships from BPMN elements, calculates the space required by visible content, and applies adjustments using the modeling services. The experiment also distinguishes two interaction modes.

-   In BPMN editing mode, moving an activity may result in a change of its containing element, where permitted by BPMN modeling rules.
-   In adaptive exploration mode, the intent is different: a graphical movement should not implicitly change the activity's semantic container.

An activity can therefore be repositioned while retaining its original membership, and the containing Lane or Pool can be adapted around it. This separation between editing and exploration proved important.

A user who changes the visual arrangement of a process does not necessarily intend to change the process itself.

The implementation makes this distinction explicit through different interaction policies.

### A specific difficulty: dynamically collapsing Pools

Subprocess collapse and Pool collapse appear similar from a graphical perspective, but the underlying BPMN semantics differ.

-   For subprocesses, the prototype relies on the native bpmn-js collapse/expand mechanism.
-   For Pools, it explores a different approach.

A Pool with an associated process is temporarily presented in reduced form without removing its processRef or its internal BPMN elements. The contents are hidden in the graphical view, while the participant retains its semantic association with the process. This produces a reversible visual representation rather than a change to the underlying participant definition.

The distinction is important because the user may simply want to reduce graphical complexity when examining a collaboration. That exploration action should not silently transform the semantic model. It also reveals why the presentation state cannot always be managed exclusively through the standard graphical commands provided by a BPMN editor.

An application may need temporary views whose purpose is exploration, while preserving a consistent standardized representation for subsequent exchange.

### What happens to MessageFlows when their endpoints disappear?

The most interesting complication arises when MessageFlows connect events inside Pools that are visually collapsed.

-   A MessageFlow references its source and target BPMN elements.
-   Those references remain meaningful even when their graphical representations are hidden.
-   However, an application must still decide how to display the interaction.

If the original connection is simply hidden, the collaboration can lose important visible information. If the connection is redirected semantically toward the Pool, the model no longer describes exactly the same relationship.

The experiment explores a third possibility.

Preserve the semantic endpoints and introduce temporary graphical endpoints projected onto the visible Pool boundaries.

The original MessageFlow remains associated with its source and target events. Its visible representation is reconstructed through a dedicated presentation layer. The projected connection uses the current visible Pool geometry, rather than the positions of hidden internal events. This makes it possible to display interactions even when some of the process details have been concealed.

The projected connections can also be selected and adjusted graphically. The implementation provides operations for moving their horizontal anchors, adjusting orthogonal routing segments, and compacting the display to reduce unnecessary space. When the user needs to edit the actual BPMN connection geometry, the relevant Pools can be expanded again and the native connection becomes available.

This distinction between semantic references and temporary graphical projections is central to the experiment. The projected MessageFlows are not new BPMN elements. They are not intended to replace the original semantic relationships or silently redefine their standardized BPMN DI representation. The experiment therefore treats them as temporary presentation objects and reopens reduced Pools before exporting BPMN XML.

### Adaptive visualization has its own constraints

The implementation demonstrates a possible architecture for adaptive exploration, but it also exposes limitations.

-   Repositioning activities is not equivalent to solving an arbitrary graph-layout problem.
-   The geometry of nested subprocesses, Lanes, and Pools can be calculated from their contents under defined layout policies. However, complex branching structures, loops, boundary events, arbitrary Pool arrangements, and numerous crossing connections may require more sophisticated algorithms.
-   Similarly, projecting MessageFlows onto visible Pool boundaries is useful in the demonstrated collaboration configuration, but it does not automatically provide a universal routing solution.
-   A robust exploration application must also manage the relationship between temporary layout states and persistent BPMN DI information.
-   A visual operation may use native modeling commands that affect graphical properties held by the BPMN modeler.
-   It is therefore important to distinguish what belongs to the imported reference representation, what belongs to the user's temporary exploration state, and what should be serialized when exporting the model.

The experiment addresses these concerns through a combination of reference representations, explicit view state, recalculation, and controlled export behavior. These choices should be understood as application-level engineering mechanisms, not as additional requirements prescribed by BPMN 2.0.

### What does this tell us about operational interoperability?

The experiment began with a practical challenge: how to expand subprocesses without creating unreadable diagrams. It led to broader questions about the relationship between standardized process information and the applications through which users explore it.

-   BPMN provides the semantic constructs needed to represent decomposition, invocation, collaboration, and interaction.
-   BPMN DI provides standardized graphical information.
-   bpmn-js provides substantial capabilities for rendering and manipulating these structures.

But operational exploration may require additional behaviors that neither the notation nor the modeling library provides automatically. The challenge is to introduce those behaviors without confusing graphical convenience with changes to the represented information. This is directly relevant to BPMNSM. The objective of BPMNSM is not simply to reproduce BPMN diagrams originating from enterprise modeling environments. It is to investigate how standardized process information can remain understandable and usable across modeling, publication, and operational contexts.

Dynamic exploration contributes to this objective by allowing different levels of detail to be examined without requiring every potential view to be maintained independently. The experiment also suggests a more general architectural distinction.

-   A process repository manages identifiable process information and its relationships.
-   BPMN DI represents that information graphically.
-   An exploration application manages user interaction, navigation, temporary presentation states, and potentially adaptive layouts.

These responsibilities are related, but they are not interchangeable. Interoperability depends on preserving their consistency.

### Beyond graphical adaptation

There is a broader lesson in this investigation. Engineering models frequently contain hierarchical structures, reusable definitions, and relationships between independently managed objects. Their graphical representations help people understand those structures, but no single static representation can necessarily satisfy every exploration need. Allowing users to dynamically expand, collapse, navigate, and reorganize information can make those models more accessible.

However, this flexibility introduces another engineering responsibility: controlling the relationship between the standardized information and its changing representations.

The BPMNSM experiment illustrates one possible direction, based on native BPMN modeling services complemented by adaptive layout and temporary presentation mechanisms.

-   It does not establish a universal solution to every BPMN layout or navigation problem.
-   It does show why the distinction between decomposition, reuse, semantic identity, graphical representation, and interaction behavior must be treated explicitly.

The objective is not to make BPMN diagrams infinitely flexible at any cost. It is to allow users to explore standardized process information at different levels of detail while maintaining control over what that information actually means.

And this leads to a question extending beyond BPMN:

How can engineering tools provide increasingly flexible, context-dependent representations of standardized models without making interoperability depend on the particular visualization application used to explore them?
