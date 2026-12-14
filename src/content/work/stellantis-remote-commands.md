---
title: Remote Commands for 14 connected-car brands
description: How I built security-critical Remote Commands — lock, unlock, horn, lights, climate — in the Stellantis connected-car Android app used by Maserati, Jeep, FIAT and more.
client: Stellantis
role: Senior Android Developer · Tech Lead
period: "2022 — Present"
outcome: One security-critical feature, shipped across 14 brands from a single Android codebase.
tags: [Kotlin, Jetpack Compose, Security, Automotive, Coroutines, MVI]
order: 1
size: lg
---

## The problem

When a driver taps **Unlock** on their phone, a real car several kilometres away opens its doors. Remote Commands — locking and unlocking, horn and lights, remote climate and charging controls, and many more — are the moments where a connected-car app stops being a brochure and becomes a key.

At Stellantis the next-generation mobile app had to deliver these commands for **Abarth, Alfa Romeo, Chrysler, Citroën, Dodge, DS, FIAT, Jeep, Lancia, Maserati, Opel, Peugeot, Ram and Vauxhall**: 14 brands, different vehicle generations, different markets, one Android codebase.

That makes the bar unusually high:

- **Security** — a command must never run for the wrong user, the wrong car, or twice.
- **Reliability** — vehicles sleep, lose coverage, sit in underground garages. Every command is long-running and asynchronous.
- **Clarity** — the user must always know whether the car actually did what they asked.

## My role

I was responsible for the development of the Remote Commands feature and other security-based features, working as Senior Android Developer and Tech Lead inside a SAFe 6.0 release train with backend, vehicle and QA teams.

## Approach

**Model the command as a state machine, not a request.** A remote command goes through *requested → authenticated → sent → acknowledged by the vehicle → completed / failed / timed out*. Modelling it explicitly in the domain layer (MVI-style, with Kotlin Coroutines and Flow) made every intermediate state visible to the UI and testable in isolation. The architecture has since evolved from MVVM to MVI.

**Security as a first-class layer.** Sensitive commands require explicit re-authentication with PIN or biometrics, and the security logic lives in its own module with a narrow API, so features cannot bypass it by accident.

**Brand-agnostic core, brand-specific skin.** The feature logic is shared; capabilities and theming are resolved per brand and per vehicle. Adding a brand is configuration, not a fork.

**Testability by design.** Because commands are pure state transitions over injected data sources, the tricky paths — timeouts, duplicate taps, vehicle offline, token expiry — are covered by fast unit tests across thousands of scenarios, instead of manual testing in a car park.

## Result

- Remote Commands shipped in the connected-car apps of **14 automotive brands** from one codebase.
- Integration with in-car systems that is predictable for users and observable for the team.
- A pattern for long-running, security-sensitive operations that other features could reuse.
- Far fewer defects and a much higher command success rate, thanks to small, highly testable components.

## Stack

Kotlin · Kotlin Multiplatform · Jetpack Compose · Coroutines & Flow · MVVM → MVI · Koin · Retrofit → Ktor · modular architecture · unit and UI testing · SAFe 6.0
