# learn-with-me: explorable 2D visuals

Status: draft for approval. Date: 2026-12-21.

## 1. Goal

A visual lesson must teach the way the interactive articles on samwho.dev teach. The lesson starts from one concrete case. It draws the system as a simple picture. The reader plays with that picture, step by step, and each step adds one idea. 3D becomes an opt-in for each lesson.

Today the lessons feel weak. The analogy is only in the text, the visuals carry little meaning, and the three.js stage adds little.

## 2. Evidence

Research data is outside every repo, because it contains another author's work. Do not commit it.

- `~/projects/learn-with-me-research/samwho/<slug>/notes.md`: one study per article (hashing, big-o, bloom-filters, load-balancing, memory-allocation, reservoir-sampling, turing-machines, plus the hashing and allocator playgrounds). `/ping` is a contact page, not an article.
- `~/projects/learn-with-me-research/samwho/tools/`: the fetch and capture scripts. Rerun them to refresh the evidence.
- `~/projects/learn-with-me-research/audit/inventory.md`: how learn-with-me teaches and renders today, with file and line evidence.

Licence: samwho.dev shows no licence on any page that we checked, and the site source is not public. Treat all text, code, art, colours, and characters as all rights reserved. This spec copies none of them. It reuses teaching patterns only, and every example is invented.

## 3. The main finding: draw the system, not a metaphor

The articles almost never use an outside analogy. Six of the seven articles draw the real system as a literal, simple picture. A dot is a request. A tube of slots is a queue. A square is a byte. A row of circles is a bit array. The prose gives each term the same colour as its shape, so the prose is the legend.

The one real analogy is in reservoir-sampling: a deck of cards is the stream, the hand is the buffer, and the discard pile is the dropped items. The widget draws each of those objects. No analogy stays in the text only.

Today learn-with-me does the opposite. The analogy lives only in the "plain words" layer. A rule forbids the diagram from using it (`plain-and-technical.md:57`). One lesson uses seven different analogies in seven steps. That is the "flat analogy" problem.

Decision: the plain layer stays, but it becomes "the concrete picture first". The picture is the literal system drawn simply. Use an everyday analogy only when the widget can draw each of its objects, and use one analogy world in each lesson.

## 4. Pattern catalog

One line for each pattern, with the articles where it appears. `2026-12-21-learn-with-me-explorable-visuals-catalog.md` gives each pattern its "when", "why", an invented software example, and the gap: what learn-with-me does now and what it should do.

| # | Pattern | Seen in |
|---|---|---|
| P1 | Same widget, one setting changed: the reader learns the controls once, so each new widget shows only the change. | all seven |
| P2 | One meaning, one colour, on every widget, and the prose is the legend (term words have the colour and a small icon of their shape). | hashing, big-o, bloom, memory, turing, load-balancing |
| P3 | A short aside says the reader's doubt or wrong guess, and the next paragraph or widget answers it. | all seven |
| P4 | The reader causes the failure: normal use fills a structure until it fails, or a preset button makes a rare failure certain. | hashing, bloom, load-balancing |
| P5 | Make it work, then break it with one number. A calm baseline makes the failure easy to see. | load-balancing, big-o |
| P6 | Record the run, then scrub. Every step is a saved snapshot, so back is as cheap as next. | memory, turing, big-o |
| P7 | One step is one smallest action, and the parts that the step changed get an outline. | memory, turing |
| P8 | Show the cause before the effect: the header prints the call with real values, a pointer shows what runs next, and motion goes from the cause to the effect. | hashing, turing |
| P9 | A call rail shows past, current, and next operations as text that the reader can click. | memory |
| P10 | Prose links drive the widget: a word in a sentence sets the widget to the state that the sentence describes. | bloom, memory |
| P11 | Small and exact first, then the same view at real scale, one zoom level for each widget. | hashing, big-o, memory |
| P12 | Draw the resource, its limit, and its waste: cells for capacity, a capacity line on a rate chart, dropped items greyed out where they were. | memory, reservoir, load-balancing |
| P13 | Fixed scale sized for the worst case, so a cheap run leaves empty space that the reader can see. | big-o |
| P14 | Failure that is easy to see: a distinct colour and a distinct motion (red, then falls away). Wait time shows as colour on each item. | load-balancing |
| P15 | Show the hidden inputs of a decision on the stage (weights, scores, the random number). | load-balancing, reservoir |
| P16 | Predict before reveal: a preview before commit, a slider that reveals a curve only up to the thumb, the reader as the data source. | bloom, big-o |
| P17 | A misleading first view, then the full view: a fair-looking game, then the exact odds, or a good median, then the bad tail. | reservoir, load-balancing |
| P18 | Many runs make a distribution visible ("run 100 times" fills tally bars). | reservoir, hashing |
| P19 | Same inputs side by side, so luck cannot explain the difference. | hashing, turing |
| P20 | Feel it before you name it: run it, see it, then name it. Real numbers before the mechanism. | big-o, bloom, load-balancing |
| P21 | The map before the motion: state the rules or the data layout in a still view before anything moves. | reservoir, turing |
| P22 | Real-system bookends: the real problem appears in the middle with numbers, and the last widget solves it with its cost. A free playground comes last. | reservoir, turing, load-balancing |
| P23 | Keep the actors in view: a fixed viewpoint with a moving world, sticky controls, and arrows to off-screen pointers. | turing |

Accessibility in the articles: all controls are native buttons and range inputs. Most widgets have a live region or a changing label. Reduced motion makes changes instant but keeps colour. Without JavaScript every widget disappears and only a warning shows. learn-with-me must do better than that (section 7.6).

## 5. Gaps in learn-with-me today

Ranked by how much each gap hurts understanding. The evidence is in `inventory.md`.

1. The analogy is never drawn, and a rule forbids it. One lesson changes the analogy at every step.
2. The build-up breaks on the stage. Every actor shows from step 1, so step 1 of a real lesson shows 9 shapes and 7 of them do nothing yet.
3. A scene cannot go step by step. One click runs the whole timeline, with no back, next, or scrub. Narration is counted across both branches of a toggle, so both real lessons show the wrong text on one branch.
4. The visual channels carry little meaning. Every packet has the same colour, `ms` changes a pause and not the speed, four roles share one shape, and success has no state of its own.
5. There is no real predict-before-reveal. Quiz and order blocks render as static cards that print the answer next to the question.

Smaller gaps: prose and visuals sit in separate columns. Without WebGL the reader loses every scene. Without JavaScript only step 1 shows. Steps often add two ideas at a time.

## 6. Design

### 6.1 Default and opt-in

- The default stage is a 2D SVG widget, placed inline between prose paragraphs.
- A lesson opts into 3D with `stage: 3d` in frontmatter. Only then does the page load three.js, and only then does the skill load `threejs-web`.
- One scene schema serves both. A recorder turns a scene into frames, a 2D renderer draws the frames, and the 3D stage replays the same frames.

Reason: one schema keeps every lesson valid in both modes, and the scene engine already calls the stage through optional methods (`engine.mjs`), so it does not depend on three.js.

### 6.2 Data shape

```text
Scene    = { kind, title, actors?, controls, timeline | sim, narration?, seed? }
kind     = flow | slots | stepper | split | chart
Frame    = { index, call, changed: id[], actors: { [id]: ActorState }, tokens: Token[], text }
ActorState = { state: idle|busy|ok|error|queued, value?, items?: Item[] }
Recording  = Frame[]            # computed once per control setting, deterministic from seed
```

- The recorder runs the timeline once and saves one frame for each step. The controls only choose a frame index. Reason: back, next, and scrub are exact and cheap (P6).
- A toggle or slider that changes the setup makes a new recording. The new recording uses the same seed, so only the setting changes (P1, P19).
- Narration and bubbles attach to timeline entries, not to a global count. Reason: this removes the branch bug in gap 3.
- `ok` joins the states. Reason: success must not borrow `busy`.

### 6.3 Widget kinds

Five kinds cover the eight patterns and the new ones. Each kind is one renderer. Keep the set small: a polished small set is better than many rough kinds.

| Kind | Picture | Reader controls | Covers |
|---|---|---|---|
| `flow` | Actors as labelled boxes, edges as lines, tokens as dots that travel. The header prints the current hop as a call (`gateway → orders: GET /orders/42`). | back, next, scrub, play, reset; a failure button; toggles | request-journey, auth-flow, cache-hit-miss, failover, fan-out |
| `slots` | A strip of cells for a fixed resource (queue, pool, buffer, worker slots). Items fill cells; dropped items grey out in place; a capacity mark. | back, next, scrub, play; a load slider that re-records | queue-under-load; new: connection pool, rate limiter, backpressure |
| `stepper` | A rule or stage table with three pointers: next action, current state, current input. | back, next, scrub, play | pipeline; new: state machine, job runner, retry policy |
| `split` | One bar or column for each target, with a tally; a "run 100 times" button. | weight slider, run many, reset | rollout; new: load spread, sharding by hash, canary |
| `chart` | A line family with one slider; the curve shows only up to the thumb; an optional capacity line; static recorded data is allowed. | one slider | new: latency over load, error rate against size, any tradeoff |

`compare` is a layout, not a kind. It puts two widgets of the same kind side by side with the same input and one changed setting (P19).

Pattern mapping:

- request-journey: `flow`, one hop for each step, header prints the call.
- auth-flow: `flow`; the token is a visible item that the reader can expire with a preset button (P4).
- cache-hit-miss: `compare` of two `flow` widgets with the same requests, cache off and on, with a hit counter.
- failover: `flow`; the reader presses "stop primary" (P4, P5).
- fan-out: `flow` plus a tally of deliveries for each consumer.
- queue-under-load: `slots` with a capacity mark; a load slider; dropped items grey out (P12, P14).
- rollout: `split` with a traffic slider and a fixed request set; errors counted for each version.
- pipeline: `stepper`, one stage for each step, pointers show the next job.

### 6.4 Analogy and picture rules

1. Draw the system literally first. A request is a dot, a queue is a row of slots, a service is a box. Reason: a true picture never needs to be "broken" later.
2. Use an everyday analogy only when the widget draws each of its objects, and map each object to one actor id. Reason: an analogy that only the text holds is the flat analogy of gap 1.
3. Use one analogy world in each lesson. This is a rule, not a preference. Reason: a new world at each step makes the reader learn a new map each time.
4. Say where the picture or analogy stops holding, in the step where it stops. Reason: the limit is part of the lesson.
5. Labels stay real names. A drawn analogy object gets the real name as its label and the analogy word in the prose.

### 6.5 Animation rules

1. Motion means something: it goes from the cause to the effect. Nothing moves for decoration. Reason: the eye follows motion, so decorative motion pulls attention away.
2. One thing changes for each step, and the changed parts get an outline (P7).
3. Failure has its own colour and its own motion. Reason: a reader who skims must still see each failure (P14).
4. Wait time shows as colour on each item, from calm to alarm. Reason: a backlog becomes visible without a chart.
5. The viewpoint stays fixed. The world moves under it.
6. With reduced motion, frames change at once and colour stays.

### 6.6 Colour rules

- One meaning has one colour in the whole lesson: request, response, error, ok, and each actor role. Reason: the reader learns the key once (P2).
- Term words in the prose get the same colour and a small mark of their shape. Reason: the prose becomes the legend.
- Themes own the actual colour values. A lesson assigns roles, never colours.

### 6.7 Prose and widget links

- A prose chip names an actor or a frame, for example `[[gateway]]` or `[[step 4]]`. Activating a chip rings the actor or sets the widget to that frame (P10). The exact syntax must stay plain Markdown, because lint forbids raw HTML and MDX.
- Each step reads in this order: one hook sentence, the widget, the explanation, an optional doubt-and-answer.

### 6.8 Predict before reveal

- A `predict` block sits before the widget. It has 2 to 4 options. The answer and the reason stay hidden until the reader chooses. Then the widget runs.
- A `chart` reveals its curve only up to the slider thumb (P16).
- A lesson may show a misleading first view and then the full view (P17).

### 6.9 Page layout

- One reading column (about 70 characters wide). Widgets sit in the column and may be wider than the text, up to about 960 px.
- The lesson is one scrolling article. Each step is a section with its heading, the "In plain words" and "Technically" lines, the Key idea, the widget, and the prose. A thin sticky rail shows progress through the steps. Arrow keys still jump between steps when focus is not inside a widget.
- The mermaid diagram stays as a collapsible "Map" under each widget. It is the static view, and lint still reads node ids from it.
- The Details list renders as the tooltip for each actor and as a list under the Map.

### 6.10 Accessibility

- All controls are native buttons and range inputs. Inside a focused widget, Left and Right step the frames.
- A polite live region reads each frame's `text`, for example "Step 3 of 9: the gateway sends the request to the orders service". The articles miss this in places, so learn-with-me adds it everywhere.
- Without JavaScript, the build renders the first and the last frame of each widget as static SVG and lists every frame's text. Reason: the articles show nothing without JavaScript, and a lesson must stay readable.
- Without WebGL, a `stage: 3d` lesson falls back to the 2D widget, not to an empty panel.

## 7. Hub changes

Sizes are guesses: S is up to 1 day, M is 2 to 4 days, L is 1 to 2 weeks.

| # | Change | Size |
|---|---|---|
| H1 | Recorder: compile the scene timeline into a deterministic `Recording` from a seed. Attach narration to entries. | M |
| H2 | 2D SVG renderer for `flow`, `slots`, `stepper`, `split`, `chart`, plus the `compare` layout. | L |
| H3 | Step controls: reset, back, scrub, next, play, speed (one clock for the page), call rail. | M |
| H4 | Schema: `kind`, `ok` state, `seed`, `predict`, per-entry `call`, `capacity`, chart data. | M |
| H5 | Prose chips: a Markdown syntax, parser support, and the link to the widget. | M |
| H6 | Page layout: one column, step sections, sticky rail, collapsible Map. | M |
| H7 | Live `predict` and quiz blocks that hide the answer; add lint rule 14. | M |
| H8 | No-JS static frames, live region, and reduced motion as instant frames. | M |
| H9 | `stage: 2d | 3d` frontmatter; load three.js only for `3d`; show only the step's actors in 3D. | S to M |
| H10 | Lint: fields for each kind, chip ids exist, narration on entries, at most one new node for each step, Type and Key idea present. | M |
| H11 | Themes: 2D tokens with distinct role hues, state colours with `ok`, token colours; contrast check. | S |
| H12 | Tests: units for the recorder and each renderer; e2e for 2D; keep the 3D e2e tests on a `stage: 3d` demo; update the skill test. | M |
| H13 | Migrate the template, the demo lessons, and the two real lessons. | M |

Order of delivery, each unit ends in a check:

1. Prototype in throwaway HTML: step 6 of `mr3-architecture-flow` as a `flow` widget, and one `slots` widget. Compare them with the current stage before any hub code. Reason: a wrong layout is cheaper to find in a throwaway file.
2. H1, H3, H4 (part), H2 `flow` only, H6, behind `stage: 2d`, on one demo lesson. Check: the e2e scene tests pass against the 2D stage.
3. H2 other kinds, `compare`, H11.
4. H5, H7, H8.
5. H9 and H10: make `2d` the default, make 3D opt-in, then H13 and H12.

## 8. Guide changes

Guide changes that need no hub change (Phase 4 of this work, after approval):

- `explaining.md`: hook rules (a task, a surprise, or a real number before any definition; show first, name after; make it work, then break it with one number); write the reader's doubt as one sentence and answer it at once; the same picture returns with one change.
- `profiles/plain-and-technical.md`: the plain layer is the concrete picture; an analogy only when it maps to actors; one world for each lesson as a rule; say where it stops.
- `profiles/engineer.md`: the literal picture and real numbers first.
- `patterns/*.md`: keep `## Metaphors` (the test pins it), but lead with the literal picture; add the failure the reader can cause with the existing toggle or slider; write narration that is true on both branches, or use a `bubble` inside each branch.
- `visual-system.md` and `interactive.md`, analogy and pacing parts only: one meaning one colour within the existing tokens; motion from cause to effect; reuse the same scene across steps with one changed setting; "make it work, then break it" with a slider.
- `SKILL.md` step 3: `threejs-web` and a custom `stage.mjs` become opt-in. The automatic stage stays.

Guide changes that need the hub first:

- `interactive.md` and `stage-authoring.md`: the widget kinds, controls, chips, and `predict` (H2 to H7).
- `visual-system.md`: the one-column layout (H6) and the 2D tokens (H11).
- `gamification.md`: live predict blocks (H7).
- `diagrams.md`: actors that appear one step at a time (H9), and the Map role (H6).
- `content-shape.md` and `templates/lesson.md`: the new frontmatter and scene fields (H4, H9).

## 9. What chat mode gains

Step 1b explains in text, so it takes the rules that need no renderer:

- Start from one concrete case, with real names and numbers.
- Draw the literal picture as a small text or mermaid frame, and redraw the same frame at each step with one change marked.
- Use an analogy only when each of its objects maps to one real part, and keep one analogy for the whole answer.
- Make it work, then break it with one number.
- Say the reader's likely doubt in one sentence, then answer it.
- Name each term after the reader has seen what it does.

## 10. Migration

- Until step 5 of section 7, all lessons keep the current 3D stage.
- After step 5, a lesson with no `stage` field renders in 2D. The recorder reads the existing scene primitives, so current scenes render without edits as `flow` widgets.
- A lesson with a `stage.mjs` must declare `stage: 3d`. Lint enforces this.
- Rewrite the two real lessons: one analogy world, Type and Key idea on each step, one idea for each step, narration that is true on each branch.

## 11. Decisions for the operator

1. Approve the main finding: the concrete picture comes first, and an analogy is allowed only when the widget draws it.
2. Approve 2D as the default, with `stage: 3d` as an opt-in.
3. Approve the five widget kinds as the first set.
4. Approve the one-column, one-article layout in place of the three-column stage.
5. Approve the prototype as the first hub step.
