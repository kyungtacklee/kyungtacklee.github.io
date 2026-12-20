---
layout: page
topic: control
summary: Combining kinematic and dynamic estimates of sideslip angle to account for nonlinear tire behavior.
methods: Sliding mode observer · Kalman filtering
papers:
  - label: KSAE 2023
    key: ktlee2023estiKSAE
title: Vehicle Sideslip Estimation
description: Kalman-filter fusion of kinematic and dynamic estimates with a sliding mode observer.
importance: 3
project_stage: "Published Research"
img: /assets/img/projects/selected/sideslip.png
media_alt: Vehicle Sideslip Estimation
---

**Organization** — HL Mando  
**Research area** — Vehicle state estimation

## Overview

Vehicle sideslip angle is difficult to obtain directly from production sensors. This research combines kinematic and dynamic estimates to compensate for their respective limitations.

## Research Contribution

- Applied a sliding mode observer to improve robustness to uncertainty.
- Used Kalman filtering to combine estimates from the dynamic and kinematic models.
- Addressed estimation error associated with nonlinear vehicle and tire behavior.

## Validation

Compared the proposed estimator with existing methods in a CarSim–MATLAB simulation environment and in vehicle tests using RT3000 and GPS measurements. The preview figure shows a simulation comparison.

## Publication

[Estimation of Vehicle Side Slip Angle Based on Combined Model with Sliding Mode Observer](/publications/#ktlee2023estiKSAE), KSAE Annual Conference Proceedings, 2023.

## Related Research

[Supervisory Chassis Control for Autonomous Driving](/projects/supervisory-vehicle-control/) includes subsequent work on sampling-based MHE for longitudinal and lateral velocity estimation.
