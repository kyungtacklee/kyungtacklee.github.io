---
layout: page
topic: control
summary: Adjusting control priorities as driving conditions change to balance path tracking, handling, and ride comfort.
methods: Adaptive-weight MPC · Evolutionary optimization
papers:
  - label: M.S. thesis · SNU 2022
    key: ktlee2022thesis
title: Four-Wheel Independent Steering and Driving
description: Adaptive-weight optimal control for path tracking with independently steered and driven wheels.
importance: 8
project_stage: "Published Research"
img: /assets/img/projects/4wisd/vehicle-model.png
media_alt: Four-wheel vehicle model showing the steering angle and tire forces at each wheel.
media_caption: "4WISD vehicle model · M.S. thesis, Fig. 2.1"
---

**Research context** — M.S., Mechanical Engineering, Seoul National University  
**Laboratory** — Vehicle Dynamics and Control Laboratory  
**Advisor** — Professor Kyongsu Yi · 2022

## Overview

Path tracking for a four-wheel independent steering and driving (4WISD) vehicle using an adaptive-weight optimal controller.

## Research Contribution

- Formulated vehicle dynamics and path-tracking models for model predictive control.
- Used predicted vehicle states to adapt the weights in the MPC performance index.
- Optimized the adaptive-weight function through an evolutionary strategy, considering handling stability and ride comfort while constraining lateral position error.

## Validation

Learning and simulation were performed in MATLAB/CarSim. Comparisons considered lateral position error, yaw-rate error, lateral acceleration, and lateral jerk.

## Thesis

[Path Tracking Control of Four Wheel Independent Steering and Driving Vehicle Based on Adaptive Weight Optimal Control](/publications/#ktlee2022thesis), Seoul National University, 2022. [Institutional repository](https://s-space.snu.ac.kr/handle/10371/187609)

## Related Engineering Work — E-Corner Module System Design

**Role** — System design and multibody dynamics analysis · HL Mando

**Period** — 2019–2020

Before my thesis, I worked on [E-Corner Module System Design](/projects/e-corner-module-system-design/) to integrate propulsion, steering, braking, and suspension at each wheel.

- Worked on mechanical packaging and module-level system design.
- Coordinated electrical and control interfaces across wheel-module functions.
- Performed multibody dynamics analysis to support the module design.

This work provides a mechanical-system perspective on four-wheel independent steering and driving. It is separate from the simulation-based validation of the master's thesis. Related wheel-module inventions are included in the [patent portfolio](/publications/patents/).
