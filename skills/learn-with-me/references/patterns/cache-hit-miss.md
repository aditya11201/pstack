# Cache hit and miss

Use when a fast store sits in front of a slower one and the reader should see
both outcomes from one control.

## Metaphors

Draw it literally first: `gateway` asks `cache` first. On a hit, `cache`
answers, for 40 ms in total. On a miss, the request continues to `database`,
for 620 ms in total. Most lessons need no metaphor.

If the lesson uses one, keep it for the whole lesson and map each object to an
actor:

- A desk drawer of recent answers next to the filing cabinet: the person
  asking is `gateway`, the drawer is `cache`, and the cabinet is `database`.
- A fridge shelf in front of the shop's storeroom: the cook is `gateway`, the
  shelf is `cache`, and the storeroom is `database`.

## Roles

| Id | Role | Use |
|---|---|---|
| `client` | `client` | The caller |
| `gateway` | `gateway` | The component that checks the cache first |
| `cache` | `cache` | The fast store |
| `database` | `database` | The slower source of truth |

## Diagram skeleton

```mermaid
flowchart LR
  client([Client]) -->|1 request| gateway[Gateway]
  gateway -->|2 lookup| cache[Cache]
  cache -->|3 hit| gateway
  cache -->|4 miss| database[(Database)]
  database -->|5 rows| gateway
  gateway -->|6 response| client
```

Keep the cache branch as one node; the hit and miss paths are edges in the
scene, not separate diagrams.

## Scene

```yaml
title: Cache miss versus hit
controls:
  - trigger: Send request
  - toggle: { id: cache, label: Cache warm, default: true }
  - slider: { id: rps, label: Requests per second, min: 1, max: 50, default: 5 }
timeline:
  - packet: { from: client, to: gateway, label: request }
  - state: { node: gateway, to: busy }
  - when: cache
    then:
      - packet: { from: gateway, to: cache, label: lookup, ms: 20 }
      - bubble: { on: cache, text: "Hit" }
      - packet: { from: cache, to: gateway, label: hit, ms: 20 }
    else:
      - packet: { from: gateway, to: cache, label: lookup, ms: 20 }
      - bubble: { on: cache, text: "Miss" }
      - packet: { from: cache, to: database, label: query, ms: 300 }
      - state: { node: database, to: busy }
      - packet: { from: database, to: gateway, label: rows, ms: 300 }
  - gauge: { node: gateway, value: rps }
  - counter: { id: latency, label: Latency, sum: ms }
  - packet: { from: gateway, to: client, label: response }
narration:
  - at: 1
    text: The gateway checks the cache before it asks the database.
  - at: 4
    text: The cache answers hit or miss, and that answer decides the path.
```

Both branches start with the same lookup, so the reader sees the cause (the
hit or miss bubble) before the effect. The narration at 4 lands on that bubble
on either branch.

## What the reader controls

- **Trigger:** sends one request.
- **Toggle:** switches the cache between warm and cold. Warm, the request
  skips the database.
- **Slider:** raises the request rate and the gateway's load gauge; the latency
  counter shows the cost of a cold cache.
- **Failure to cause:** the cache starts warm, so the latency counter shows
  40 ms. The reader turns it cold, as after a restart, and sees 620 ms.

## Suggested challenge

```yaml
goal: { counter: latency, below: 200 }
hint: The slow hop only disappears when the cache answers.
why: A cache lowers latency only when the hit rate removes the store from the common path.
```

Ask the reader to run once cold and once warm, then compare the counter.