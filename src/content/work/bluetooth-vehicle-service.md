---
title: The Bluetooth communication service between app and car
description: Designing the main Bluetooth service that lets the Stellantis Android app talk directly to the vehicle — reliable connections, background work and testable protocols.
client: Stellantis
role: Senior Android Developer
period: 2022 — 2023
outcome: Designed and built the app's main Bluetooth communication layer with the vehicle.
tags: [Bluetooth LE, Kotlin, Coroutines, Android services, Automotive]
order: 3
size: sm
---

## The problem

Some interactions with a car have to work **without the cloud**: near the vehicle, in a garage with no coverage, in real time. That means talking to the car directly over Bluetooth — one of the most fragile APIs on Android, with behaviour that varies by OS version, manufacturer and power-saving policy.

## My role

I designed and developed the app's main Bluetooth communication service, and reviewed and mentored the developers building features on top of it.

## Approach

- **One owner for the connection.** A single service owns the connection lifecycle — scan, connect, bond, reconnect, tear down — so features never touch the Bluetooth stack directly.
- **Coroutines and Flow as the API.** Features consume connection state and messages as streams and send commands through suspend functions with timeouts and retries built in.
- **Protocol separated from transport.** Message encoding lives apart from the Bluetooth plumbing, so it is fully unit-testable without a car.
- **Defensive by default.** Permissions, background limits, OEM quirks and adapter state changes are handled centrally and surfaced to the UI as clear states.

## Result

A stable foundation other teams could build on, and a codebase where Bluetooth bugs are found in tests instead of in car parks. Connection reliability, stability and maintainability all improved noticeably.
