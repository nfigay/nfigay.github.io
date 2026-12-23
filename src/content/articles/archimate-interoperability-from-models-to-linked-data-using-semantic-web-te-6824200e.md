---
title: "ArchiMate Interoperability: from models to linked data using semantic web technologies?"
sourceUrl: "https://www.linkedin.com/pulse/archimate-from-models-linked-data-using-semantic-web-dr-nicolas-figay/"
source: linkedin
status: imported
language: original
---
This is the first article of a series about ArchiMate Interoperability, which includes:

1.  [Potential issues illustrated with practical cases with Archi, EA, Modelio](https://www.linkedin.com/pulse/we-able-exchange-archimate-models-physical-breakdown-dr-nicolas-figay/)
2.  From models to linked linked data using semantic web technologies? (this article)
3.  [What do we learn from exchange format schemas study?](https://www.linkedin.com/pulse/archimate-interoperability-what-do-we-learn-from-exchange-figay/)

Don't hesitate sharing you comments, knowledge, viewpoints and experience/best practices on the topic. If you think this article creates value, don't hesitate to share it and like it. And don't hesitate reflecting my skills on my [LinkedIn profile](https://www.linkedin.com/in/nfigay/) if you think it is appropriate :)

## Introduction

> This article is a draft, which will be improved iteratively in the coming days

I wrote two different articles the last months.

One is about the efforts required for deriving an ontology in OWL from the ArchiMate specifications, the difficulties we can face, in particular when willing to capture the constraints related to the ArchiMate relationships, and the advantage related to associated advanced visualization or reasoning engines for logical validation or automated reification, e.g. automated creation of links derived from what is explicitly captured in models and from some logical rules we can associate to the language.

A second one is about assessing the maturity in terms of interoperability of the ArchiMate digital business ecosystem, proposing an approach for testing the conformance of tools in terms of producing ArchiMate models and exchanging them using the Open Group's Open Format for exchange of ArchiMate models. This format is based on XML technologies, and the structure of the proposed schemas adds some complementary constraints on the definition of an ArchiMate model, which are not necessarily included in the document specifying the language (e.g. organization section of the exchange file, describing how the model is structured, allowing to interchange folder or package structures used by different ArchiMate modeling tools or model repositories).

Dealing with interoperability testing, the following question arose: what is willing to take advantage of linked data and semantic technologies for aggregating models and providing the foundation for Enterprise Navigation Systems?

It is not a problem of model interchange between applications, but the ability to publish the model and to aggregate them, in a way they can be explored, consolidated and visualized using advanced technologies.

This article describes the adopted approach and provides some return on experience.

## Adopted approach: from Open Format in XML to OWL

First the idea is to write a transformation from XML data structured according to the schemas in XML Schema of the ArchiMate open exchange format to OWL, with as syntax RDF-XML. A good candidate for that is XSL Transformation.

A set of nested templates is to be produced for capturing all the relevant informations in the model, including the structural one or those related to views and viewpoints.







For taking advantage of the interoperability testing, test data set can be used for testing the transformation. Also, it corresponds to some potential cases for digital continuity, as illustrated by the following view.



## Return on experience: the lessons learnt

1.  Transformations in XSLT in sometimes difficult to write, due to some difficulties with namespaces of the language and of the models (often resulting in annotation properties in place of properties) or with performance of the script leading to some crashes and due to not optimized templates
2.  The reasoning engine is to be carefully selected and assessed.
3.  The formalization of ArchiMate in OWL should be tuned for inferencing on large data sets
4.  Advanced visualization technics should be used which can deal with huge data volume

## Conclusion

The adopted approach, consisting to translate ArchiMate model from the open exchange format in XML to OWL, using XSL Transformation, can be problematic with huge models and more efficient transformation technics should be used in order to perform the same transformation. The way ArchiMate and the exchange format are structured implies to capture ArchiMate with a set of classes for entities and a set of classes for relationships, and to support reification through definition of object properties from which the links between model elements other than relationships can be inferred. From experience, the most appropriate freely available reasoning engines are Pellet and Fact++. But when dealing with big data sets, the performance becomes problematic.

Different ways are to be explored for solving it:

-   Adopting large triple stores based on RDF and supporting inferencing based on alternative approaches
-   Adapting the process in order to take advantage of the restricted capabilities of the used technologies

It will be explored in future articles.

Don't hesitate to share your ideas and experiences.
