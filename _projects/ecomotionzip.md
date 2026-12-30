---
title: "EcoMotionZip: Motion-Based Video Compression and Tracking"
acronym: EcoMotionZip
kind: "Computer vision methods · Software · Edge AI"
order: 4
status: published
short: "Motion-based video compression and tracking for resource-constrained camera-trap systems, published in the International Journal of Computer Vision."
summary: "Keeps only the image regions where relevant motion occurs, cutting data volume by 87% on average while preserving the behavioural information needed for tracking. Open-source, with a Raspberry Pi mode."
image: /images/projects/ecomotionzip-desktop-app.jpg
image_fit: contain
card_fit: cover
card_pos: "50% 8%"
image_alt: "The EcoMotionZip desktop application, showing video source and output directory fields, movement threshold and downscale controls, codec selection, and a Run button."
image_caption: "The EcoMotionZip desktop application (macOS and Windows). The same engine runs headless on a Raspberry Pi."
image_w: 775
image_h: 766
facts:
  - { value: "87%", label: "average data reduction across diverse datasets" }
  - { value: "47.1%", label: "additional compression over stand-alone H.265/HEVC" }
  - { value: "97.5%", label: "detection rate on compressed footage with the accompanying processing algorithm" }
  - { value: "3", label: "edge computing platforms tested" }
facts_source: "Figures from the IJCV 2026 paper, using insect–pollinator tracking as the case study."
role: "Lead author; algorithm and software development"
collaborators: "Lex Gallon, Adel N. Toosi, Alan Dorin"
tags: [Video compression, Edge computing, Raspberry Pi, OpenCV, FFmpeg, H.265/HEVC, Python]
publications: [ijcv2026]
software: [EcoMotionZip, BEElogger, Polytrack]
card_image: /images/projects/ecomotionzip-card-1200.jpg
card_name: "EcoMotionZip"
card_kind: "Open-source software · IJCV"
card_summary: "A video compression tool that saves storage by keeping only areas with movement. Runs on desktops and Raspberry Pi devices and supports Polytrack and other compatible software."
card_tags: "Motion detection · Edge computing · Camera traps"
card_bordered: true
card_links:
  - { label: "Paper", url: "https://doi.org/10.1007/s11263-026-02803-5" }
  - { label: "Code", url: "https://github.com/malikaratnayake/EcoMotionZip" }
---

## The problem

Cheap hardware makes it easy to record field video, but high-resolution footage is expensive to store, process and transmit, a real obstacle for single-board computers in remote locations. General-purpose video compression does not know what matters for animal monitoring, and motion tracking in natural environments has its own characteristics that other domains do not share.

## My contribution

I developed the compression algorithm, the accompanying video-processing methodology and the released software, and led the paper.

## Approach

EcoMotionZip is an end-to-end system with two parts:

1. **A motion-analysis-based compression algorithm** designed for camera traps. It works alongside standard codecs, identifying and storing only the image regions that contain motion relevant to the monitoring task.
2. **A video processing methodology** for automated analysis of the compressed footage. It extends the [Polytrack](/projects/polytrack-hydat/) software with new preprocessing and trajectory reconstruction techniques so that behavioural data can be extracted from compressed video.

## Hardware and software

The software runs as a desktop app (macOS and Windows) and as a headless mode for Raspberry Pi and command-line use. The headless mode can compress live while recording with a Pi camera (beta). Output codecs are X264, DIVX, FFV1 and HEVC via FFmpeg. A sidecar CSV maps every output frame back to its source timestamp, and motion frames can optionally be saved as JPEGs. Python, OpenCV and FFmpeg.

## Results and testing

The paper evaluates the system on insect–pollinator motion tracking using three popular edge computing platforms. Compression reduced data size by 87% on average across diverse datasets. Combined with H.265/HEVC it gave a further 47.1% improvement over stand-alone H.265. The processing algorithm achieved a 97.5% detection rate on compressed footage, and automated and manual analyses both confirmed that the critical behavioural information is retained.

## Reuse

[BEElogger](https://github.com/malikaratnayake/BEElogger), a Raspberry Pi system for recording hive-entrance video and micro-climate data, uses EcoMotionZip to compress video on the device before storage. A preprint of the method is also on [arXiv](https://arxiv.org/abs/2405.14419).
