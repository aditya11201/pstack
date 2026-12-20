# Request journey

Use when one request crosses several components and the reader should see each
hop and the return path.

## Metaphors

Draw it literally first: one request travels `client` → `gateway` →
`service` → `database`, and the response comes back the same way. Each hop is
one packet. Most lessons need no metaphor.

If the lesson uses one, keep it for the whole lesson and map each object to an
actor:

- A relay race: the baton is the request, and the runners are `client`,
  `gateway`, `service`, and `database`, in that order.
- A parcel passed from counter to counter: each counter is one actor, and the
  stamp each clerk adds is the work that actor does.

## Roles

| Id | Role | Use |
|---|---|---|
| `client` | `client` | The browser, app, or CLI that starts the request |
| `gateway` | `gateway` | The entry point that admits and routes |
| `service` | `service` | The component that owns the behaviour |
| `database` | `database` | The store the service reads and writes |

## Diagram skeleton

```mermaid
flowchart LR
  client([Browser]) -->|1 request| gateway[Gateway]
  gateway -->|2 forward| service[Service]
  service -->|3 query| database[(Database)]
  database -->|4 rows| service
  service -->|5 response| gateway
  gateway -->|6 response| client
```

Add the return edges only in the step that explains the response. Earlier steps
stop at the store.

## Scene

```yaml
title: Where the request spends its time
controls:
  - trigger: Send request
  - toggle: { id: database, label: Store is slow, default: false }
timeline:
  - packet: { from: client, to: gateway, label: request }
  - state: { node: gateway, to: busy }
  - packet: { from: gateway, to: service, label: forward }
  - packet: { from: service, to: database, label: query, ms: 200 }
  - when: database
    then:
      - state: { node: database, to: busy }
      - bubble: { on: database, text: "Slow: 900 ms" }
      - packet: { from: database, to: service, label: rows, ms: 900 }
    else:
      - state: { node: database, to: idle }
      - bubble: { on: database, text: "Fast: 40 ms" }
      - packet: { from: database, to: service, label: rows, ms: 40 }
  - counter: { id: latency, label: Latency, sum: ms }
  - packet: { from: service, to: gateway, label: response }
  - packet: { from: gateway, to: client, label: response }
narration:
  - at: 1
    text: The gateway admits the request and the service asks the store.
  - at: 9
    text: The same path carries the response back.
```

Both branches have three actions, so the narration at 9 lands on the first
response packet on either branch.

## What the reader controls

- **Trigger:** sends one request down the path.
- **Toggle:** makes the store slow, so the same hops take longer and the latency
  counter grows.
- No slider: the lesson is about the path, not the arrival rate.
- **Failure to cause:** the store starts fast. The reader makes it slow and
  sees the latency counter jump from 240 ms to 1,100 ms.

## Suggested quiz

```yaml
question: Which component turns stored rows into the response?
options:
  - The client
  - The gateway
  - The service
answer: The service
why: The store returns rows; the service owns the shape of the response.
```

Use the hop count as the challenge variant: keep latency under a budget by
leaving the slow toggle off.