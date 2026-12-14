---
title: Leading the first full migration of a Stellantis app from Views to Jetpack Compose
description: How we migrated a large production automotive Android app from XML Views to Jetpack Compose incrementally, without freezing feature delivery.
client: Stellantis
role: Senior Android Engineer · Compose lead
period: 2023 — Present
outcome: Introduced Compose, led the first team in the group to complete the migration, now helping other teams follow.
tags: [Jetpack Compose, Kotlin, Migration, Design systems, Roborazzi, Android]
order: 2
size: md
---

## The problem

A large production Android app built on XML Views, a roadmap full of features, and a clear direction from Google: **Jetpack Compose** is the future of Android UI. Rewriting everything at once was not an option — brands and markets were waiting for features.

## My role

I introduced Jetpack Compose to the team after several proofs of concept, then led our migration from View-based UI to Compose until it was complete: the first Stellantis team to get there. Now I help other teams in the group through their own migrations: I ran workshops, and today I pair with their engineers, maintain shared libraries and write guidelines whenever I spot a pattern worth standardising.

## Approach

**Incremental, screen by screen.** Compose and Views interoperate, so we migrated leaf components first, then whole screens, keeping the app shippable at every release.

**Design system first.** Typography, colours, spacing and core components were rebuilt as Compose primitives with per-brand theming. Every migrated screen then became mostly composition of already-tested pieces.

**State hoisting and unidirectional data flow.** Moving UI state out of Views and into ViewModels exposing immutable state made screens easier to test and preview, and removed a whole class of lifecycle bugs.

**Guardrails.** Previews, UI tests with the Compose testing APIs and Espresso, screenshot tests with Roborazzi, and code-review conventions kept the new code consistent while the team learned the new paradigm together.

## Result

- The first team in the group to complete the migration, and a reference for the teams that followed: I now support them directly.
- A single, themeable component library shared by all brands.
- Faster screen development, with very high fidelity to the Figma designs, the requirements and the intended user experience.
- UI test coverage dramatically improved, with less UI code to maintain.
