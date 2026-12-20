---
layout: page
topic: planning
summary: Aligning a vehicle hitch with a trailer when camera estimates of the target position and heading are uncertain.
methods: Bézier paths · Lyapunov-informed MPPI
papers:
  - label: ICRA 2027 (under review)
    key: ktlee2027lmppiICRA
  - label: KSAE 2025
    key: ktlee2025lmppiKSAE
recognition: KSAE Outstanding Paper Award (Oral) · HL Mando Special Recognition
title: Smart Hitch Assist
description: Planning, control, and vehicle integration for automated trailer hitching under perception uncertainty.
img: /assets/img/projects/selected/hitch-test.jpg
video: /assets/video/projects/hitch.mp4
poster: /assets/video/projects/hitch.jpg
importance: 4
project_stage: "Selected Prior Work"
---

**Role** — Technical lead and project owner · HL Mando

## Overview

Automated low-speed maneuvering for precise alignment between a vehicle hitch and a trailer, using camera-based target-pose estimates.

## My Contribution

- Developed real-time obstacle avoidance and continuous-curvature Bézier path generation.
- Applied Lyapunov-informed MPPI for lateral alignment and speed-feedback control for longitudinal motion.
- Led function architecture, algorithm development, real-time implementation, vehicle integration, calibration, and evaluation.

## Implementation & Validation

Implemented and tuned the function using MATLAB/Simulink and dSPACE MicroAutoBox II. The work included a vehicle demonstration for a customer.

## Follow-up Research

Developed a perception-aware MPPI cost and a funnel-guided sampling prior to address target-pose uncertainty. This research controller was implemented in CUDA on NVIDIA Jetson AGX Orin and evaluated on a Genesis G80EV.

In the Genesis G80EV evaluation, the research controller achieved mean absolute errors of **1.13 cm in lateral position** and **0.61° in heading** at standstill.

## Publications & Recognition

- [Lyapunov-Informed Model Predictive Path Integral Control for Robust Trailer Hitch Assist under Perception Uncertainty](/publications/#ktlee2025lmppiKSAE), KSAE Annual Conference Proceedings, 2025.
- [Lyapunov-Informed MPPI for Precise Trailer Hitch Alignment under Target-Pose Uncertainty](/publications/#ktlee2027lmppiICRA), submitted to ICRA 2027 — **under review**.
- **Outstanding Paper Award — Oral Session**, KSAE, 2025.
- **Company Special Recognition Award**, HL Mando, 2025, for hitching-assist development and customer demonstration.

## Related Project

[Continuous-Curvature Path Planning](/projects/continuous-curvature-path-planning/)
