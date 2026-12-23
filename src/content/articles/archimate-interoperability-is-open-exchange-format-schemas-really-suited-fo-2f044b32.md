---
title: "ArchiMate Interoperability: is Open Exchange Format schemas really suited for Interoperability ?"
sourceUrl: "https://www.linkedin.com/pulse/archimate-interoperability-what-do-we-learn-from-exchange-figay/"
source: linkedin
status: imported
language: original
---
This is the third article of a series about ArchiMate Interoperability, which includes:

1.  [Potential issues illustrated with practical cases with Archi, EA, Modelio](https://www.linkedin.com/pulse/we-able-exchange-archimate-models-physical-breakdown-dr-nicolas-figay/)
2.  [From models to linked data using semantic web technologies?](https://www.linkedin.com/pulse/archimate-from-models-linked-data-using-semantic-web-dr-nicolas-figay/?published=t)
3.  What do we learn from exchange format schema study? (this article)

Don't hesitate sharing you comments, knowledge, viewpoints and experience/best practices on the topic. If you think this article creates value, don't hesitate to share it and like it. And don't hesitate reflecting my skills on my [LinkedIn profile](https://www.linkedin.com/in/nfigay/) if you think it is appropriate :)

## Introduction

In the article about "[Potential issues illustrated with practical cases with Archi, EA, Modelio](https://www.linkedin.com/pulse/we-able-exchange-archimate-models-physical-breakdown-dr-nicolas-figay/)", a practical approach for assessing interoperability required for digital continuity within the ArchiMate digital business ecosystem was proposed, starting from concrete examples and interoperability issues discovered from the practice. A set of test cases and associated models have been produced allowing testing solutions and preventing to encounter these issues, with a draft approach for producing these testing models. Several kinds of issues were described, in order to illustrate what can prevent achieving interoperability. The approach was more a "black box" approach, considering mainly what happens before and after the import/export sequences. The schema provided with the Open Exchange Format for ArchiMate were not studied and the XML technologies were not exploited with what they can bring.

This article is providing such an analysis and relates it to some encountered interoperability issues, such as the first issue exemple, the non preservation of physical breakdown of a model, with new lessons learnt and enrichment of the initial proposed draft approach, with extended set of requirements to be considered by the ArchiMate community if willing to address the identified issues.

The different sections of the article are:

-   Used XML schema constructs
-   Some issues with the ArchiMate exchange schema
-   Comparison between exchange schema and Archi Serialization schema
-   Impacts within the application landscape and for digital continuity

## Used XML schema constructs

### XML simple element and attributes

**A simple element is an XML element that can contain only text. It cannot contain any other elements or attributes.**

However, the "only text" restriction is quite misleading. The text can be of many different types. It can be one of the types included in the XML Schema definition (Boolean, string, date, etc.), or it can be a custom type that you can define yourself.

You can also add restrictions (facets) to a data type in order to limit its content, or you can require the data to match a specific pattern.

<xs:element name="xxx" type="yyy"/> 

XML Schema has a lot of built-in data types, which are also those available for OWL Data type properties.

ArchiMate XSD defines several simple elements, using some of these data types. It should be considered accordingly when deriving an OWL file from the XSD: positiveInteger, token, string, nonNegativeInteger.

It should not be confuse with ID and IDREF which are about identification and references to the identifier.

**All attributes are declared as simple types**.

Simple elements cannot have attributes. If an element has attributes, it is considered to be of a complex type. But the attribute itself is always declared as a simple type.

The syntax for defining an attribute is:

<xs:attribute name="xxx" type="yyy"/> 

**Example**

Here is an XML element with an attribute: <lastname lang="EN">Smith</lastname> 

And here is the corresponding attribute definition: <xs:attribute name="lang" type="xs:string"/> 

They can be optional or required, and default or fixed values can be defined by the schema.

### Restrictions and facets

Restrictions are used to define acceptable values for XML elements or attributes. Restrictions on XML elements are called facets. Several restrictions are defined in the ArchiMate schema.

A complex element contains other elements and/or attributes. A complex element is an XML element that contains other elements and/or attributes.

### Group indicators - Element groups

Group indicators are used to define related sets of elements.

Element groups are defined with the group declaration, like this:

<xs:group name="groupname"> ... </xs:group> 

You must define an all, choice, or sequence element inside the group declaration. The following example defines a group named "persongroup", that defines a group of elements that must occur in an exact sequence:

After you have defined a group, you can reference it in another definition, like this:

> So the mechanism is a way to “factorize” a set of element definitions we can reuse in different types defined by complex elements.

Attribute groups are defined with the attributeGroup declaration, like this:

<xs:attributeGroup name="groupname"> ... </xs:attributeGroup>

The following example defines an attribute group named "personattrgroup":

After you have defined an attribute group, you can reference it in another definition, like this:

### Constructs found in the ArchiMate Exchange XML schema

The following picture describes all the constructs used in the Open Exchange Format, grouped by schema with a given color per schema.

The complex types in the model schema are including the modeling constructs of the ArchiMate 3 language, but also some more generic abstract concepts (e.g. ElementType, RelationshipType) or concepts which are not part of the language, but required for modeling tools (e.g. ModelType, PropertyType...) which we can find at the modeling interface level.

It includes also Organizations, Organization and Item types, which are used for structuring the model and are related to the physical breakdown of the model as described in the first article of the series.

For views, we have all the constructs for defining viewpoints, with allowed elements and allowed relationships, plus concepts coming from ISO42010 for Architecture frameworks and Architecture Description Languages (stakeholder, concern, purpose, viewpoint, view ...).

For diagrams, we have all the visual constructs constituting a diagram, such as node, connection or line, plus associated properties (color, coordinates, sizes).

We don't necessarily retrieve all the abstract concepts described in the language specification (to be checked as the formal mapping isn't provided). So an OWL representation derived from the schema could be different than a OWL representation derived from the language specification.

## Some issues with the ArchiMate exchange schema

In order taking advantage of the schema and of associated technologies, in particular for validating parsers, I've been using XMLSpy2016. It means that creating a test file or obtaining an exported model with the open format it is possible to validate the content of the model according to the schema.

For this, an update testing infrastructure was provided, described by the following ArchiMate view:

However, such validation was not possible due to some errors identified by XMLSpy in the XML schema, as reflected in the following figure.

There is a problem with the redefinition of model structure with the diagrams and views XSD files. It prevents to use XMLSpy as a validating parser for exchanged files, and then checking that the tool export are properly implemented. After investigation, the cause is having at the same time inclusion and redefinition of the the same schema. Removing the inclusion and pointing the location on the modified schema solves this issue with XSD validation using XMLSpy. A potential issue come from an XML mechanism which should allow performing the validating parsing with previous version of the XML schema language, which will ignore the redefinition and then will require having the inclusion. A question here: why not having a single schema without redefinition but optional parts? There is probably a reason but I didn't find them.

When corrected, performing a validating parsing indicates that some rules imposed by the schema are not respected. E.g. providing a not defined xsi:type will be indicated, such as "Ressource" in place of "Resource", or missing section, or IDREF with corresponding ID, etc. It should be pointed out that validating parsing with the exchange schema doesn't indicate that non allowed relationships between some kinds of elements exist (I applied the validating parsing to test model "Model003" from the post related to testing).

> Exchange schema doesn't constraint only allowed relationships as specified by ArchiMate!

Also, analyzing the ArchiMate exchange XML schema, some implicit requirements about ArchiMate modeling are implied by the schema, which are not necessarily mentioned in the language specification, and which have some impact on interoperability. It is the subject of the next chapters.

## Comparison between exchange schema and Archi Serialization Schema

Here, I captured visually the physical structure of XML format as defined by the schema.

I made the same exercise with the serialization XML files for Archi (ArchiMate extension).

The important points to notice are the following:

1.  Archi doesn’t come with an XML schema for serialized files, as it is a specific XML file under the control of Archi instances.
2.  Description of viewpoints are not saved in this files, they are hardcoded in the application, so it is not possible to change them without changing the code.
3.  Model elements (Elements and Relationships) are included in the organization, and not referenced from the organization.
4.  The top level structure can’t be changed but sub-folder can be created within the invariant top structure.

_Note: colors, notes and links to views are not included. It will be studied in another article._

Comparing the two structures, two important points are to be noticed.

1- The description of viewpoints is not included in the Archi files, as supported viewpoints are those of the specification and they are hard-coded in the application. As a consequence, definition of viewpoints other than those indicated in the specifications can’t be exchanged. The Exchange format support exchange of viewpoints definition with the definition of set of allowed relationships and elements. It also supports definition of purpose, stakeholders, etc. as required by Architecture Framework ISO standard ArchiMate complies with.

2- With Archi, model elements are nested in the model organization, with an invariant top structure imposed by Archi and based on ArchiMate layers. For the exchange, it is possible to capture several independent organizations, and the model elements are not nested in the organizations but references by dedicated items. Not constraints are put on the top level of the organizations, it means that nothing prevents it to be defined by a tool supporting modeling in ArchiMate, or even by the architects using the tool (not the case for Archi).

## Impacts within the application landscape and for digital continuity

Considering the comparison made in the previous chapter, it appears that the Open Exchange format supports should make possible all the exchange scenarios implying tools:

-   Using model organization for structuring the serialization, eventually imposing a top level organization (e.g. Archi)
-   Proposing several model organizations, which can be eventually defined by users of the tool according to a shared and agreed method

It can also explain the interoperability issue related to non preservation of the physical breakdown of the model. At this stage, I think the following assertions are true , even if some formal demonstration is needed:

-   Tools mixing organization of the model with structure of the serialization files can’t import in general models where organization of the model is not mixed with the physical structure of the serialization. 
-   Specific mappings are to be made, not necessarily versioned software product to versioned software products, but application used in context to application used in context (as organization is defined by users), except if some neutral conventions exist within the community of users. 
-   Both Archi Folders or UML package defining a physical breakdown of a model, they can’t consequently be used for defining several model organizations containing items referencing the model elements

Let’s note that similar problem exists with file management systems structure in folders, which prevents or make it difficult to deal with multiple file organizations. It is usually not the case with Enterprise portals which propose logical views on documents or web content, or in some Linux distribution proposing different file managers where folder structure is not used for partitioning the files.

Going deeper in the analysis, we can consider that:

1.  With the Open Format, viewpoints definition, with allowed elements and relationships, can be included in the exchange file, other than those proposed by the ArchiMate specifications
2.  Also, several logical organizations, with nested items, can be defined, item leaves being references to model elements and relationships
3.  Such logical organization and specific viewpoints can be defined by the users, through shared method and tools, are supported by the exchange format.
4.  It suggests that modeling and management systems supporting Archi should support viewpoints and organizations definitions, so that it should be a function realized by these tools. It not the case, they should be able to import Archi Model import/export including these definitions.

But at this time, it is not the case for Archi, for with a predefined logical structure implied by the physical structure of file serialization, and no serialized logical organizations and viewpoint definitions (all is hard coded in the software).

It still remains the same for several tools in the market at this stage.

But the last version of ArchiMate language specifications and the fact that viewpoints are only indicative seems to suggest that definition of viewpoints should not be part of the language. It is however required to define them and share their definition for supporting interoperability.

Should it be done by Open Group? Should it be defined by Software vendors? Should it be defined by methods and tools, when defining practices? 

For a real maturity of the community, emergence of some best practices and pre-defined default set of viewpoints should however made available and associated to Enterprise Modeling related methodology, being used by the different kind of involved architects, users or operational managers. We can consider the following:

1.  For organizations, defining, displaying, importing functions are expected. Displaying means to be able to use one organization for displaying the model content (elements, relationships, views), with an interactive interface, with eventually ability to create model content from this interface 
2.  For viewpoints, defining, displaying, using function are expected. Using means being able to attach it to a view and be supported for creating/validating the view according to the viewpoint

## Conclusion

After describing XML schema constructs and how they are used for producing ArchiMate exchange format schema, potential usage for validating parsing included in the testing approach was described, with unfortunately some issue with the provided schema, which appeared as not valid with XMLSpy. Then the XML document structured implied by schema or identified from analysis was performed for the open exchange format and for Archi serialization. From the analysis, it appears that two important differences are related to the way we should deal with organization of the model (corresponds to the physical breakdown of a model in the first article of the series) and with the ability to define viewpoints others than those proposed by the specification.

It has an important impact when dealing with digital continuity and interoperability, as both organisation of the models and viewpoints can be defined by tool providers or by users shared best practices to be defined by methods and tools. It means that interoperability is to be managed not only at the technical (ArchiMate) layer, but also at application layer, for which some services for managing organization and viewpoints are implied by the interchange format definition, and at the business layer where we can have to deal with heterogeneous practices. As already identified in some other communities such as ASD through the Strategic Standardization Group (http://www.asd-ssg.org), interoperability implies set up of implementer forum groups, with a strong involvement of the users in order to defined a shared set of business cases for collaboration. It also highlights what was identified a long time ago by the Enterprise Application Interoperability research community (Cf. ATHENA project and the extension of the ATHENA framework proposed called the Federated Interoperability Framework):

1.  Interoperability is to be addressed simultaneously at Business, Applicative and Technical layers
2.  Open standards, such as ArchiMate for EA, are key enablers for such interoperability. But they have to be specified accurately with a strong focus on testability in order to ensure effective and continuous interoperability at an acceptable cost.
3.  We should unleashed some breaks for interoperability, in particular the technological silos.

For the third point, let's consider that the exchange format if defined with XML and XML schema. But what if we are using another technologies, for data exchange, data sharing or data linking.

The third article of the series will explore how an ontology supporting data federation in OWL can be derived from the XML schema, and how it should allow taking advantage of associated technologies such as logical validation and automated creation of links using reasoning engines (called reification). The article aims at being didactic, and explaining advantage and limitations of the technology, and how we can address such limitations in order to create value and address an alternative way digital continuity.

Let's follow and react, commenting for questions or for sharing your experiences.

Don't hesitate to like or to share if you think this article brings value.
