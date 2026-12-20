---
layout: page
topic: control
summary: Coordinating differential braking and semi-active suspension to limit body roll and maintain lateral stability during lane changes.
methods: Sliding mode control · Optimal control allocation
papers:
  - label: WEVJ 2025
    key: ktlee2025inteWEVJ
  - label: EVS37 2024
    key: ktlee2024inteEVS37
recognition: EVS37 Best Dialogue Award · HL Mando Excellence Award
title: Vehicle Stability Control Assist
description: Vehicle-stability support through integrated chassis control and vehicle-state estimation.
img: /assets/img/projects/selected/cornering.png
video: /assets/video/projects/stability.mp4
poster: /assets/video/projects/stability.jpg
importance: 1
project_stage: "Selected Prior Work"
---

**Role** — Technical lead and project owner · HL Mando

## Overview

Integrated control of differential braking and semi-active suspension to improve lateral stability while managing body roll during severe lane-change maneuvers.

## My Contribution

- Designed a hierarchical architecture with estimation, supervision, control, and allocation layers.
- Used sliding-mode observers to estimate sideslip and roll states, and sliding-mode control to compute target yaw and roll moments.
- Distributed wheel brake torques and suspension damping through optimal control allocation, with roll-region-index-based damping coordination.

## Implementation & Validation

Implemented the controller in MATLAB/Simulink and evaluated it in CarSim and vehicle tests using dSPACE MicroAutoBox II. Evaluation considered lateral and roll behavior together.

The preview video shows the broader VSCA function. The papers below specifically address differential braking and semi-active suspension.

## Publications & Recognition

- [Development of Integrated Chassis Control of Semi-Active Suspension with Differential Brake for Vehicle Lateral Stability](/publications/#ktlee2025inteWEVJ), _World Electric Vehicle Journal_, 16(2), 91, 2025. [DOI](https://doi.org/10.3390/wevj16020091)
- [Conference version](/publications/#ktlee2024inteEVS37), EVS37, 2024.
- **Best Dialogue Award**, EVS37, 2024.
- **Excellence Award — R&D Outstanding Paper**, HL Mando, 2024.
