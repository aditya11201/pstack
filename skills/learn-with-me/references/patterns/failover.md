# Failover

Use when a primary handles writes, a replica can take over, and the reader
should see the switch and what it costs.

## Metaphors

Draw it literally first: `lb` sends writes to `primary`, `primary` copies them
to `replica`, and `probe` tells `lb` which database answers. Most lessons need
no metaphor.

If the lesson uses one, keep it for the whole lesson and map each object to an
actor:

- A backup singer who knows every line but may be a beat behind: the lead is
  `primary`, the backup is `replica`, the stage manager who watches is `probe`,
  and the sound desk that switches microphones is `lb`.
- Two keys to one door: the first key is `primary`, the spare key is
  `replica`. The spare still opens the door, but the room may miss the last
  thing carried in (the writes not yet copied).

## Roles

| Id | Role | Use |
|---|---|---|
| `client` | `client` | The caller |
| `lb` | `load-balancer` | The router that can change its target |
| `primary` | `database` | The write target |
| `replica` | `database` | The copy that can be promoted |
| `probe` | `service` | The health check that detects the failure |

## Diagram skeleton

```mermaid
flowchart LR
  client([Client]) -->|1 request| lb[Router]
  lb -->|2 write| primary[(Primary)]
  lb -->|3 read| replica[(Replica)]
  primary -->|4 replicate| replica
  probe[Health check] -->|5 probe| primary
  probe -->|6 probe| replica
  probe -->|7 report| lb
  lb -->|8 response| client
```

Keep the probe as a node: it explains why the router can make a decision at all.

## Scene

```yaml
title: The primary stops answering
controls:
  - trigger: Send request
  - toggle: { id: primary-down, label: Primary is down, default: false }
timeline:
  - packet: { from: client, to: lb, label: request }
  - when: primary-down
    then:
      - state: { node: primary, to: error }
      - shake: { on: primary }
      - bubble: { on: probe, text: "Primary: no answer" }
      - packet: { from: probe, to: lb, label: unhealthy }
      - packet: { from: lb, to: replica, label: failover write }
      - state: { node: replica, to: busy }
      - bubble: { on: lb, text: "Writes now go to the replica" }
    else:
      - bubble: { on: probe, text: "Primary: healthy" }
      - packet: { from: lb, to: primary, label: write }
      - state: { node: primary, to: busy }
      - packet: { from: primary, to: replica, label: replicate }
  - packet: { from: lb, to: client, label: response }
narration:
  - at: 1
    text: The router gets a write and must pick a database that answers.
```

Only `primary` turns `error`, because only the primary failed. The probe's
bubble shows what the router reads before it chooses.

## What the reader controls

- **Trigger:** sends one request through the router.
- **Toggle:** takes the primary down, so the probe fails and the router switches
  to the replica.
- No slider: the lesson is about a binary failure, not a rate.
- **Failure to cause:** the toggle starts off, so the reader first sees a
  normal write and its copy to the replica. Then the reader takes the primary
  down.

## Suggested quiz

```yaml
question: What can be lost when the router switches to the replica?
options:
  - The schema
  - Writes that had not replicated yet
  - Read traffic
answer: Writes that had not replicated yet
why: The replica is behind by the replication lag, so a promotion can omit the newest writes.
```

Ask the reader to turn the toggle on mid-run and trace how the router learns
about the failure.