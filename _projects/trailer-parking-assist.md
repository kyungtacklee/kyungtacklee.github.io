---
layout: page
topic: planning
summary: Planning and tracking forward and reverse parking maneuvers while limiting the risk of jackknifing.
methods: Hybrid A* · Learning from MPPI trajectories
title: Trailer Parking Assist
description: Multi-stage planning and control for parking a vehicle-trailer combination.
img:
video: /assets/video/projects/parking.mp4
poster: /assets/video/projects/parking.jpg
importance: 5
project_stage: "Ongoing Projects"
---

**Role** — Technical lead and project owner · HL Mando · Ongoing

## Overview

Constrained path planning and tracking control for forward and reverse parking of a vehicle-trailer combination, with attention to jackknife risk.

## My Contribution

- Developed planning constraints for the coupled vehicle-trailer motion.
- Improved the Hybrid A\* heuristic through learning.
- Trained a direct path generator using MPPI expert trajectories.
- Implemented sampling-based optimal tracking control.

## Implementation & Validation

Development uses MATLAB/Simulink and dSPACE MicroAutoBox II. The preview shows a planning simulation.

The planner and tracking controller are under development.
