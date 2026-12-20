# Queue under load

Use when the lesson is about buffering, backpressure, and what happens when
arrivals outpace workers.

## Metaphors

Draw it literally first: requests flow from `users` through `lb` into
`queue`, `worker` takes them one at a time, and the bubble on `queue` shows the
depth. Most lessons need no metaphor.

If the lesson uses one, keep it for the whole lesson and map each object to an
actor:

- A line at a ticket counter: the people are requests, the line is `queue`,
  the clerk is `worker`.
- Rain into a bucket with a small drain: the rain is `users`, the bucket is
  `queue`, the drain is `worker`, and the water level is the depth.

## Roles

| Id | Role | Use |
|---|---|---|
| `users` | `user` | The source of work |
| `lb` | `load-balancer` | The front door that admits traffic |
| `queue` | `queue` | The buffer |
| `worker` | `worker` | The consumer that drains the buffer |
| `database` | `database` | The durable sink |

## Diagram skeleton

```mermaid
flowchart LR
  users([Users]) -->|1 request| lb[Load balancer]
  lb -->|2 enqueue| queue[[Work queue]]
  queue -->|3 pull| worker[Worker]
  worker -->|4 write| database[(Database)]
```

Show the queue depth as a bubble on the queue, not as extra nodes. One worker
node stands for the fleet.

## Stage

```yaml
title: Why the queue grows
stage:
  grid: [14, 6]
  place:
    - { actor: users, at: [1, 3] }
    - { actor: lb, at: [4, 3] }
    - { actor: queue, at: [7, 3] }
    - { actor: worker, at: [10, 3] }
    - { actor: database, at: [13, 3] }
controls:
  - trigger: Send requests
  - slider: { id: rps, label: Requests per second, min: 1, max: 100, default: 10 }
timeline:
  - spawn: { token: request, from: users, to: lb, every: rps }
  - bubble: { on: queue, text: "Depth: {queue}" }
  - when: { rps: ">60" }
    then:
      - state: { node: worker, to: queued }
      - bubble: { on: worker, text: "Over capacity: 60/s" }
      - glow: { on: queue }
    else:
      - state: { node: worker, to: busy }
      - bubble: { on: worker, text: "Keeping up" }
narration:
  - at: 1
    text: Each tick adds one request at the rate the slider sets.
  - at: 3
    text: The worker takes one request at a time; the slider decides if it keeps up.
```

The text for each branch is a `bubble` inside that branch, so the narration at
3 is true on both branches.

## What the reader controls

- **Trigger:** starts the stream of requests.
- **Slider:** sets the arrival rate. At or below 60 the worker keeps up; above
  60 it turns queued and the queue bubble grows.
- No toggle: the point is volume, not a branch.
- **Failure to cause:** the default rate (10) keeps up. The reader raises the
  slider past 60 and watches the depth grow. Start the step with the working
  default.

## Suggested challenge

Keep the worker out of the queued state while the stream runs, then raise the
slider until it flips. Ask the reader what a growing depth says about the
worker, not the users.

## Suggested quiz

```yaml
question: The queue depth keeps rising. What does that tell you?
options:
  - The users are sending too few requests
  - Arrivals are outrunning the worker
  - The database is empty
answer: Arrivals are outrunning the worker
why: A steady queue depth means the service rate is lower than the arrival rate.
```