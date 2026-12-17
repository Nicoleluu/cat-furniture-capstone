# Cat Furniture, Situated
### From room scans to adaptable furniture for shared human–cat homes

**Nicole Lu · Columbia GSAPP · Computational Design Practices · Fall 2026**

*Working title. Capstone research documentation, prepared for Colloquium 2 / Review 3: Propose.*

![Three furniture configurations within the same corner constraints](assets/corner-configurations.png)

*Digital configuration study: an earlier arrangement and two corner variants. Red curves visualize sampled movement paths; they are geometric approximations, not observed cat trajectories. The column diameter is assumed.*

## Project brief

This project investigates how room scanning and rule-based modular design can help people adapt cat furniture to the spatial constraints of their homes while making room for feline movement, retreat, and rest.

**Research question:** How can a computational workflow negotiate between available domestic space, human circulation, and the spatial needs of an individual cat?

## Project description

A cat tree may fit within a room’s dimensions while still blocking a route, facing its entrance toward an obstacle, or offering platforms that do not connect into a usable sequence. This project treats cat furniture as part of a shared domestic environment. It asks how the relationship between a room, its occupants, and a modular furniture system can become explicit and adjustable during design.

The proposed workflow begins with a room scan, identifies potential placement areas, and develops furniture configurations through a library of parametric elements and spatial rules. A person would review the scan, select a zone, describe their cat’s needs, and compare configurations before making adjustments. The work operates across three scales: the room and its circulation, the arrangement of furniture modules, and the surfaces, openings, and cavities within each module.

The current proof of concept consists of separate zoning and Grasshopper experiments. These demonstrate parts of the proposed workflow, rather than a completed consumer application. The next stage is to connect these parts, calibrate their assumptions, and evaluate physical prototypes.

## Computational methods

The project combines geometric reasoning, parametric modeling, and graph-based relationships. In the zoning experiment, room geometry is projected onto a floor plane. Object footprints, wall clearances, possible door swings, and uncertain scan regions become explicit exclusion areas. A grid-based path search establishes assumed human access routes; changing the reserved route width reveals how circulation assumptions affect the remaining placement areas.

Furniture is generated from parameters rather than scaled as a finished model. Separate experiments represent panel thickness, internal cavities, entrances, and parent–child assembly relationships. Contact checks test whether a component connects to its assigned support and ultimately to the ground. Sampled surface and movement checks investigate whether candidate destinations can be reached without modeled obstruction. The site generator evaluates a limited set of authored configuration rules against corner constraints.

This approach makes rejected conditions and design assumptions inspectable. It does not currently optimize every possible configuration or automatically connect the room scan to the Grasshopper generator.

## Design methods

The project uses research through making, comparative prototyping, and situated problem solving. Rather than beginning with a single furniture silhouette, the investigation develops relationships among place, modular components, and possible uses. Shape families are tested through variations in size, openings, assembly order, and placement. Comparing alternatives helps distinguish a visually appealing arrangement from one that can satisfy the specific geometric checks implemented in the prototype.

The proposed design practice is a collaboration between a person interpreting their home and computational tools that expose constraints and alternatives. The person remains responsible for correcting the scan, identifying important routes, and interpreting their cat’s observed preferences. Feline environmental research informs the kinds of opportunities to provide, such as retreat and elevated resting places; it does not automatically supply dimensional thresholds for every cat. Physical making and observation are needed to revise the rules. The intended outcome is an adaptable design process, supported by a documented kit of parts and transparent checks.

## System diagram

```mermaid
flowchart TD
    A[Room scan and measured corrections] --> B[Floor geometry and exclusion areas]
    H[Human routes and uncertainty regions] --> B
    B --> C[Candidate placement zones]
    C -. Planned transfer .-> D[Selected site constraints]
    P[Cat profile and use requirements] -. Calibration needed .-> E[Design parameters]
    D --> F[Rule-based furniture configurations]
    E --> F
    K[Parametric module library] --> F
    F --> G[Geometry, contact, entrance and sampled route checks]
    G --> I[Compare and revise candidates]
    I --> F
    I -. Next semester .-> J[Physical prototype and observation]
    J -. Revise assumptions .-> E
```

*Solid arrows describe relationships within the existing experiments. Dotted arrows identify integration or validation still to be completed. The zoning and site-generation experiments are not yet one automated pipeline.*

## Intended sequence of use / storyboard

| Step | Person’s action | System response | Current status |
| --- | --- | --- | --- |
| 1. Scan | Capture the room and check missing or inaccurate geometry. | Produce a room representation. | RoomPlan-based input used in the zoning experiment. |
| 2. Confirm space | Mark important routes, uncertain areas, and a preferred location. | Display candidate placement zones under selected assumptions. | Python zoning prototype; room-specific setup is manual. |
| 3. Describe needs | Record the cat’s dimensions, mobility, and observed preferences. | Translate a profile into explicit design requirements. | Proposed; individual calibration remains open. |
| 4. Compare | Review alternative arrangements. | Generate and check candidate assemblies. | Grasshopper kit editor and limited site generator. |
| 5. Adjust | Change a module, relationship, or site parameter. | Regenerate geometry and report implemented checks. | Demonstrated within the Grasshopper experiments. |
| 6. Make and evaluate | Review a physical mock-up, then observe use and revise. | Feed measurements and findings back into the design. | Planned. AR preview is also a future interface possibility. |

## Proof of concept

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

## Data, materials, and sensors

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

## Precedents and annotated bibliography

See [the annotated bibliography](docs/bibliography.md) for four references already present in the project’s parameter register and one newly suggested technical reading. These connect environmental needs, individual mobility, hiding opportunities, landing mechanics, and room representation to the design workflow. The fifth reading still needs author review before being counted toward the course’s requirement of five articles read.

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
- [中文內容導覽與提交前待補項目](docs/submission-checklist-zh.md)

This repository is the project documentation draft. It has not yet been integrated into the course website. The final-review slide-deck link, final title, and additional physical-process media remain to be supplied.
