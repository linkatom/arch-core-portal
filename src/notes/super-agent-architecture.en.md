## Why Layering Matters: Preventing Shortcut Chaos

When multiple AI agents and local compute nodes run in parallel, two failure modes appear almost immediately:

1. **Humans reaching straight into low-level workers**, bypassing decomposition and review so nobody remembers which decision produced which artifact.
2. **Agents publishing autonomously**, pushing unreviewed intermediate drafts to public platforms or repositories.

In Muse Office, collaboration is divided into **five strict layers (L0–L4)** where each layer speaks only to its immediate neighbours:

| Layer | Name | Responsibility | Boundary |
| --- | --- | --- | --- |
| L0 | Human Decision Maker | Sets goals, grants authority, signs off | Acts through L1; never bypasses to L3/L4 |
| L1 | Human–Agent Interface | Intake, approval prompts, shared board | Channel & board; does not decide for L0 |
| L2 | Intelligent Orchestration | Understands, decomposes, dispatches, reviews | Reads public resources; never auto-publishes |
| L3 | Distributed Execution Nodes | Local agents collaborating on work | Receives tasks; no direct external account access |
| L4 | Local Capabilities & Resources | Compute, tools, data, scoped Web/API | Isolated per node; reports up via L3 |

## Two Chains and One Shared Resource Branch

- **Downward dispatch**: `L0 → L1 → L2 → L3 → L4`, passing goals and context strictly layer by layer.
- **Upward reporting**: `L4 → L3 → L2 → L1 → L0`. Self-reported completion from a worker is never final.
- **Shared resource branch**: External platforms (GitHub, media channels) and auxiliary models live outside L4. Signals curated by the human at L1 become board items; L2 retrieves context from those items and attaches it to work orders sent to L3.

## The Seven-Step Closed Loop

Presented as seven stages on the board, though step 4 nests inside step 3 and step 6 is a conditional branch:

1. **Submitted (L1)** — Goal enters from the front desk with explicit authorization.
2. **Decomposed (L2)** — A lead agent breaks the goal into subtasks and assigns roles.
3. **Executing (L3)** — Local or remote execution nodes carry out the work.
4. **Resource Calls (L3 ↔ L4)** — Repeated tool and data calls inside step 3, returning cleanly through L3.
5. **In Review (L2)** — Lead checks deliverable integrity and acceptance criteria.
6. **Rework (Conditional)** — Rejected deliverables carry written notes back to L3.
7. **Delivered (L0)** — **Even after lead review passes, external release returns to L1 for manual human sign-off.**

## Why a Spatial Studio Instead of Admin Tables

Flat admin tables hide bottlenecks inside scrolling logs. Placing the owner desk, three peer lead stations, shared boards, execution nodes and deliverable cabinets inside one 3D studio turns "who is busy, where handoffs wait, and what needs sign-off" into a glanceable spatial state.
