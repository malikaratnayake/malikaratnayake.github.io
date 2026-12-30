---
title: "Polytrack & HyDaT: Detection and Tracking in Outdoor Environments"
acronym: "Polytrack · HyDaT"
kind: "Computer vision methods · Software"
order: 1
status: published
short: "Hybrid detection-and-tracking methods that follow unmarked insects through cluttered, wind-blown outdoor scenes and record how they interact with flowers."
summary: "Background subtraction combined with deep-learning detection to track unmarked insects outdoors, handling occlusion and clutter. Evaluated on commercial farms; released as open software."
image: /images/projects/polytrack-spatial-monitoring-1600.jpg
image_fit: contain
thumb: /images/projects/polytrack-spatial-monitoring-800.jpg
image_alt: "Left: layout of nine monitoring stations across polytunnels, a Raspberry Pi camera unit, and a camera field of view of strawberry flowers. Right: coloured insect trajectories and flower-visit counts for each of the nine stations, by insect type."
image_caption: "Nine monitoring stations on a commercial berry farm, each recording with a Raspberry Pi camera unit (left), and the insect tracks and flower visits extracted for each station (right). From the IJCV 2023 study."
image_w: 1600
image_h: 999
facts:
  - { value: "86.6%", label: "honeybee tracking rate for HyDaT, 43% higher than stand-alone YOLOv2" }
  - { value: "4", label: "insect varieties tracked on a commercial farm" }
  - { value: "9", label: "monitoring stations in the field study" }
  - { value: "> 0.8", label: "F-score for each insect variety" }
facts_source: "HyDaT: PLOS ONE 2021, on its own dataset. Polytrack: IJCV 2023, commercial berry farm."
role: "First author and software developer"
collaborators: "Adrian G. Dyer, Alan Dorin, Don Chathurika Amarathunga, Asaduz Zaman"
tags: [Object detection, Multi-object tracking, YOLO, Background subtraction, OpenCV, Python]
publications: [ijcv2023, plosone2021a, cvprw2021]
software: [Polytrack, HyDaT Tracker]
card_name: "Polytrack"
card_kind: "Open-source software · IJCV"
card_summary: "AI-powered software for tracking insects of different species in outdoor videos and recording their visits to flowers, even in visually cluttered environments."
card_tags: "Deep learning · Multi-object tracking · Pollinator behaviour"
card_image: /images/projects/hydat-trajectories-800.jpg
card_links:
  - { label: "Paper", url: "https://doi.org/10.1007/s11263-022-01715-4" }
  - { label: "Code", url: "https://github.com/malikaratnayake/Polytrack" }
---

## The problem

Tracking unmarked insects outdoors is difficult. Backgrounds move with the wind, insects disappear behind leaves and flowers, and many insects are small in the frame. Out-of-the-box detectors and trackers lose them, especially under occlusion in a three-dimensional plant canopy. The question was how to get reliable trajectories, and flower-visit data, without marking or restraining the insects.

## My contribution

I designed and implemented both trackers, evaluated them against human observation and earlier methods, and led the three papers. I also maintain the released software.

## Approach

**HyDaT (hybrid detection and tracking)** pairs foreground–background segmentation with deep-learning detection (YOLOv2 with a KNN background subtractor). The two cover each other’s weaknesses: segmentation is cheap and finds motion, detection recognises the insect among clutter. The software detects an insect, recognises when it becomes occluded and when it re-emerges, determines when it leaves the field of view, and assembles the locations into a coherent trajectory.

**Polytrack** extends this to several species at once and records insect–flower interactions. The IJCV 2023 system pairs multi-point edge video recording in the field with offline, automated multi-species counting, tracking and behaviour analysis. The current release (Polytrack 3) uses Ultralytics YOLOv8, supports separate insect and flower models, can verify new insect detections with a larger, more precise model to reduce false tracks, and can reconstruct tracks from [EcoMotionZip](/projects/ecomotionzip/)-compressed video.

<figure class="figure">
  <img src="/images/projects/hydat-trajectories-1280.jpg" alt="Overhead video frame of purple wildflowers inside a folding-rule frame, with coloured lines marking the tracked paths of honeybees." width="1280" height="720" loading="lazy" decoding="async">
  <figcaption>HyDaT tracking honeybees among wildflowers. Coloured paths mark tracked trajectories (PLOS ONE 2021).</figcaption>
</figure>

## Hardware and software

Field data were recorded with Raspberry Pi camera units. Analysis uses OpenCV for image processing, background subtraction, and YOLO-family detectors (YOLOv2 in HyDaT, YOLOv4 in Polytrack 2.0, YOLOv8 in Polytrack 3), written in Python.

## Results and testing

- **HyDaT** tracked honeybees at a rate of 86.6% on a new dataset with complex background detail, wind-blown foliage and occlusion beneath leaves. This was 43% higher than the computationally more expensive stand-alone YOLOv2 detector, and it was evaluated against human observations.
- **Polytrack (IJCV 2023)** was tested on a commercial berry farm. It tracked four insect varieties at nine monitoring stations within polytunnels, with an F-score above 0.8 for each variety, and the outputs supported metrics for comparing the pollination impact of each variety.

## Outputs

Code (Polytrack, plus archived versions 1 and 2.0, and HyDaT Tracker) and datasets are linked in the sidebar. Polytrack outputs per-insect tracks with flower visits, insect snapshots for species verification, flower tracks and flower positions.
