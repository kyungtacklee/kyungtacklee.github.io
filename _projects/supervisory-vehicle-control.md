---
layout: page
topic: control
summary: Translating planned trajectories into coordinated steering, braking, and suspension actions for accurate path tracking and vehicle stability.
methods: E2E motion execution · MPPI · State estimation
title: Supervisory Chassis Control for Autonomous Driving
description: How can a vehicle follow a planned trajectory when grip, speed, or actuator limits change?
img:
importance: 6
project_stage: "Ongoing Projects"
---

**Role** — Technical lead and project owner · HL Mando · Ongoing

## Overview

My research focuses on motion execution for end-to-end (E2E) autonomous driving. Given a planned trajectory, I study how to coordinate chassis actuators when tracking the path and maintaining stability place competing demands on the vehicle.

## Trajectory Tracking & Stability

I designed a model predictive path integral (MPPI) control architecture to coordinate steering, braking, and suspension. My doctoral research at Seoul National University examines how predicted vehicle motion can inform steering and acceleration commands as the vehicle approaches its stability limits.

## State Estimation & Validation

I developed a sampling-based moving horizon estimator (MHE) for longitudinal and lateral velocity and evaluated it on recorded vehicle data.

For controller development, I built a software-in-the-loop environment using MATLAB/Simulink, CarSim, and CARLA. An NVIDIA Jetson AGX platform supports real-time integration of the estimator and controller.

## Future Research — Rear-Wheel Steering

A future research question is how rear-wheel steering (RWS) can help an autonomous vehicle follow a planned path while managing yaw response and sideslip.
