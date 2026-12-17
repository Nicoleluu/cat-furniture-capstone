# Evidence inventory

Prepared 2026-12-17 from existing capstone workspace files. The source experiments were not modified. Validation records are archived development outputs, not newly rerun tests.

| Repository asset | Workspace source | Interpretation |
| --- | --- | --- |
| assets/corner-configurations.png | output/site-layout-generator-v03/comparison.png | Digital comparison; column diameter assumed. |
| assets/zoning.png | Experiment02/results/zoning.png | Derived room zoning under configured assumptions. |
| assets/zoning-sensitivity.png | Experiment02/results/sensitivity.png | Eight experimental scenarios. |
| assets/panel-definition.png | output/gh-presentation-copies-v01/A2-overview.png | Grasshopper documentation screenshot. |
| assets/kit-editor.png | output/gh-presentation-copies-v01/B-overview.png | Grasshopper documentation screenshot. |
| evidence/site-generator-validation.json | output/site-layout-generator-v03/validation.json | Archived geometric/configuration checks. |
| evidence/panel-shell-validation.json | output/gh-panel-shell-v01/validation.json | Archived panel-generation checks. |
| evidence/kit-editor-validation.json | output/castle-kit-list-v04/validation.json | Archived kit-editing checks. |

Additional narrative evidence: Experiment02/README.md; output/gh-panel-shell-v01/README.txt; output/castle-kit-list-v04/README.txt; output/site-layout-generator-v03/README.txt; output/shared-parameter-register-v01/parameter-register.json.

The parameter register is an earlier snapshot. Its incomplete-status descriptions are not substituted for the later experiments’ documented status. Raw room data, complete Grasshopper definitions, and execution scripts are not included in this documentation-only first release. This repository therefore does not yet reproduce the computational experiments.

## Final-review and course-table alignment

- The user supplied the [KITKIT Figma deck](https://www.figma.com/deck/Y3CMcFbqJuewkejhJFV0bh). Slide 7 (node 3:166) was read and exported unchanged as assets/storyboard.png on December 17, 2026. Its conceptual images illustrate the proposed experience. The main-page sequence now matches this slide.
- The supplied course-table screenshot establishes the KITKIT title and the five design-method classifications used in Section D. No unprovided column headings were inferred.
- IKEA and Etsy are present in the deck’s market-research slide. Pickawood was added at the user’s request, interpreting “pikawood” as the made-to-measure furniture configurator. PetsoOriginalStore is a sourced representative of the Etsy custom-store category, selected for its explicit individual-size option.

## Website visual source

The website uses Inter and the presentation colors: #28242D, #E9D591, #2B3F59, #E6B0AA, #F3EFE5, and #C0BDB7. Hero, scan, assembly, regeneration, and individual storyboard images were exported from the supplied Figma presentation. The original sequence is preserved from Problem through Experiments 01–06 and Next Steps. The closing Thank You slide and its cat image are excluded. The circulation comparison displays recorded scenario values, not a running design solver.


## Website visual coverage — December 17, 2026

All 41 visible image items from review slides 1–15 are embedded in their corresponding website sections. The original system diagram is included as an expandable image. The six storyboard panels are simultaneously visible in a grid. Slide 11 includes all eight images and its three stages. Grasshopper input and checking screenshots appear beside the corresponding experiments. Slide 16 (closing thank-you image) is intentionally excluded. Asset provenance is recorded in `deck-image-inventory.json`.


### Follow-up layout revision

At the author’s request, the pet-furniture matrix was removed from the website. The customizable-furniture matrix now includes the supplied Pickawood image. The panel-shell definition is displayed as three separate SVG viewports (Box, Triangle, Pentagon), excluding the unused white canvas. The full-definition link was removed.
