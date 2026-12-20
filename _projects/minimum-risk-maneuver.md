---
layout: page
topic: planning
summary: Tracking a reference path while slowing down on a curve when automated driving cannot continue.
methods: Vehicle state estimation · Localization · Path tracking
title: Minimum Risk Maneuver
description: Path tracking and deceleration during an automated driving fallback.
img: /assets/img/projects/minimum-risk-maneuver/comparison.png
media_alt: Two simulated vehicles on the same bend, with MRM off on the left and on on the right.
media_caption: "Simulation · MRM off (left) and on (right)"
detail_img: /assets/img/projects/minimum-risk-maneuver/simulation.png
detail_alt: MRM simulation showing a vehicle following the reference path on a bend, with estimation and tracking data.
eca:
  video: /assets/video/projects/evasive.mp4
  poster: /assets/video/projects/evasive.jpg
  media_label: Evasive Collision Avoidance demonstration
importance: 2
project_stage: "Selected Prior Work"
---

**Organization** — HL Mando

## Overview

Minimum Risk Maneuver (MRM) concerns bringing a vehicle to a minimum-risk condition when automated driving cannot continue. The simulation compares two approaches on a curve at the same deceleration of 0.2 g. With MRM off, the vehicle holds the last steering command. With MRM on, the controller uses state estimation and localization to follow the reference path.

## Related Research — Evasive Collision Avoidance (ECA)

<div class="project-media">{% include project_media.liquid project=page.eca %}</div>

**Role** — Technical lead and project owner

Developed evasive path generation around obstacles ahead, together with MPC-based integrated chassis control for trajectory tracking and vehicle stabilization.

- Coordinated braking, rear-wheel steering, and front-steering assistance during evasive maneuvers.
- Led algorithm development, real-time implementation, vehicle integration, and calibration.
- Evaluated tracking behavior and vehicle stability together in simulation and vehicle tests.

### ECA Implementation & Validation

The ECA system was implemented and evaluated using MATLAB/Simulink, CarSim, and dSPACE MicroAutoBox II.
