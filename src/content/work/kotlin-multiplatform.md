---
title: Kotlin Multiplatform & Compose Multiplatform, done pragmatically
description: My approach to Kotlin Multiplatform and Compose Multiplatform — shared logic and UI for Android and iOS, incremental migration and native quality.
client: Global automotive group · connected-car app
role: Senior Android Engineer · KMP & CMP
period: Ongoing
outcome: From 0% to 30% shared code across Android and iOS, on the way to ~70%.
tags: [Kotlin Multiplatform, Compose Multiplatform, Ktor, SQLDelight, iOS, Architecture]
order: 0
size: lg
---

## The context

A production connected-car app for a global automotive group with more than a dozen brands worldwide, built by a cross-functional team of around ten people: product owners, delivery, leads and senior engineers. Android and iOS were implementing the same business rules twice.

## My role

After introducing Jetpack Compose to the team and leading that migration, I drove the adoption of Kotlin Multiplatform, from proofs of concept to production, in collaboration with several teams across the group.

## What we share

- **Domain and data layers** live in common Kotlin code.
- **A framework layer** exposes platform capabilities through `expect`/`actual` implementations for Android and iOS.
- **The presentation layer** is migrating to Compose Multiplatform, screen by screen.

## Result so far

- **30% of the codebase shared** across Android and iOS, up from 0%, with a target of around **70%**.
- Business rules written and tested once: fewer bugs, consistent behaviour on both platforms and consistently high test coverage.
- Better reliability and less time per feature, both tracked as more code moves into shared modules.

## Why Kotlin Multiplatform

Most mobile teams write the same business rules twice — once in Kotlin, once in Swift — and then spend months keeping them in sync. **Kotlin Multiplatform (KMP)** lets a team share what *should* be identical (domain logic, networking, persistence, validation, state management) while keeping what *should* be native truly native. **Compose Multiplatform (CMP)** goes further and lets teams share UI where it makes sense.

## How I approach it

**Start from the domain, not the UI.** The highest-value, lowest-risk code to share is the domain and data layer. A shared module with clean boundaries — use cases, repositories, models — pays off immediately and de-risks the rest.

**Migrate incrementally.** Existing Android code is extracted into common modules piece by piece. No big-bang rewrite, no feature freeze: every step ships.

**Share UI deliberately with Compose Multiplatform.** Shared screens for flows that are identical across platforms; platform-native components where users expect native behaviour. The decision is made per feature, not by ideology.

**Make the build boring.** Gradle convention plugins, a clear module graph and fast CI keep a multiplatform codebase as easy to work in as a single-platform one.

**Respect iOS developers.** The Swift API surface of shared modules is designed on purpose — readable names, async-friendly APIs, no leaking Kotlin internals.

## Typical stack

Kotlin Multiplatform · Compose Multiplatform · Coroutines & Flow · Ktor · SQLDelight / Room KMP · Koin · kotlinx.serialization · shared ViewModels · Gradle convention plugins

## Where AI helps

Multiplatform work is full of repetitive but precise tasks — expect/actual pairs, platform wiring, test scaffolding, migration of existing code to common modules. That is exactly where an [AI-augmented, test-first workflow](/Portfolio/ai/) shines: the tests define the contract, agents do the heavy lifting, and every diff is reviewed.
