---
home: false   # Projects page only, not on Home
title: "Movement-Based Species Classification"
acronym: "Movement → Species"
kind: "Research · Trajectory analysis"
order: 3
status: ongoing
status_note: "Ongoing research. No species-classification results are reported or implied on this page. The completed foundation work described below, separating insect from non-insect motion, is a separate and simpler task."
short: "Ongoing research into how movement patterns and trajectory characteristics can distinguish four insect species."
summary: "Can the way an insect moves identify what it is? Ongoing work on four species, building on a completed insect-versus-non-insect trajectory classifier (WACV 2027)."
tags: [Trajectory analysis, Feature engineering, Time-series classification, XGBoost, PyTorch]
role: "First author on the completed work (WACV 2027); lead researcher on the ongoing work"
collaborators: "Alan Dorin"
funding: "ARC Linkage Project LP210200213, Australian Blueberry Growers’ Association and Costa Group (as acknowledged for the TRAIT release)"
facts:
  - { value: "125", label: "interpretable motion features (completed work)" }
  - { value: "28,295", label: "annotated tracks in the TRAIT dataset" }
  - { value: "153", label: "camera-trap stations on two commercial farms" }
facts_source: "Figures describe the completed insect-versus-non-insect work (TRAIT), not the ongoing species classification."
publications: [wacv2027]
software: [TRAIT]
card_name: "TRAIT"
card_status: published
card_kind: "Machine learning · WACV 2027"
card_summary: "A software toolkit for identifying flying insects by their movement patterns alone and distinguishing them from swaying vegetation, moving shadows and camera shake."
card_tags: "Trajectory classification · Motion features · Interpretable ML"
card_art: trajectory
card_links:
  - { label: "Paper", url: "https://openaccess.thecvf.com/content/WACV2027/html/Ratnayake_Detecting_Insect_Flight_Trajectories_for_Pollinator_Monitoring_with_Camera_Traps_WACV_2027_paper.html" }
  - { label: "Code", url: "https://github.com/malikaratnayake/TRAIT" }
  - { label: "Data", url: "https://doi.org/10.26180/32737458" }
---

## The question

When an object is already being tracked, how much can its movement alone reveal about it? Appearance is often unreliable in the field, with small, fast, distant subjects, motion blur, and footage that has been compressed for storage. Trajectories are compact, cheap to store and available from any tracker. The ongoing research asks whether movement patterns and trajectory characteristics can distinguish four insect species.

## Completed foundation: insect versus not insect (WACV 2027)

Before species can be separated, tracks caused by background movement, such as wind-blown vegetation, shadows and camera shake, have to be removed. The WACV 2027 paper, *Detecting Insect Flight Trajectories for Pollinator Monitoring with Camera Traps*, addresses this binary problem.

- **Method.** Each track, a sequence of centroid positions and frame numbers, is gap-filled, smoothed and described by 125 interpretable, behaviour-informed features in six domains (locomotion kinematics, path geometry, flight rhythm, navigation, sensorimotor control and behavioural states). Classifiers range from logistic regression, random forest and XGBoost on the features to 1D-CNN, miniROCKET and ConvTran on the trajectories.
- **Evaluation design.** Splits are station-disjoint, so no camera station appears in both training and test data, with cross-farm tests and feature-level ablations. No recording metadata (time of day, station, farm) is used.
- **Data.** The [TRAIT dataset](https://doi.org/10.26180/32737458) has 28,295 manually annotated tracks (3,644 insect, 24,651 not insect) from 153 camera-trap stations on two commercial blueberry farms, recorded at 30 fps, released under CC BY 4.0.
- **Code.** The [TRAIT repository](https://github.com/malikaratnayake/TRAIT) (GPL-3.0) includes the full pipeline, a reproduction guide and a tagged release matching the paper.

The scope is stated plainly in the repository: TRAIT classifies movement in existing tracks. Its labels distinguish insects from other motion; they do not identify species or establish whether an insect is a pollinator, and performance in other habitats and camera setups needs to be checked on representative data. The paper’s performance figures are not reproduced here until the paper is published.

## Ongoing: movement-based species classification

This is the next step, and it is still being researched. I am not reporting results, and none should be inferred from the completed work above.

<p class="tbc"><strong>To add when ready to share:</strong> (1) the four species studied; (2) the dataset and how it is labelled; (3) the methods being compared; (4) any preliminary findings you are comfortable stating publicly; (5) the DICTA 2026 paper on object-detector robustness and deployment trade-offs, if you want it linked from a project page (there is currently no project page for it).</p>
