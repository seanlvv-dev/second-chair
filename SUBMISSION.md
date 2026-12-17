# Second Chair
**One-liner:** A rehearsal planner that protects the person who would otherwise wait longest.

## Problem
A cast can squeeze seven scenes into one evening and still waste an hour of one performer's time. A room calendar reveals collisions but not who sits through the gaps. That matters when a student has a long trip home.

## Solution
A stage manager marks availability and the cast of each scene. Second Chair ranks possible schedules by how much work fits, then by the longest individual wait. Only after protecting the worst-off performer does it minimize total idle time and the finishing time. Each person gets a separate call time. The director can see who would need to be asked before an unscheduled scene can fit.

## Implementation and evidence
A bounded branch-and-bound solver runs in vanilla JavaScript. The included fictional rehearsal fits seven scenes; cancelling one actor leaves four. Nothing silently overrides a person's availability. The call sheet can be printed or saved as text. No account, server or personal calendar is required.

## What remains
The current model has one room and equal-length scenes. An important next test is whether performers prefer a shorter wait or an earlier departure when those goals conflict.

## Draft disclosure and handoff
An internal AI assistant drafted the concept, interface, solver, example data, tests, local screen recording and this text. No external service or pre-existing theatre data is required. Before publishing, replace this paragraph with an accurate breakdown that preserves AI credit and identifies the entrant's substantial decisions, implementation and tests. Add the real team details, demo and source links. Do not claim a rehearsal took place based on this fixture.
