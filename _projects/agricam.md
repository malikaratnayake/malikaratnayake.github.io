---
title: "AGRICAM: Track-Mounted Crop Pollination Monitoring Robot"
acronym: AGRICAM
kind: "Engineering system · Robotics"
order: 2
status: preprint
status_note: "Posted as an arXiv preprint (August 2026). Peer-review status to be confirmed. Results below are those reported in the preprint, from a single demonstration deployment."
short: "A track-mounted, automated multi-sensor system that monitors crop pollination across commercial polytunnels without disrupting farm operations or insect behaviour."
summary: "An automated robot on low-cost track that captures video, images and microclimate data along crop rows, with cloud analysis of pollinator visitation. Demonstrated on a commercial blueberry farm."
image: /images/projects/agricam-polytunnel-1600.jpg
image_alt: "An AGRICAM sensing unit mounted on a rail above blueberry plants inside a commercial polytunnel."
image_caption: "AGRICAM sensing unit in a commercial blueberry polytunnel."
image_pos: "50% 60%"
thumb: /images/projects/agricam-polytunnel-800.jpg
facts:
  - { value: "80 m", label: "polytunnel length mapped" }
  - { value: "30 h", label: "of autonomous monitoring in the demonstration" }
  - { value: "2", label: "RGB cameras on the platform" }
facts_source: "Figures from the AGRICAM preprint (arXiv:2608.29237)."
role: "Lead author; system design and development"
collaborators: "Adel N. Toosi, James Cook, Romina Rader, Alan Dorin"
tags: [Robotics, Embedded systems, Computer vision, 4G connectivity, Cloud analysis, Web interface]
publications: [agricam2026]
links:
  - { label: "AGRICAM documentation (GitHub)", url: "https://github.com/malikaratnayake/AGRICAM_Docs" }
card_image: /images/projects/agricam-card-1200.jpg
card_name: "AGRICAM"
card_kind: "Field robotics · Preprint"
card_summary: "An autonomous robot for monitoring crop pollination by travelling along crop rows on a low-cost track, capturing images and videos, and measuring local environmental conditions."
card_tags: "Autonomous systems · Environmental sensing · Precision agriculture"
card_links:
  - { label: "Paper", url: "https://arxiv.org/abs/2608.29237" }
  - { label: "Docs", url: "https://github.com/malikaratnayake/AGRICAM_Docs" }
---

## The problem

Insect pollination matters for global food production, but monitoring pollinators at commercial farm scale is hard. Monitoring has to trade detail against spatial coverage and against the human and technical resources it consumes. Manual observation gives detail but not coverage; a handful of fixed cameras gives continuous data but only at a few points.

## My contribution

I led the design and development of AGRICAM, a purpose-built robotic system for large-scale pollination monitoring in protected cropping, and led the preprint. The design requirement was that it should work in a commercial polytunnel without disrupting farm operations or insect behaviour.

## Approach

AGRICAM moves autonomously along low-cost, easily installed track running along the crop rows. At scheduled times it captures video and images of insects’ locations together with local environmental conditions. The data are transferred to the cloud and analysed with computer vision models that quantify pollinator visitation and how activity varies in space and time. A web interface allows the unit to be configured and scheduled remotely.

## Hardware and software

- **Sensing:** two RGB cameras, microclimate sensors, GPS and RFID modules, and motion sensors
- **Connectivity:** 4G cellular network for data transmission
- **Software:** remote configuration and scheduling through a web interface; cloud-based computer vision analysis of the captured video and images

## Testing and results

The system was deployed on a commercial blueberry farm to demonstrate and test its capability. It mapped insect pollination patterns across 80 m long industrial polytunnels over 30 hours. The spatial analyses were used to confirm a uniform pollinator distribution within the polytunnels, as the farm management team wanted, and the data also showed variation in insect activity associated with time of day and microclimate.

This is a demonstration of capability on one farm over a short period. It shows that automated, track-based mapping is feasible and informative; it is not a multi-season validation.

## Where to find more

The preprint is listed in the sidebar. Setup and user documentation are in the [AGRICAM_Docs repository](https://github.com/malikaratnayake/AGRICAM_Docs).

<p class="tbc"><strong>To confirm:</strong> (1) role wording; (2) whether to attribute AGRICAM funding to the ARC Linkage Project; (3) peer-review status of the preprint; (4) add a photograph of the track layout or a system diagram if available.</p>
