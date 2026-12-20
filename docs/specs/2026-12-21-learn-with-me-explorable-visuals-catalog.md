# Pattern catalog and gap list

Companion to `2026-12-21-learn-with-me-explorable-visuals.md`. Each pattern comes from the samwho.dev study notes. All text is original and every example is invented. "Now" is what learn-with-me does today (evidence in `inventory.md`). "Should" is the target.

### P1. Same widget, one setting changed
- When: you compare variants of one mechanism, or grow a toy into a real system.
- Why: the reader learns the controls once, so the only thing that can explain a new result is the one changed setting.
- Example: the same three-service checkout flow appears in steps 2, 3, and 4. Only the retry count changes: 0, then 1, then 3.
- Now: each step may write a new scene with new controls. Two real lessons never reuse a scene.
- Should: a step reuses the previous step's widget and changes one setting. The prose names the setting.

### P2. One meaning, one colour; the prose is the legend
- When: several kinds of thing (request, response, error, roles) appear in more than one widget.
- Why: the reader learns the key once, and a sentence teaches each colour when it first uses the word.
- Example: "Each **request** (green dot) waits in the **queue** (grey slots) until a **worker** (blue box) is free."
- Now: every packet has one colour; mermaid has no colour; four roles share one shape in the paper theme.
- Should: fixed colours for each token kind and role across the lesson; term words carry the same colour and a small shape mark.

### P3. Say the reader's doubt, then answer it
- When: right after a result that a careful reader would question or misread.
- Why: the doubt is answered at the moment it appears, so the reader does not build on a wrong idea.
- Example: "Why not just add more workers? Because the database behind them has 20 connections, and step 5 shows what happens at 21."
- Now: no rule asks for it.
- Should: at most one short doubt-and-answer in each step, written as prose. A styled aside waits for hub support.

### P4. The reader causes the failure
- When: you teach a worst case, an overload, or an attack.
- Why: a failure that the reader causes is remembered; a failure that a sentence describes is not.
- Example: a "send 50 requests" button fills a rate limiter's token bucket until the next request gets 429.
- Now: patterns have a failure toggle, but the lessons rarely use one, and a toggle takes effect only on the next run.
- Should: every lesson has one failure that the reader triggers, with a preset button when the failure is rare.

### P5. Make it work, then break it with one number
- When: you introduce the problem that a mechanism solves.
- Why: a calm baseline makes the failure obvious, and the one changed number names the cause.
- Example: one worker handles 2 jobs per second; the step changes arrivals from 2 to 3 per second, and the queue starts to grow.
- Now: no rule; the real lessons start from the full system.
- Should: the first scene shows the system working; the next changes one number and it fails.

### P6. Record the run, then scrub
- When: a process runs in discrete steps and the reader must go back and forward.
- Why: every step is exact, and back costs the same as next.
- Example: a CI run of 6 jobs is recorded once; the reader drags the scrubber to the job that failed and back to the job before it.
- Now: one click runs the whole timeline; only Replay and Pause exist.
- Should: the recorder saves frames; controls are reset, back, scrub, next, play.

### P7. One step is one smallest action; outline what changed
- When: the reader steps through operations on a busy picture.
- Why: the outline shows exactly what this step touched, so the eye does not compare two frames.
- Example: "lease connection 3" outlines slot 3 in the pool; "release connection 3" outlines it in the release colour.
- Now: a step can run several hops; nothing marks the change.
- Should: one timeline entry for each frame, and a changed-parts outline.

### P8. Show the cause before the effect
- When: the next action depends on a decision or a lookup.
- Why: the reader can predict the next move from the screen.
- Example: the header prints `router.pick(["a","b","c"]) → b (fewest open requests: 1)` before the request moves to b.
- Now: narration lines are free text and can show on the wrong branch.
- Should: each frame has a `call` line with real values, and motion runs from the cause to the effect.

### P9. A call rail
- When: the steps are named operations.
- Why: the reader sees past, current, and next calls as text and can jump to any of them.
- Example: `enqueue(a) · enqueue(b) · dequeue() · enqueue(c)` above a queue widget, with the current call marked.
- Now: a text frame list shows only under reduced motion.
- Should: the call rail is part of the step controls.

### P10. Prose links drive the widget
- When: a sentence talks about one actor or one moment.
- Why: text and picture cannot drift apart.
- Example: "At [[step 4]], the [[cache]] misses, so the request continues to the [[database]]."
- Now: no link between prose and stage.
- Should: Markdown chips that ring an actor or set a frame.

### P11. Small and exact first, then real scale
- When: an idea must be understood in one case but proven over many.
- Why: a tiny case can be followed item by item; the same view at scale shows the general truth.
- Example: 8 requests spread over 3 servers, item by item; then 10,000 requests over 30 servers as bars.
- Now: no rule.
- Should: the first widget for an idea is small enough to follow by eye.

### P12. Draw the resource, its limit, and its waste
- When: the subject is a limited resource (pool, queue, budget, memory).
- Why: cells make amount, gaps, and limits visible at once; grey items show what was dropped.
- Example: a 10-slot job queue with a capacity mark; the 11th job greys out in place and stays visible.
- Now: `{queue}` counts tokens in flight; tokens never wait at a node.
- Should: the `slots` kind with capacity and greyed drops.

### P13. Fixed scale for the worst case
- When: you compare a cheap run with an expensive run.
- Why: the empty space shows the cost that the cheap run did not pay.
- Example: a 30-second axis for a deploy; the cached build fills 4 seconds and leaves the rest empty.
- Now: the stage fits its content, so scale changes.
- Should: a chart or slot strip keeps one scale for every variant in a lesson.

### P14. Failure that is easy to see; wait time as colour
- When: a failure is quick or rare, or waiting time matters.
- Why: a distinct colour and motion catch a skimming reader; a tint on each item shows a backlog without a chart.
- Example: a timed-out request turns red and drops below the service box; queued requests tint from green to red as they wait.
- Now: an `error` ring exists; there is no success state and no wait tint.
- Should: an `ok` state, an error motion, and a wait tint.

### P15. Show the hidden inputs of a decision
- When: an algorithm decides from state the reader cannot see.
- Why: the choice becomes explainable.
- Example: a badge under each replica shows its current lag; the read router picks the lowest.
- Now: gauge and bubble exist but the real lessons do not use them.
- Should: decision inputs show as badges on the actors.

### P16. Predict before reveal
- When: the reader can reasonably guess the outcome.
- Why: a guess makes the reader commit, so the reveal teaches.
- Example: "The cache is cold. How many requests reach the database: 1, 5, or 10?" The widget runs after the choice.
- Now: quiz cards print the answer next to the question.
- Should: a `predict` block that hides the answer until the reader chooses.

### P17. A misleading first view, then the full view
- When: a summary number hides a tradeoff.
- Why: the reader commits to a wrong answer, and the full view forces the right question.
- Example: the average latency of two strategies is the same; the p99 chart shows that one has a 4-second tail.
- Now: no rule.
- Should: allowed in a lesson, with the full view in the next widget.

### P18. Many runs make a distribution visible
- When: a claim is about chance or spread.
- Why: one run looks random; a hundred runs show the shape.
- Example: "run 100 times" fills a bar for each shard; consistent hashing gives even bars, modulo after a resize does not.
- Now: not possible.
- Should: the `split` kind with a tally.

### P19. Same inputs side by side
- When: you claim that one design beats another.
- Why: identical inputs remove luck as an explanation.
- Example: the same 20 requests through two gateways, one with a circuit breaker and one without.
- Now: two scenes cannot sit together.
- Should: the `compare` layout with one shared seed.

### P20. Feel it before you name it
- When: you introduce a named technique or a cost.
- Why: the name attaches to a behaviour that the reader has already seen.
- Example: the reader watches requests retry and pile up; the next sentence names it "a retry storm".
- Now: steps often open with the term.
- Should: the hook sentence and the first widget come before the term.

### P21. The map before the motion
- When: later steps walk a structure or obey rules.
- Why: the reader learns the layout before anything moves on it.
- Example: a still view of the four pipeline stages and their inputs before the first job runs.
- Now: step 1 shows two actors, but in 3D every actor shows at once.
- Should: one still frame of the layout, and actors that appear one step at a time.

### P22. Real-system bookends; playground last
- When: the topic has a real production use.
- Why: the real problem gives a reason to read, and solving it in the same widget closes the loop.
- Example: the lesson opens with "the nightly export fails at 02:00 when the queue passes 5,000 jobs" and ends with the same widget, fixed.
- Now: the recap restates takeaways only.
- Should: the intro states the real problem with numbers; the last step solves it in the same widget.

### P23. Keep the actors in view
- When: the system is bigger than the screen.
- Why: the reader never hunts for the current step.
- Example: in a 12-stage pipeline the current stage stays centred and the rest slide past.
- Now: the camera fits all content; zoom and orbit are manual.
- Should: a fixed viewpoint with a moving world and sticky controls.
