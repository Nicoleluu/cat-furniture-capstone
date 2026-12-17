# KITKIT: Spatially Adaptive Cat Furniture
### A room-informed configurator for shared human–cat homes

**[Read the project website](https://nicoleluu.github.io/cat-furniture-capstone/)**

**Nicole Lu · Columbia GSAPP · Computational Design Practices · Fall 2026**

*Capstone research documentation · Colloquium 2 / Review 3: Propose.*

![Three furniture configurations within the same corner constraints](assets/corner-configurations.png)

*Digital configuration study: an earlier arrangement and two corner variants. Red curves visualize sampled movement paths; they are geometric approximations, not observed cat trajectories. The column diameter is assumed.*

## A. Project Brief

KITKIT proposes a spatially adaptive cat furniture configurator that translates room geometry and feline activity needs into furniture configurations for underused spaces while preserving human circulation.

**Research question:** How can a computational workflow negotiate between available domestic space, human circulation, and the spatial needs of an individual cat?

## B. Project Description

A cat tree may fit within a room’s dimensions while still blocking a route, facing its entrance toward an obstacle, or offering platforms that do not connect into a usable sequence. This project treats cat furniture as part of a shared domestic environment. It asks how the relationship between a room, its occupants, and a modular furniture system can become explicit and adjustable during design.

The proposed workflow begins with a room scan, identifies potential placement areas, and develops furniture configurations through a library of parametric elements and spatial rules. A person would review the scan, select a zone, describe their cat’s needs, and compare configurations before making adjustments. The work operates across three scales: the room and its circulation, the arrangement of furniture modules, and the surfaces, openings, and cavities within each module.

The current proof of concept consists of separate zoning and Grasshopper experiments. These demonstrate parts of the proposed workflow, rather than a completed consumer application. The next stage is to connect these parts, calibrate their assumptions, and evaluate physical prototypes.

## C. Computational Methods

The project combines geometric reasoning, parametric modeling, and graph-based relationships. In the zoning experiment, room geometry is projected onto a floor plane. Object footprints, wall clearances, possible door swings, and uncertain scan regions become explicit exclusion areas. A grid-based path search establishes assumed human access routes; changing the reserved route width reveals how circulation assumptions affect the remaining placement areas.

Furniture is generated from parameters rather than scaled as a finished model. Separate experiments represent panel thickness, internal cavities, entrances, and parent–child assembly relationships. Contact checks test whether a component connects to its assigned support and ultimately to the ground. Sampled surface and movement checks investigate whether candidate destinations can be reached without modeled obstruction. The site generator evaluates a limited set of authored configuration rules against corner constraints.

This approach makes rejected conditions and design assumptions inspectable. It does not currently optimize every possible configuration or automatically connect the room scan to the Grasshopper generator.

## D. Design Methods

KITKIT follows a **problem-solving** approach and an **infrastructural / tool-making** form of practice, as identified in the course practice table. The design problem is how cat furniture can accommodate feline activities within constrained domestic spaces while preserving human circulation. Rather than resolving this through one fixed furniture object, the project develops an adaptable design system: a parametric element kit, assembly rules, spatial constraints, and checks that can be reused across configurations.

**Generating / predicting** describes producing candidate configurations and anticipating their geometric fit and route connectivity under explicit assumptions. **Mapping / analysing** describes translating room scans into structured geometry, identifying obstacles and circulation, and examining candidate placement zones. **Tool-making / automating** describes encoding these operations into a configurator that supports adjustment, regeneration, and comparison. The current experiments automate portions of geometry generation and checking; the integrated interface and ranking remain under development. This practice makes design decisions inspectable and revisable by owners, designers, and makers. Physical prototyping and observations of use will test whether the encoded assumptions support the intended activities.

## E. System Diagram

```mermaid
flowchart LR
    A[Room scan + human routes] --> B[Candidate placement zones]
    B -. Planned integration .-> C[Selected site + cat requirements + module library]
    C --> D[Generate and check configurations]
    D --> E[Compare and adjust furniture]
    E --> D
    E -. Next stage .-> F[Build and observe]
```

*The diagram summarizes the proposed workflow. Zoning and furniture generation currently run as separate experiments; the transfer between them and individual cat calibration remain to be completed.*

## F. Precedents

### IKEA — predefined furniture systems and domestic pet products

[IKEA’s UTSÅDD collection](https://www.ikea.com/global/en/stories/design/utsadd-pet-collection-240321/) organizes pet products around eating, sleeping, playing, and hiding. It is relevant to KITKIT because it treats pet furniture as part of everyday domestic life. The project’s market-research slide also identifies the limits of customization within predefined product systems. KITKIT investigates a different starting point: using room geometry and circulation constraints to generate and check alternative furniture configurations. This is a comparison of design approaches, not a claim about every IKEA product or planning tool.

### Pickawood — made-to-measure configuration

[Pickawood’s furniture configurator](https://www.pickawood.com/eu/configurator) lets customers specify dimensions and select features within furniture categories. It provides a precedent for translating adjustable parameters into a comprehensible customer-facing design process. KITKIT extends this configurator approach toward feline activity requirements, room-derived placement constraints, and relationships among multiple furniture elements. Its intended contribution is to help formulate and compare configurations for a setting, alongside dimensional customization.

### Etsy custom furniture — maker-mediated personalization

A representative example is [PetsoOriginalStore’s custom-size cat house](https://www.etsy.com/listing/1387452260/modern-cat-house-with-changeable), whose listing invites customers to send desired dimensions for an individual-size order. This offers a precedent for adapting fabrication to a particular customer. KITKIT addresses an earlier decision in that process: helping a person identify suitable space, explore configurations, and understand checks before specifying the furniture they want made. This listing illustrates a custom-order workflow; it does not represent all Etsy sellers or imply that makers cannot offer design advice.

Together, these precedents frame three approaches—predefined products, parametric customization, and maker-led custom orders. KITKIT investigates how spatial analysis and feline activity requirements can inform the configuration process itself. Environmental and technical research is documented separately in [the bibliography](docs/bibliography.md).

## G. Sequence of Steps / Storyboard

![KITKIT six-step user journey from the final-review Figma deck](assets/storyboard.png)

*Existing USER JOURNEY slide from the [final-review deck](https://www.figma.com/deck/Y3CMcFbqJuewkejhJFV0bh), slide 7. These conceptual interface and scenario illustrations communicate the intended experience; they do not document a fully implemented application. The original slide’s progress labels are retained. Ranking and AR remain proposed in the deck’s system-architecture note.*

**Audience:** people sharing space with indoor cats, with designers or makers supporting customization and fabrication. The proposed experience is a guided interface that combines a room plan, placement zones, adjustable 3D furniture candidates, and check results. The current prototypes use separate Python and Grasshopper tools; the integrated interface is not yet built.

| Step | Person’s action | System response | Current status |
| --- | --- | --- | --- |
| 1. Scan | Capture the room and check missing or inaccurate geometry. | Produce a room representation. | RoomPlan-based input used in the zoning experiment. |
| 2. Confirm space | Mark important routes, uncertain areas, and a preferred location. | Display candidate placement zones under selected assumptions. | Python zoning prototype; room-specific setup is manual. |
| 3. Set needs and limits | Record cat size, mobility, preferences, and keep-clear areas. | Translate the inputs into design requirements. | Proposed; individual calibration remains open. |
| 4. Review ranked options | Compare the system’s suggested furniture arrangements. | Display alternatives and their evaluation. | Candidate generation demonstrated; ranking proposed. |
| 5. Adjust | Change a module, relationship, or site parameter. | Regenerate geometry and report implemented checks. | Demonstrated within the Grasshopper experiments. |
| 6. Preview with AR | View the selected configuration at room scale. | Place the design in a live camera view. | Proposed integration; the storyboard illustrates the intended preview. |

## H. Proof of Concept

### 01 — Finding space in a scanned room

![Candidate areas and reserved circulation in the zoning experiment](assets/zoning.png)

The zoning experiment uses a recorded room scan with 22 object footprints. It reserves walls, possible door sweeps, uncertain areas, and assumed access routes before identifying candidate zones. The default scenario reserves a 60 cm-wide circulation band. This is an experimental input, not an accessibility or building-code claim.

![Eight zoning scenarios comparing footprint corrections and circulation widths](assets/zoning-sensitivity.png)

Eight scenarios compare footprint settings and circulation widths of 40, 60, 70, and 100 cm. A 2.5 cm routing grid favors greater clearance. Candidate regions must accommodate a 30 cm-diameter geometric probe and retain at least 0.12 m² of area. These values are adjustable research settings. A candidate’s bounding rectangle does not prove that a rectangular furniture unit fits inside it.

**What this establishes:** placement space changes when scan interpretation and human-use assumptions change. **Open issue:** routes and door operation still require on-site verification; the plan does not represent all three-dimensional opportunities or unrecorded objects.

### 02 — Making modules editable

![Grasshopper panel-shell definition](assets/panel-definition.png)

The panel-shell prototype generates box, triangular-prism, and regular-pentagonal-prism families. It separates boards, cavities, and entrance geometry. Front and back ends can be open, closed, or fitted with an entrance. The nominal panel thickness is 19.05 mm; thickness is constructed along panel normals, including sloped sides.

The existing [panel-shell validation record](evidence/panel-shell-validation.json) documents the geometric checks from that development stage. Nominal miter joints describe geometry; fabrication and connection details remain unresolved.

### 03 — Editing an assembly

![Grasshopper variable kit editor](assets/kit-editor.png)

The kit editor represents each component by an ID, enabled state, shape, dimensions, orientation, and parent. A parent’s position affects its descendants. The editor checks duplicate IDs, missing parents, cycles, intersection, assigned contact, ground-connected contact chains, and a conservative insertion condition. The interface has eight prepared slots; the recorded tests include a ninth component.

**What this establishes:** changing the parts list can change the assembly while preserving inspectable relationships. The editor is a manually specified parametric system. Its [existing validation record](evidence/kit-editor-validation.json) does not establish structural strength, stability, or feline usability.

### 04 — Adapting to a corner

The cover image compares an earlier six-element arrangement with two new configurations: an eight-element two-wall turn and a seven-element split-base arrangement. Their parent graphs and route sequences differ. The prototype also tests a changed assumed column diameter to examine how site parameters affect the configuration.

The [site-generator validation record](evidence/site-generator-validation.json) records 15 passing development checks and a successful file reopen. These are archived results, not tests rerun for this documentation release. The original gap inputs are 457.2 mm in each direction; the 300 mm column diameter was not measured. Contact in the split-base arrangement does not resolve its cantilever or prove that it can be built.

## I. Data

| Input | Role | Provenance and limits |
| --- | --- | --- |
| RoomPlan room capture | Floor, objects, walls, doors, and openings | Existing project scan. Semantic categories and inferred geometry require correction. |
| Routes and excluded regions | Protect assumed human use and uncertain space | Manually specified for one room; not observed behavior tracking. |
| Module and assembly specifications | Generate furniture and its relationships | Authored project parameters and configuration rules. |
| Cat profile | Inform uses, envelopes, and movement requirements | Individual measurements and observations still needed. Breed or age alone will not determine dimensions. |
| Literature | Inform environmental needs and research questions | Sources and their limits are annotated in the bibliography. |
| Panel material | Explore modular construction | Nominal 19.05 mm thickness. Material, fasteners, tolerances, finish, and structural performance remain to be established. |

Example parameter record, adapted from the project’s existing register:

```json
{
  "panel_thickness_mm": 19.05,
  "column_diameter_mm": 300,
  "column_measurement_status": "assumed",
  "cat_profile": null,
  "animal_use_validated": false
}
```

Domestic scans encode private living arrangements, and their categories can omit or simplify objects important to the occupants. This documentation includes derived diagrams; raw room captures are not included in this initial repository. Future shared datasets should record consent, corrections, and exclusions. The images and settings document one investigation and should not be treated as representative of all homes or cats.

## J. Materials / Sensors

The scanning input comes from a RoomPlan workflow using camera and LiDAR sensing on a supported device. The design experiments use nominal 19.05 mm panels and explicit geometric algorithms for offsets, assembly relationships, and sampled movement checks. Board material, surface grip, fasteners, fabrication tolerances, and connection details still require physical testing. No dedicated animal-tracking sensor system has been implemented. The next prototypes will combine measured site corrections, material samples, and observations of use to revise the computational assumptions.

## K. Research / Bibliography

See [the annotated bibliography](docs/bibliography.md) for four references already present in the project’s parameter register and one newly suggested technical reading. These connect environmental needs, individual mobility, hiding opportunities, landing mechanics, and room representation to the design workflow. The fifth reading still needs author review before being counted toward the course’s requirement of five articles read.

## L. Final Review Slide Deck

[View the KITKIT final-review presentation in Figma Slides](https://www.figma.com/deck/Y3CMcFbqJuewkejhJFV0bh). The deck includes the existing user journey, market research, system architecture, scanning and zoning studies, form evolution, assembly logic, site adaptation, and regeneration tests.

## Next semester: Design in Action

1. **Connect the experiments:** transfer selected zoning geometry into the furniture generator with explicit units, coordinates, and uncertainty.
2. **Calibrate requirements:** establish an individual cat profile and distinguish movement, resting, retreat, and entry requirements.
3. **Expand evaluation:** test additional rooms and negative cases, and check sensitivity to geometry tolerances and sampling density.
4. **Develop construction:** resolve joints, material behavior, assembly access, cantilevers, load capacity, and tipping before animal-use evaluation.
5. **Build and observe:** make a physical prototype, document voluntary use, and revise the rules from observed findings.
6. **Make the workflow legible:** develop an interface for comparing alternatives and understanding failed or unevaluated checks.

## Documentation and submission

- [Annotated bibliography and precedents](docs/bibliography.md)
- [Evidence inventory](docs/evidence-inventory.md)
- [Submission requirements audit](docs/submission-checklist.md)

This repository is the project documentation draft. It has not yet been integrated into the course website. The final-review presentation is linked above. Additional physical-process media can be added as prototypes are fabricated and evaluated.
