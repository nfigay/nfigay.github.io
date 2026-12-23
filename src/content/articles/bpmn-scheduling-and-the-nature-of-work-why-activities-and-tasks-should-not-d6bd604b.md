---
title: "BPMN, Scheduling, and the Nature of Work: Why Activities and Tasks Should Not Be Confused"
sourceUrl: "https://www.linkedin.com/pulse/bpmn-scheduling-nature-work-why-activities-tasks-should-nicolas-figay-ehsdf"
source: linkedin
status: imported
language: original
---
From process standardization to operational scheduling, simulation, and enterprise-wide capacity planning

### A question about BPMN that deserves a more precise answer

Is it legitimate to criticize BPMN because it does not support operational scheduling?

At first glance, the criticism seems reasonable. BPMN can describe activities, their dependencies, the participants involved, decisions, events, and alternative execution paths. But it does not provide the mechanisms required to optimize the allocation of actual work to finite resources over time.

An industrial workshop, for example, may have dozens of work orders competing for the same machines, operators, tools, and production slots. A process diagram alone cannot determine the best allocation of these resources.

Yet I find the usual response — “BPMN is for orchestration, while scheduling belongs to optimization systems” — somewhat unsatisfactory.

It distinguishes two technical responsibilities without necessarily explaining the deeper conceptual difference between the objects being manipulated.

I believe this distinction deserves attention, particularly when connecting business process modeling, industrial engineering, enterprise architecture, and operational management.

The central issue is not simply that BPMN lacks scheduling capabilities. It is that process modeling and scheduling organize different representations of work.

And understanding this difference helps explain both the value of process standardization and the limits of attempting to extend process models into every dimension of enterprise operations.

### 1\. An activity is not an individual task

Let us start with a distinction that is easily obscured by terminology.

In BPMN, an activity represents a type of work within a process definition.

For example:

-   Inspect a manufactured component.
-   This activity describes something that may need to be performed under certain conditions, according to an established process.
-   It does not, by itself, identify a particular component, an actual operator, a machine, or an execution date.

Now consider:

-   Inspect component #427 on inspection station INS-03, assigned to operator A, between 10:00 and 10:30 on a particular day.
-   We are no longer describing a type of work.
-   We are referring to an individual task, situated within an operational context and associated with particular resources and temporal constraints.

The distinction is fundamental:

-   Activity: a type of action or work that can be represented within a process model.
-   Task: an individual unit of work that can be identified, assigned, scheduled, executed, and observed within a particular operational context.

There is a terminological difficulty here.

BPMN itself uses the word Task for a modeling construct. In its terminology, a Task is a particular kind of Activity.

But the Task represented in a BPMN diagram is still a model element. It should not automatically be confused with an individual piece of work handled by an operational scheduling system.

Moreover, I would challenge a seemingly natural assumption: that every operational task must be an instance generated from a predefined activity model.

> A task can exist independently of such a model.

A maintenance intervention may be required because a machine has failed. An engineer may have to investigate an unexpected technical issue. A workshop may receive an exceptional work order.

These tasks can be identified, assigned, scheduled, and executed even when no formal process model has been established to describe them.

We may subsequently classify them, relate them to process activities, or organize their execution according to standardized models.

But the existence of the work is not necessarily dependent on the existence of its process representation.

A process model is one possible way of organizing work. It is not the ontological source of every individual task.

This distinction also prevents an overly simplistic opposition between model and execution. A BPMN engine can create and manage activity instances at runtime. Those instances may have timestamps, states, and assigned performers.

However, such runtime information does not automatically provide the resource and scheduling model needed to optimize work across multiple concurrent demands.

### 2\. Why process standardization matters: the industrial engineering perspective

This distinction is not merely philosophical. It reconnects process modeling with one of the historical motivations of industrial engineering: rationalizing work to make production more reproducible, predictable, controllable, and scalable. Scientific management, industrial methods, production engineering, and quality management all contributed to the development of standardized ways of organizing work. The objective was not necessarily to schedule every individual operation directly from a process definition. It was to establish reusable descriptions of how work should be performed.

A methods department, for example, may define:

-   The operations required to manufacture a product.
-   Their logical and technical dependencies.
-   The applicable instructions and quality controls.
-   The resources or competencies required.
-   The conditions governing acceptable execution.

These descriptions can support repeated production across many individual work orders. The scheduling function addresses another problem. Given actual production orders, available resources, priorities, deadlines, and disturbances, how should individual operations be allocated and sequenced? The two concerns are closely related, but their optimization objectives differ.

Process engineering seeks to rationalize how work is organized and performed. Scheduling seeks to optimize when and with which resources individual work is performed.

The distinction is not absolute. Industrial methods may include time standards and resource requirements, while scheduling must respect process constraints. Nevertheless, these concerns remain conceptually different. BPMN can be understood as one modern expression of the broader tradition of formal process description, although it should not be considered a direct replacement for all industrial methods or production-routing representations. Its value lies in its capacity to describe and communicate reusable process structures, coordinate activities, formalize interactions, and support execution orchestration.

Criticizing BPMN because it does not solve finite-resource scheduling problems risks overlooking this original value.

### 3\. Scheduling introduces individual work, resources, and time

Operational scheduling requires information that is not naturally contained in an abstract process definition.

Consider two work orders requiring the same machine. Both may follow exactly the same process model. Their process activities may be identical, their logical dependencies equivalent, and their required types of resources the same. But the individual tasks generated by these work orders compete for a specific machine over a specific period.

The scheduler must take into account:

-   Actual resource availability and capacity.
-   Task durations and temporal constraints.
-   Dependencies between individual tasks.
-   Deadlines and priorities.
-   Setup times and changeover constraints.
-   Alternative resource assignments.
-   Disturbances such as failures, shortages, or unexpected delays.

The problem is not merely to describe possible execution paths. It is to construct a feasible schedule — and potentially optimize it according to selected criteria. Those criteria may include delivery performance, resource utilization, production costs, work in progress, or energy consumption. This introduces an important distinction between logical precedence and temporal allocation.

A process model may establish that an inspection must follow a manufacturing operation. Scheduling must determine when the manufacturing and inspection tasks can actually occur, given their durations, available resources, and competing demands. Even a logically valid process execution may be operationally infeasible if insufficient resources are available.

Conversely, a feasible schedule must still respect the relevant technical and organizational constraints.

> Neither perspective replaces the other.

A workflow engine may invoke a scheduling service, receive its results, coordinate task execution, and react to events requiring replanning. But the optimization capability does not arise from BPMN notation alone.

Orchestrating individual work and optimizing its allocation are complementary responsibilities, not identical ones.

### 4\. From individual scheduling to program planning: another representation of time

The distinction becomes more interesting when moving from workshop scheduling to project and program management. Program planning also addresses time, dependencies, resources, and coordination. Gantt charts, milestone plans, PERT networks, and critical path analysis make it possible to represent temporal relationships between identifiable work packages, deliverables, and events. But the temporal horizon and level of aggregation may differ considerably from those used for operational scheduling.

-   At the program level, we may be concerned with a product lifecycle spanning several years, with development phases, reviews, integration campaigns, qualifications, and delivery milestones.
-   At the workshop level, we may be concerned with the allocation of particular machines during the next few hours.

Both approaches involve temporal reasoning.

Neither should automatically be equated with a BPMN process model. A milestone represents a significant event or achievement within a particular project or program. It may correspond to the completion of work organized through several business processes.

For example, a design review milestone may depend on engineering analyses, document production, verification activities, and approval processes. BPMN can describe the standardized procedures governing these activities and approvals. The program plan can position their expected outcomes within the temporal structure of a particular program. The two representations are linked, but one does not directly determine the other.

A BPMN event may be used to represent the occurrence of a business event associated with a milestone. This does not mean that BPMN has acquired the planning semantics of a milestone-based project schedule. The relationship needs to be explicitly established.

### 5\. Enterprise architecture adds a global and capacitary perspective

There is another level worth considering. In enterprise architecture and program-oriented engineering approaches, we sometimes encounter matrices crossing enterprise functions with product or program lifecycle phases. Such representations can associate business capabilities or functions with activity volumes over successive periods.

For example, an enterprise may estimate how many engineering changes, technical reviews, purchase requests, or verification activities will be required during different phases of a program. This provides an opportunity to project future demand on organizational capabilities.

The information can contribute to:

-   Workforce and resource capacity planning.
-   Budget estimation.
-   Anticipation of workload peaks.
-   Identification of potential bottlenecks.
-   Coordination between enterprise functions and program phases.

Here, time is introduced at a relatively aggregated level. We may estimate activity volumes per month or per program phase, rather than allocate each individual task to a specific resource and time slot. Process models can help characterize the nature of the work associated with those projected volumes. But this does not mean that the BPMN models themselves have become temporal schedules.

The temporal projection belongs to another representation that associates expected activity demand with a program timeline.

Projecting activity volumes over time is not equivalent to scheduling individual tasks.

This is particularly relevant when interpreting approaches inherited from RUP, enterprise architecture, or more recent capability-based and value-stream planning methods. Such methods can provide valuable connections between enterprise structures, program evolution, and projected operational demand. They do not necessarily solve the problem of scheduling individual work. Nor do they always remain within the scope of process modeling. Some shift the focus toward capabilities, value streams, budgets, and portfolio governance.

These perspectives may be useful without being interchangeable.

### 6\. Activity-Based Costing and BPSim: connecting process descriptions to quantitative analysis

The distinction between activity types and individual tasks also helps position two approaches that are particularly relevant to process engineering: Activity-Based Costing and business process simulation.

### Activity-Based Costing: relating activity consumption to economic consequences

Activity-Based Costing (ABC) offers a way to associate organizational costs with activities and the consumption of those activities by products, services, or other cost objects. It introduces an economic perspective on work. Instead of considering only organizational cost centers, we can examine how activities consume resources and how this consumption contributes to the cost of a product or service. A standardized activity description can help identify relevant cost drivers and resource consumption patterns.

For example, repeated inspection activities may consume technician time, equipment capacity, and supporting services. By relating these consumptions to activity volumes, an ABC model can support cost analysis and forecasting.However, such a model does not necessarily identify the exact temporal allocation of each inspection task.

It answers a different question.

What are the economic consequences of performing certain types and volumes of work?

Individual task records may provide actual consumption data, but the resulting cost analysis can remain aggregated. ABC therefore provides a complementary economic representation rather than a substitute for scheduling.

### BPSim: introducing quantitative and temporal behavior into process simulation

BPSim is particularly interesting because it moves closer to the boundary between process definitions and operational behavior. It provides a framework for describing simulation parameters associated with business process models, including timing, resource, cost, and control-related information. A process may be analyzed under assumptions concerning activity durations, arrival patterns, resource capacities, and alternative execution paths. Simulation can then be used to investigate questions such as:

-   What happens to waiting times if demand increases?
-   How does changing resource capacity affect process throughput?
-   Where might queues develop?
-   How sensitive is process performance to different activity-duration assumptions?

Unlike a static BPMN diagram, a simulation creates virtual execution scenarios in which time and resource constraints can be examined. This is an important bridge between abstract process descriptions and quantitative behavior. Yet simulation and scheduling should not be conflated. Simulation explores the behavior of a modeled system under specified conditions and assumptions. Scheduling constructs allocations and sequences for identifiable work, potentially using optimization techniques.

In practice, these capabilities can be combined. Simulation may evaluate candidate schedules, while optimization techniques may search for improved configurations. BPSim therefore does not eliminate the conceptual distinction.It illustrates how a process representation can be enriched and connected to other analytical models without requiring th e BPMN notation itself to carry every dimension.

### 7\. The relationship is not simply macro versus micro

It might be tempting to organize all these approaches along a single axis: Abstract, global, and long term on one side; concrete, local, and short term on the other.

This distinction is useful, but it needs qualification. Abstraction and temporal horizon are not identical dimensions. An abstract process definition may describe operations lasting only seconds. A specific industrial program can be an individual undertaking extending over several decades. A detailed resource scheduling problem may cover several months. And an aggregated capacity model may be used for very short-term operational decisions.

Similarly, a task may have a unique identity long before its actual start date or resource allocation is known. Its individual existence does not depend on its being fully scheduled.

We therefore need to distinguish several dimensions rather than collapse them into one:

These dimensions are related, but they are not equivalent.A useful enterprise architecture should allow them to be combined where necessary without erasing their differences. This perspective also challenges a common assumption: that increasing the detail of a process model will eventually transform it into a complete representation of operational reality. More process detail may improve the precision of the process description. It does not automatically introduce the identity, resource state, temporal constraints, economic data, or optimization criteria required by other forms of analysis.

The missing information is not necessarily another level of BPMN detail. It may belong to another model altogether.

### 8\. What this means for the architecture of enterprise systems

An enterprise system must often connect several representations of work.

-   A BPMN model describes standardized process behavior.
-   A decision model may define business rules governing particular choices.
-   A program plan describes milestones, deadlines, and dependencies associated with an identifiable undertaking.
-   A capacity model relates expected activity demand to available organizational resources.
-   An ABC model examines the economic consequences of activity consumption.
-   A process simulation explores possible system behavior under specified conditions.
-   A scheduling system allocates individual work to finite resources.
-   Execution systems record what actually happened.
-   Process mining can use recorded events to analyze observed process behavior and compare it with expected patterns.
-   Digital twins may provide additional representations of the state and behavior of particular physical or operational systems.

Standards and technologies such as DMN, CMMN, BPSim, ISA-95, ERP, MES, and APS can contribute to this landscape, each within its applicable scope. The architectural challenge is not to force these capabilities into one universal notation. It is to establish meaningful relationships between their information objects.

For example:

-   How does an individual work order relate to the activities and process definitions that may govern its execution?
-   How are actual task durations and resource consumptions related to activity-level assumptions?
-   How can observed execution data improve future simulation or capacity estimates?
-   How are program milestones connected to the operational work and business processes contributing to their achievement?
-   How can process standardization coexist with the flexibility needed to reschedule work after an unexpected event?

These are not simply questions of exchanging files between applications. They concern the semantics of the entities represented and the relationships that different models establish between them. A process activity, a scheduled task, a work order, an activity-cost record, and an execution event may describe related aspects of work. They should not automatically be treated as the same object. Nor should their relationships always be assumed to be simple type-instance relationships. One individual task may be associated with a standardized activity, several process contexts, or no formal process definition at all. Conversely, one process activity may correspond to many operational occurrences across different contexts and time periods.

Establishing and preserving these associations becomes an interoperability concern.

This is also where my broader interest in standardized process information, semantic mediation, and enterprise interoperability comes into play. The objective should not be to make BPMN represent everything. It should be to make process information sufficiently coherent and interoperable to participate meaningfully in a larger enterprise information architecture.

### 9\. Toward an architecture that respects the different natures of work

I would therefore be cautious about both extremes. On one side, criticizing BPMN because it does not perform operational scheduling risks confusing process modeling with resource optimization. On the other, claiming that process modeling provides a universal framework from which every enterprise planning and execution representation can be derived risks overstating what a process model actually represents. The historical ambition of industrial process standardization remains relevant. We need to rationalize work, improve reproducibility, establish appropriate controls, and make organizational behavior more predictable. But industrial performance also depends on the capacity to allocate resources efficiently, manage disturbances, evaluate costs, anticipate demand, and learn from actual operations. These objectives require distinct, connected representations.

The challenge is not to choose between standardization and optimization. It is to understand what is being standardized, what is being scheduled, what is being simulated, what is being measured, and how the corresponding information objects relate to each other.

This is why the activity/task distinction matters to me. An activity can describe a reusable type of work. An individual task belongs to a particular operational situation. A process model may organize that work without being a necessary condition for its existence.

From there, process orchestration, program planning, capacity forecasting, activity-based costing, simulation, and operational scheduling can be understood as complementary ways of representing and acting upon work.

The resulting architectural question is broader than BPMN:

How can we preserve the distinctions between models of work and actual work while enabling the information associated with each to remain consistent, traceable, and operationally useful across enterprise systems?

I believe this is a more productive question than asking whether BPMN should become a scheduling language.
