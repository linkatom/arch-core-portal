## Why We Need Glanceable Multi-Agent Monitoring

When several agent sessions run in parallel across terminals, it takes seconds to lose track of the big picture: which session is looping, which subtask is stuck waiting on a tool, and which one is blocked awaiting human approval.

One compelling concept for "Agent Galaxy Visualization" captures the essence of an agent’s heartbeat as a single loop—**Think → Tool → Result → Loop**—and maps concurrent sessions onto orbital rings designed as a passive, glanceable second-screen monitor.

## Breaking Down the Visual Encoding

Rather than stacking cards of text logs, the design encodes operational state directly into geometry:

| Visual Channel | Encoded Signal | Intent |
| --- | --- | --- |
| Central Star | Primary orchestrator | Anchors every running session |
| Orbital Rings | Project scopes (`atlas`, `ledger`, etc.) | One orbit per active project |
| Planet Size | Cumulative step count (`STEPS`) | Heavy, long-running jobs read larger |
| Spin Speed | Activity state | Fast when working, nearly still when idle |
| Center Number | Loop iteration (`LOOP COUNT`) | Separates loop count from total steps |
| Radial Rays | Individual `TOOL CALL` invocations | Shows bursts of external tool activity |
| Expanding Ripples | `WAITING` for human sign-off | Catches attention in peripheral vision |
| Orbiting Moonlet | Background shell or subagent | Splits out on launch, returns when done |

## Practical Path and Known Limits

Architecturally, the telemetry pipeline stays minimal: **Agent lifecycle hooks → lightweight local server → browser canvas**.

The real constraint shows up at scale: **once projects and concurrent threads multiply, an unconstrained galaxy turns visually noisy.** Its goal is showing "how busy everything is," not strict operational triage.

## How This Informed Our Own Work

That boundary is exactly why **ARCH·CORE** and **Muse Office** took two distinct paths:

- For **long-term domains and project topology**, we keep a restrained 2D ephemeris plate (four fixed Keplerian orbits and 45° leader shelves) so visual order holds;
- For **live task dispatch, handoff and approval gates**, we place agents inside a room-bounded 3D studio where desks, trays and doors naturally partition attention.
