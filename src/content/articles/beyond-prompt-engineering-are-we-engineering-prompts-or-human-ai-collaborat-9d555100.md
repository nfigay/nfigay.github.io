---
title: "Beyond Prompt Engineering: Are We Engineering Prompts, or Human–AI Collaboration?"
sourceUrl: "https://www.linkedin.com/pulse/beyond-prompt-engineering-we-prompts-humanai-nicolas-figay-sggce"
source: linkedin
status: imported
language: original
---
Can better prompts alone make AI-assisted engineering reliable? Or do we need to engineer the conditions under which interactions between people, models, tools, and sources produce results we can actually trust?

Imagine asking an AI assistant to revise a technical article. The instructions are explicit: preserve approved reasoning, modify only selected passages, retain the original illustrations, and maintain the relationship between figures, numbering, and captions. The assistant may produce an excellent result. But suppose it does not have access to the latest approved version. Or it has the text but not the original figures. Or the editing operation modifies passages that should remain unchanged. What exactly has failed?

-   Was the prompt insufficiently precise?
-   Did the assistant misinterpret a clear instruction?
-   Was the relevant context unavailable?
-   Did the tool perform an uncontrolled transformation?
-   Or was there no independent mechanism to detect an unwanted change?

These are different failure modes, potentially requiring different remedies. Prompt engineering has become an important practice for improving interactions with large language models. Reusable prompt patterns, structured instructions, examples, and explicit constraints can improve how tasks are communicated. But as AI assistants become involved in extended engineering activities, I am increasingly interested in another question.

What happens when the quality of the result depends not only on the prompt, but on the organization of the entire interaction?

This question has emerged alongside my experiments with AI-assisted software engineering and technical communication. I am not proposing to replace prompt engineering with another fashionable discipline. I want to examine what prompt engineering can reasonably achieve, where its limits appear, and whether some recurring interaction problems should be treated as engineering problems in their own right.

### 1\. Prompt Engineering Has Genuine Value

It would be a mistake to dismiss prompt engineering as a transitional practice that will eventually disappear as language models improve. A well-structured prompt can clarify objectives, reduce ambiguity, identify relevant constraints, request explicit distinctions, and establish expectations about how a task should be performed. This is particularly important when dealing with complex technical questions. The growing literature on prompt engineering also shows that the field extends beyond isolated collections of clever formulations. For example, White and colleagues introduced a catalog of prompt patterns inspired by software design patterns. Their work treats prompting strategies as reusable solutions to recurring interaction problems.This is an important conceptual contribution.

A prompt pattern is not simply a phrase that happens to produce a satisfactory answer. It can capture a recurring problem, a solution strategy, the circumstances in which that strategy is useful, and ways of combining it with other patterns. Such knowledge can be shared, refined, and incorporated into working practices. Research surveys have subsequently described an increasingly diverse collection of prompting techniques, including approaches involving examples, task decomposition, and the organization of reasoning and interactions. There is therefore a legitimate engineering question concerning how prompts should be designed, evaluated, maintained, and reused.

However, the reusability of an instruction does not automatically imply the reproducibility or correctness of its results.

The same prompt may be used with different models, different available tools, different reference materials, or different versions of a project. Its behavior may depend on conditions that the prompt does not control. A reusable prompt can provide a useful interaction pattern. But is it sufficient to establish a reliable engineering process?

### 2\. The Limits of Carefully Written Instructions

Consider the technical-document revision task introduced earlier. The prompt can describe its requirements in considerable detail. It can distinguish between creating new content, revising existing content, and preparing approved content for publication. It can insist that no technical claims be invented, that previously accepted reasoning must be preserved, and that original illustrations must not be replaced with approximations. All of these instructions are useful. But several questions remain.

-   Does the assistant have access to the exact approved version of the article?
-   Can it distinguish the authoritative document from an earlier draft?
-   Are the original figures actually available?
-   Does the editing mechanism preserve elements that should remain unchanged?
-   Can the final result be compared with the original to establish what was modified?
-   And if an image is missing, does the assistant report the limitation or attempt to reconstruct something plausible?

These questions are not primarily about the quality of the prose used to formulate the prompt. They concern the availability and authority of sources, the capabilities of editing tools, the preservation of constraints, and the verification of transformations. The distinction becomes important:

> An instruction describing a constraint is not necessarily a mechanism capable of enforcing that constraint.

A language model may interpret an instruction to preserve a passage, but actual preservation is a property of the resulting artifact. If exact preservation matters, comparison against the approved source may provide stronger evidence than an assurance generated by the same model that performed the revision. This does not mean that text instructions are ineffective. It means that the effectiveness of an instruction and the guarantees required from an engineering workflow are different questions. We also need to distinguish the possible causes of failure.

1.  An unclear request may genuinely be improved through better prompting.
2.  An unavailable source requires a different remedy.
3.  An incorrect file transformation may require improvements to the tool or its integration.
4.  A missing verification step may require an explicit acceptance procedure.

These problems cannot all be resolved by rewriting the same instruction more carefully. The broader difficulty is that we sometimes ask language models to produce both an artifact and the assurance that the artifact satisfies our requirements. Yet the generation of a plausible explanation of compliance is not equivalent to independent evidence of compliance.

### 3\. Context Is More Than What Fits in the Context Window

One response to these limitations is to move from concentrating on individual prompts toward what is increasingly called context engineering. Instead of examining only the instruction, we examine the information made available to the model when it performs the task. This includes reference documents, retrieved knowledge, previous decisions, tools, repository content, execution results, and the current state of the work. This is a valuable development.

Research such as Lost in the Middle, by Liu and colleagues, has shown that having relevant information in a long context does not necessarily mean that a language model will use it equally effectively, regardless of where it appears. The results concern particular models and experimental settings, but they illustrate an important distinction between information availability and effective information use. Context engineering practices address this problem by considering what information should be selected, when it should be retrieved, how it should be structured, and which elements should remain available across successive interactions. However, I think we need to distinguish several properties that are sometimes grouped together under the term context.

-   Availability: Is the information accessible to the model?
-   Relevance: Is it the information needed for the current task?
-   Authority: Is it the source that should govern the result?
-   Currency: Does it represent the appropriate version or state?
-   Continuity: Can the collaboration recover this information reliably in a later session?

These properties are related, but they are not interchangeable.

-   A model may retrieve a relevant document that is no longer authoritative.
-   A conversation may contain an accurate description of a previous decision but not the latest approved implementation.
-   A project summary may provide useful orientation while omitting details necessary to reproduce a technical artifact exactly.
-   And a source may be correctly retrieved while its content remains untrusted as an instruction to the assistant.

This is why I would distinguish conversational continuity from persistent engineering knowledge.

A conversation can help reconstruct the reasoning behind an activity. But it should not automatically become the authority for the current state of a software system, a technical specification, or an approved publication.

In my own software engineering experimentation, I encountered precisely this distinction when a continuity document needed updating. The assistant did not have reliable access to the exact current version. Rather than reconstructing it from conversational recollections, I supplied the source document. The important point was not the sophistication of the prompt. It was the decision to restore the relationship between the proposed work and its authoritative reference.

Context becomes an engineering concern when we must establish not only what information the model can access, but what information it is entitled to rely upon.

This does not imply a strict separation between prompt engineering and context engineering. Prompts themselves may contain context, and context management includes decisions about which instructions to provide. The distinction is functional rather than absolute. It helps us recognize that improving an instruction and managing its informational dependencies are related but different engineering activities.

### 4\. The Fidelity Problem: When Plausibility Is Not Enough

One of the most interesting boundaries appears when an AI assistant is asked not to create something new, but to preserve or transform something that already exists. In generative tasks, novelty and reformulation may be desirable. In controlled transformation tasks, the same capabilities can become sources of unwanted variation.

Consider three operations that may look similar from the perspective of a language model.

-   Creating a new technical explanation requires factual accuracy, coherence, and appropriate presentation.
-   Revising an approved technical explanation also requires identifying what may change and what must remain invariant.
-   Transferring approved content into a publication format may require preserving the content entirely while modifying only its representation.

The operations differ not simply in their instructions, but in their acceptance criteria. This becomes particularly important when documents include diagrams, technical models, references, and captions. An illustration is not necessarily a decorative complement to the text. It may encode relationships that are essential to the reasoning. Replacing it with a visually plausible approximation may satisfy an aesthetic expectation while violating the requirement to preserve the original information. Likewise, a rewritten paragraph may remain fluent and technically plausible while altering a carefully established distinction.

The problem resembles difficulties encountered more generally in engineering information exchange. A transformation can preserve syntax while losing semantics. A structured representation can remain well formed while no longer expressing the intended relationships.

The engineering challenge is to identify which properties must survive the transformation.

Some of these properties can be formulated as explicit invariants: unchanged approved passages, preserved identifiers, maintained ordering of figures, or exact correspondence between references and their targets.

Others, such as the preservation of technical meaning or argumentative nuance, are more difficult to express as deterministic checks. The distinction matters. We should not confuse what can be verified mechanically with what still requires interpretation and engineering judgment. For some properties, deterministic comparison or validation tools can provide useful evidence.

For others, particularly semantic equivalence, architectural adequacy, or the preservation of an argument's meaning, automated checks may remain incomplete. Human review or additional domain-specific validation may be required. The result is not a simple division between unreliable AI and reliable conventional software. Both the generative transformation and the verification mechanism can be imperfect.

What matters is whether the collaboration makes the required properties explicit and provides credible ways to assess whether they have been preserved.

Figure 1 illustrates that reliable transformation depends on source authority, explicit preservation requirements, controlled operations, and evidence appropriate to the properties being assessed.

### 5\. Humans, Language Models, and Deterministic Tools Have Complementary Roles

Once we examine the entire collaboration, another question emerges.

> Which activities are best delegated to the language model, which should be performed by conventional tools, and which require human judgment or authorization?

Language models are useful for interpreting ambiguous requests, exploring alternatives, identifying possible dependencies, drafting explanations, proposing transformations, and helping investigate unexpected results. Their flexibility is particularly valuable when the work cannot be fully specified in advance.

Deterministic tools offer different capabilities. They can compare files, validate structured formats, check references, execute tests, inspect repository states, enforce access permissions, or verify defined properties of produced artifacts. Where a property is sufficiently formalized, these mechanisms can provide evidence that does not depend solely on the model's description of its work. But deterministic execution is not synonymous with correctness. A verification program can contain errors. A test can examine the wrong property. A successful build can produce an artifact that does not behave as intended.

In my BPMNSM experimentation, one verification campaign illustrated this distinction. Six application builds had succeeded, while a checking tool recognized only two of the expected artifacts. Further investigation showed that the remaining artifacts existed. The checker was not searching all the relevant output locations correctly. The evidence did not support the conclusion that four builds had failed. It supported a different conclusion: the verification instrument did not correctly represent the actual build process.

The episode was not a failure of prompting alone, nor proof that automated verification is unreliable. It demonstrated why verification mechanisms must themselves be treated as engineering objects, with assumptions that can be inspected and challenged. This creates an important division of responsibilities.

-   A language model can propose a test.
-   A tool can execute it.
-   The observed result can establish a limited property under defined conditions.
-   And an authorized decision-maker can determine whether that evidence is sufficient for the next engineering step.

These roles may be distributed differently depending on the tools, the degree of autonomy granted, and the risks involved.

Agentic systems can include scoped permissions, approval gates, independent tests, and automated verification procedures. Human supervision does not necessarily require manual execution of every operation. Equally, keeping a human involved does not automatically guarantee that the resulting decisions are correct.

> The real question is how responsibilities and controls are organized.

-   Research such as ReAct explores interactions in which language models combine reasoning-related outputs with actions and observations from external tools.
-   Frameworks such as DSPy demonstrate that some aspects of LLM interactions can be expressed programmatically and optimized against defined metrics.

These approaches suggest that the boundary between prompt design and system design is already becoming less clear. However, connecting a model to tools does not automatically make the resulting process trustworthy. The architecture must still establish which observations count as evidence, which operations are permitted, and how consequential decisions are made.

### 6\. From Prompt Patterns to Collaboration Patterns?

Prompt pattern catalogs provide an interesting precedent. They make recurring interaction problems explicit and propose reusable strategies for addressing them. But suppose the recurring problem cannot be solved through prompting alone. Suppose success depends on obtaining the right source version, selecting an appropriate tool, restricting the scope of a transformation, checking particular properties, and recording what has actually been established.

What, then, should we reuse? Perhaps not only the prompt. We might also reuse a description of the collaboration arrangement needed to conduct the activity. Such a pattern would not have to prescribe a particular LLM, application, or deployment technology. It could instead identify:

-   The engineering problem and the conditions under which the pattern applies.
-   The authoritative inputs and the properties that must remain invariant.
-   The contributions expected from human participants, language models, and other tools.
-   The operations that may be delegated and the boundaries that constrain them.
-   The evidence required to qualify the result.
-   The information that must persist after the interaction.

A document-preserving transformation and a software-modification workflow might share some principles while requiring very different verification mechanisms. In the first case, source identity, content preservation, and correspondence between text and illustrations may dominate. In the second, architectural constraints, executable behavior, regression risks, and repository state may be more important.

The transferable element would not necessarily be the detailed procedure. It might be the way responsibilities, information dependencies, and acceptance conditions are made explicit. However, this proposal raises an immediate difficulty.

> How do we know that we have identified a reusable pattern rather than merely documented one successful local arrangement?

Evaluating such patterns would require looking beyond whether a particular interaction succeeded. We would need to examine whether the same arrangement preserves the intended properties across different tasks, models, tools, and project configurations—and at what cost. The relevant evidence might include detected errors, unnoticed deviations, recovery after interrupted work, required human interventions, and the effort devoted to verification. A successful example can suggest a useful pattern. Demonstrating its effectiveness and transferability is a different undertaking. A pattern that works in one project may depend on implicit knowledge, tool-specific behavior, or the experience of the person conducting the work. Its apparent effectiveness may disappear when the model, environment, artifacts, or level of human expertise changes.

There is also a cost.Source management, checkpoints, traceability, and verification all consume resources. An arrangement that provides excellent control may be unnecessarily expensive for a low-risk exploratory task. Conversely, an extremely lightweight arrangement may become inadequate when errors propagate through multiple transformations or affect other contributors.

Reusability therefore requires more than documenting a successful interaction. It requires understanding the conditions under which its mechanisms remain useful, and the conditions under which they do not.

This is where the analogy with software design patterns becomes particularly interesting. A design pattern is not a universal prescription. It represents a solution to a recurring problem within a context, with consequences and tradeoffs.

Could a similar approach help us capitalize what we learn about human–AI collaboration?

That is a hypothesis worth investigating, not yet a demonstrated methodology. It also raises the possibility of describing collaboration patterns at different levels of abstraction. Some might focus on obtaining and validating authoritative sources. Others might concern bounded delegation, controlled transformations, verification workflows, or continuity between sessions. Their combination could be useful, provided it remains understandable and appropriate to the engineering activity.

But composition introduces additional dependencies.

A source-retrieval mechanism can provide the wrong document. A transformation tool may modify unintended elements. A verifier may fail to detect a problem. A handover summary may omit an important limitation. The correctness of the overall activity cannot simply be inferred from the apparent quality of its individual components. This is precisely why I think the architecture of the collaboration deserves attention. Not as an additional procedural layer imposed on every AI interaction, but as an engineering object whose structure, interfaces, dependencies, and limitations can be examined.

In the figure 2, a proposed pattern describes the problem, applicability conditions, authoritative sources, roles, tools, verification mechanisms, persistent knowledge, and tradeoffs—not merely a reusable prompt.

### 7\. What Are We Actually Engineering?

Prompt engineering remains valuable because instructions matter. Context engineering adds another dimension because the information available to a model, its selection, and its organization matter too. But extended AI-assisted engineering introduces further dependencies. A result may need to preserve existing information, interact with real tools, satisfy technical constraints, survive multiple sessions, and support decisions whose consequences extend beyond the conversation. Under these conditions, the individual prompt is only one component of the activity.

This does not mean that every interaction needs a sophisticated architecture.

A clear instruction may be entirely sufficient when the task is limited, the result is easy to inspect, and the consequences of error are minor. The need for additional structure grows when artifacts must remain consistent across transformations, when several participants or tools contribute, when work extends over time, or when claims require independent evidence. My experimentation suggests that these concerns deserve to be examined together. It does not establish that any particular collaboration architecture is universally superior. Nor do we yet have sufficient comparative evidence to quantify the benefits and costs of systematically adopting more elaborate arrangements. That remains an important limitation.

What I find promising is the possibility of moving from isolated techniques toward reusable engineering knowledge about the organization of human–AI work. Not simply collections of effective prompts, but patterns describing how sources, models, tools, responsibilities, and verification mechanisms can be combined under identifiable conditions. The challenge would then be to evaluate these patterns as engineering propositions rather than accept them as procedural conventions.

-   Do they improve the fidelity of transformations?
-   Do they help detect errors that would otherwise remain unnoticed?
-   Do they preserve knowledge and control when tools or models change?
-   Can they be transferred between activities without reproducing unnecessary complexity?
-   And are the improvements worth the cost?

Perhaps the question is no longer only how to formulate better instructions for AI.

It is also how to design, evaluate, and improve the conditions under which people and AI systems can produce engineering results together.

Whether this becomes a genuinely reusable engineering discipline remains an open question. But it is one that seems increasingly worth investigating.

### References

1.  White, J., et al. (2023). A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT. [https://arxiv.org/abs/2302.11382](https://www.linkedin.com/redir/redirect?url=https%3A%2F%2Farxiv%2Eorg%2Fabs%2F2302%2E11382&urlhash=gZEz&trk=article-ssr-frontend-pulse_little-text-block)
2.  Sahoo, P., et al. (2024; revised 2025). A Systematic Survey of Prompt Engineering in Large Language Models: Techniques and Applications. [https://arxiv.org/abs/2402.07927](https://www.linkedin.com/redir/redirect?url=https%3A%2F%2Farxiv%2Eorg%2Fabs%2F2402%2E07927&urlhash=iCnr&trk=article-ssr-frontend-pulse_little-text-block)
3.  Liu, N. F., et al. (2024). Lost in the Middle: How Language Models Use Long Contexts. Transactions of the Association for Computational Linguistics. [https://aclanthology.org/2024.tacl-1.9/](https://www.linkedin.com/redir/redirect?url=https%3A%2F%2Faclanthology%2Eorg%2F2024%2Etacl-1%2E9%2F&urlhash=xx9Q&trk=article-ssr-frontend-pulse_little-text-block)
4.  Anthropic (2025). Effective Context Engineering for AI Agents. [https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents](https://www.linkedin.com/redir/redirect?url=https%3A%2F%2Fwww%2Eanthropic%2Ecom%2Fengineering%2Feffective-context-engineering-for-ai-agents&urlhash=wfpc&trk=article-ssr-frontend-pulse_little-text-block)
5.  Khattab, O., et al. (2024). DSPy: Compiling Declarative Language Model Calls into State-of-the-Art Pipelines. ICLR 2024. [https://proceedings.iclr.cc/paper\_files/paper/2024/hash/f1cf02ce09757f57c3b93c0db83181e0-Abstract-Conference.html](https://www.linkedin.com/redir/redirect?url=https%3A%2F%2Fproceedings%2Eiclr%2Ecc%2Fpaper_files%2Fpaper%2F2024%2Fhash%2Ff1cf02ce09757f57c3b93c0db83181e0-Abstract-Conference%2Ehtml&urlhash=OXCr&trk=article-ssr-frontend-pulse_little-text-block)
6.  Yao, S., et al. (2023). ReAct: Synergizing Reasoning and Acting in Language Models. ICLR 2023. [https://arxiv.org/abs/2210.03629](https://www.linkedin.com/redir/redirect?url=https%3A%2F%2Farxiv%2Eorg%2Fabs%2F2210%2E03629&urlhash=wUct&trk=article-ssr-frontend-pulse_little-text-block)
7.  OWASP GenAI Security Project (2025). LLM01: Prompt Injection. [https://genai.owasp.org/llmrisk/llm01-prompt-injection/](https://www.linkedin.com/redir/redirect?url=https%3A%2F%2Fgenai%2Eowasp%2Eorg%2Fllmrisk%2Fllm01-prompt-injection%2F&urlhash=gmYv&trk=article-ssr-frontend-pulse_little-text-block)
