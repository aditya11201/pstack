# Explaining

The reader is smart and new to this codebase. Write for that person.

## The active profile comes first

How a step explains is a content profile. Read the profile before writing:

1. the lesson frontmatter `profile`, if set;
2. otherwise the default in `$HUB/learn-with-me.config.json`;
3. otherwise the profile the user names.

Then follow `references/profiles/<profile>.md`. That guide owns the layer
markers, their order, and the step limit. This file holds the rules that apply
to every profile.

Two profiles ship with the hub:

- `plain-and-technical` (default): an everyday analogy first, then the precise
  terms tied back to it.
- `engineer`: technical and dense; an analogy only where it saves words.

## Rules

- **One idea per step.** If the title needs "and", split the step. A step may
  add one component, one state change, or one failure mode.
- **One name per concept.** Pick the name the code uses, or a plain equivalent,
  and use it in the prose, the diagram, the Details list, and the scenes. Never
  alternate synonyms for variety.
- **Concrete before abstract.** Start with a single run, request, or event,
  with real names and numbers. Generalise after the reader has seen it once.
- **Define jargon on first use.** If the term stays, add it to the Details list.
- **Explain the why.** A component's existence is a tradeoff. Name what would go
  wrong without it.
- **Keep observed and inferred apart.** For a real repo: "The service retries
  twice (observed: `retry.ts`). The second try likely covers a replica failover
  (inference)." Never present inference as fact.
- **Prefer short sentences and active voice.** Present tense. The reader is
  following a live system, not reading a report.
- **Mind the step budget.** Lint rejects a lesson outside its profile's range.
  If the topic needs more, split the lesson or ask the user about switching to
  `engineer`.

## Open and pace the lesson

These rules make a lesson something the reader explores, not a list of facts.

- **Hook before any term.** Open the intro with a task for the reader, a
  surprising result, or a real number from the system. Reason: the reader needs
  a reason to care before a definition.
- **State the real problem with a number.** "The nightly export fails when the
  queue passes 5,000 jobs." Return to it in the last step. Reason: the lesson
  ends by solving the problem it opened with.
- **Show first, name after.** A step shows the behaviour, then names the term.
  Reason: the name attaches to something the reader has already seen.
- **Make it work, then break it with one number.** The first scene shows the
  system working. A later step changes one number, and the system fails. Name
  that number. Reason: a calm baseline makes the failure easy to see, and the
  one changed number names the cause.
- **Same picture, one change.** A later step keeps the previous step's actors
  and scene, and changes one setting. Say which setting changed. Reason: the
  reader learns the picture once, so the change is the only new thing.
- **Small and exact first.** The first scene for an idea has few enough items
  to follow one by one. Show scale after that. Reason: a reader can check a
  small case by eye.
- **Say the reader's doubt, then answer it.** At most once per step, write the
  doubt a careful reader has as one sentence, and answer it in the next
  sentence. Write it as plain prose. Reason: the doubt is answered at the
  moment it appears.
- **Let the reader cause the failure.** Each lesson has at least one failure
  that the reader triggers with a toggle or a slider. Reason: a failure the
  reader causes is remembered; a failure a sentence describes is not.

## Step shape

Adapted from the hub's valid fixture:

- heading `## Step N: <title>`;
- `> **Type:** problem|technique|tradeoff|recap`;
- the layers the profile requires;
- `> **Key idea:** <one sentence>`;
- a short prose paragraph that answers: what is true now, why it exists, and
  what the reader understands now;
- the mermaid diagram;
- the Details list;
- at most one scene, where the dynamic behaviour is the point.

Example of the same fact, written twice:

```text
Weak: The gateway is responsible for the routing of requests to the services.
Better: The gateway reads the path and sends the request to one service. The
service never chooses its own traffic.
```

## Avoid

- "Simply", "basically", "just", "obviously".
- A list of every field or file. Keep what the topic needs; name what you cut.
- Metaphors that are never cashed out. If you call it a "mailroom", say which
  component is the mailroom and where the mail goes.
- A metaphor that the stage cannot show. Each metaphor object must be one actor
  on the stage, or drop the metaphor and describe the system literally.
- A new metaphor in each step. Use one picture for the whole lesson.
- Marketing adjectives and claims the evidence does not support.
- A recap that introduces new material. The recap restates the scoped takeaways.

## Details lines

One line per important node. Explain that node's job in this step, not its whole
class:

```text
- **gateway**: Chooses the service from the path, then stops reading the body.
- **service**: Owns the order list and shapes the response.
```

Every id in a Details list must exist in that step's diagram. Every actor id
should appear as a node somewhere in the lesson.

## Recap

3–5 bullets, one per takeaway from step 1. If a bullet is not visible in the
steps, remove it or add the step.