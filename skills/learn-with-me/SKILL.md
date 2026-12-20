---
name: learn-with-me
description: Teach a codebase, or a design from the current conversation. Explains in the chat by default, and builds a visual lesson only on request. Use when the user says "teach me", "learn-with-me", "explain this repo's architecture", "explain this architecture you proposed", "I don't understand this, teach me", "how does this request flow work", or asks for a visual, interactive, or step-by-step lesson about a repo or system. Asks what to teach when the subject is not clear. A visual lesson is a lint-clean lesson.md in the local Astro hub, rendered on localhost, with the URL at the end of the reply.
---

# learn-with-me

Teach one topic. By default, the result is an explanation in the chat. On request, the result is a `lesson.md`: a complete Markdown reference that also renders as a local visual page. The hub owns the schema, tokens, lint, and scan. This skill owns the guidance and the content. Nothing leaves the machine unless the user asks for that lesson to be uploaded or published.

Start with step 0 in Flow. A call to this skill is a request for an explanation in the chat (steps 0, 1, and 1b). It is not a request for a lesson in the hub. Visual mode starts only when the user asks for a visual or interactive lesson, or picks "Yes" in step 1b. A request for a visual lesson is the user's request for this outcome: a lesson committed on `lesson/<repoKey>/<slug>` in the local hub and served on localhost. That outcome includes creating or switching to that branch and making the local commit. The hub has no remote, so the commit never leaves the machine. Do not skip the commit or ask about it. It does not authorize push, upload, or publish.

## Resolve the hub (visual mode only)

```sh
HUB=$(sed -n 's/^hub=//p' "$HOME/.config/learn-with-me/config")
HUB=${HUB:-$HOME/projects/learn-with-me}
[ -f "$HUB/package.json" ] || echo "hub missing at $HUB"
```

If the hub is missing, stop and point the user to the Phase 1 bootstrap in `references/publishing.md`. Do not write a lesson without a hub to lint and render it.

## Flow

### 0. Resolve the subject

Do this step before any other action. Do not read a repo, start a subagent, check the hub, or run git until you know the subject. Use the first case that matches:

1. The user gave an argument. The argument is the subject.
2. No argument, and the recent conversation has one clear subject that the user tries to understand. An example is an architecture that you proposed and the user did not understand. That is the subject. Tell the user in one sentence what the lesson will teach, then continue. Do not ask for confirmation, because the conversation already gives the answer.
3. No argument, and no clear subject. Stop. Ask one question with the structured question tool: what do you want to learn, and which part is not clear to you? Do no other action until the user answers. A repo in the working directory is not a subject, because it does not tell you what the user wants to learn.
4. No argument, and the conversation has two or more possible subjects. Ask one question, and give those subjects as the options.

### 1. Scope

- Fix the topic and 3–5 things the reader should leave with. Decide them yourself, and do not ask the user. When the subject is a codebase, also fix the repo and the commit SHA.
- A conversation subject, such as a design that is not built yet, has no repo or commit SHA. Take the facts from the conversation, and treat it as a private source. Run step 2 only for the parts that exist in code. The intro must say which parts are not built yet.
- In visual mode, for a codebase, detect source visibility: `gh repo view <repo> --json visibility`. When unknown, treat the source as private.
- In visual mode, for a private source, propose a `repoKey` and get the user's OK before writing.
- In visual mode, read `references/content-shape.md` for the fields and defaults. In all modes, read `references/safety.md` for what never goes into a lesson.

### 1b. Explain in chat

This is the default output. Skip this step only when the user already asked for a visual or interactive lesson.

- Write the explanation in the chat reply, in the user's language. Do not resolve the hub, create a branch, commit, start the dev server, or run the step 2 subagents. Read only what the explanation needs. Ask no lesson questions, such as the repo key, the slug, or approval of the outcomes, because they apply only to a lesson file.
- Use the lesson teaching rules. Use the `profile` in `$HUB/learn-with-me.config.json` if that file exists (read it, do not change it), else `plain-and-technical`. Follow `references/profiles/<profile>.md` and `references/explaining.md`.
- Write numbered steps. Each step has a title, the profile layers in order with the labels in the user's language (for example "Sederhananya" then "Secara teknis"), and a key idea. Use the closest pattern in `references/patterns/`. End with a recap that matches the outcomes.
- Add a small mermaid or plain-text diagram in the reply only where `references/diagrams.md` shows that it helps. Do not write a file.
- When the subject has two or more options, such as two proposed architectures, explain each option, then show how they differ.
- Then ask one question with the structured question tool: do you want a visual lesson in the hub for this subject? Give two options, "No, the explanation is enough" first, then "Yes, build the visual lesson". If the user picks No or does not answer, stop. Do not mention upload or publish.
- Steps 2–7 are visual mode only. When the user picks Yes, do the visual-mode bullets of step 1, resolve the hub, then go to step 2.

### 2. Gather

Run the two read-only subagents in parallel, briefed from `references/subagent-briefs.md`: the architecture explorer and the rationale explorer. Keep observed facts separate from inference.

### 3. Compose

Start from `templates/lesson.md`. Read `references/content-shape.md`, `references/explaining.md`, `references/diagrams.md`, `references/visual-system.md`, `references/icons.md`, `references/gamification.md`, `references/interactive.md`, and `references/stage-authoring.md`. Pick the closest pattern in `references/patterns/`, then map its roles to this lesson's actors. Icon names go in `actors` only; mermaid nodes stay plain.

**Content profile (mandatory).** Read the `profile` in `$HUB/learn-with-me.config.json`, unless the user names one or the lesson frontmatter sets one. Then follow `references/profiles/<profile>.md`. The default, `plain-and-technical`, opens every step with the concrete picture in everyday words, then the precise terms tied back to it. Do not write a lesson from the technical layer alone.

**Visual design.** Draw the system literally first, and use a metaphor only when each of its objects is one actor (`references/visual-system.md`). The automatic stage, with `stage.place` when needed, covers most lessons. A custom `stage.mjs` is opt-in: only then load `threejs-web` with the skill tool, then the specialist skills its routing table names, and read `references/stage-authoring.md`. The theme owns colours and type; the lesson supplies ids, roles, scenes, and labels.

### 4. Skeletons

Follow `references/code-skeleton.md`. Keep each skeleton at most 40 lines, elide with `…`, and reference every file from `lesson.md`. For a private source, write invented shapes with generic names, never trimmed source.

### 5. Write to the hub

Work on branch `lesson/<repoKey>/<slug>` and commit locally. Never push. A new branch starts from the hub's `main`, never from the branch that is checked out.

```sh
git -C "$HUB" switch "lesson/$repoKey/$slug" 2>/dev/null ||
  git -C "$HUB" switch -c "lesson/$repoKey/$slug" main
mkdir -p "$HUB/content/$repoKey/$slug"
```

Write `content/<repoKey>/<slug>/lesson.md`, plus `skeletons/` when used. The local commit is required, not optional. Commit only that folder:

```sh
git -C "$HUB" add "content/$repoKey/$slug"
git -C "$HUB" commit -m "lesson: add $repoKey/$slug"
```

### 6. Check

In the hub, run both, with no exceptions:

```sh
npm run lint -- "content/$repoKey/$slug"
npm run scan -- "content/$repoKey/$slug"
```

Any finding blocks rendering. Fix the lesson and rerun; if a finding remains, stop and report the rule, file, and line. Claim no URL. For a scan hit, follow the incident steps in `references/safety.md`.

### 7. Render locally

Follow the local-only rules in `references/safety.md`. Check the port:

```sh
curl -s -o /dev/null -w '%{http_code}' http://localhost:4321/
```

- `000` or empty: start `npm run dev` in the background in `$HUB`, then wait until the port answers.
- Any answer: reuse the server only if it serves this hub. Its home HTML contains `data-lesson-target`, and `http://localhost:4321/<repoKey>/<slug>/` returns 200. Otherwise report the port conflict and do not claim a URL.

Start the dev server from `$HUB` and leave it running; Astro may detach it itself, so check readiness with curl, not the process.

Before reporting the URL, require the lesson commit to be visible:

```sh
git -C "$HUB" log -1 --format=%s
git -C "$HUB" status --porcelain -- "content/$repoKey/$slug"
```

The first must print `lesson: add <repoKey>/<slug>`; the second must print nothing. If either check fails, do not report success.

Confirm the lesson URL returns 200 and its HTML contains `Step 1 of`. Report any `threejs-*` skills you used, then end the reply with that URL. Do not offer or ask about uploading.

## Levels

| Level | Trigger | What happens | Leaves the machine? |
|---|---|---|---|
| Chat | Default | Steps 0, 1, and 1b. | No. |
| Local | On request: the user asks for a visual lesson, or picks "Yes" in step 1b. | Steps 0, 1, and 2–7. | No. |
| Upload | The user asks to upload or back up this lesson. | Push the lesson branch and open a PR in the private hub repo. Checks run; nothing deploys. | Yes, private repo and Access-locked previews only. |
| Publish | The user asks to publish this lesson. | Upload if needed, merge by the visibility rules, deploy. | Yes, live sites. |

Read `references/publishing.md` before any upload or publish. A request to upload is not a request to publish, and the default reply must not mention either.

## This slice

Slice 1b renders each step on a three.js stage, laid out in three columns. Scenes run on the stage; the Diagram tab stays static; without WebGL the diagram and narration show; with reduced motion each hop shows as a static frame with its narration. Every step follows the active content profile.

## Never

- Push, upload, or publish without an explicit request for that lesson.
- Put icon names outside `actors`, or use mermaid `@{ icon: }`, `click`, raw HTML, MDX, or remote assets.
- Use `path:line` refs or a real `source` for a private source.
- Use company code in a sample or test lesson. Invent content.