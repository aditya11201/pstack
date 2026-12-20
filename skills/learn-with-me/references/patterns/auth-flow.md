# Auth flow

Use when a token stands between a user and a protected resource and the reader
should see who issues, carries, and checks it.

## Metaphors

Draw it literally first: `idp` issues a token to `client`, `client` sends it
with each request, and `api` checks it before it reads `resource`. The token is
a label on the packet. Most lessons need no metaphor.

If the lesson uses one, keep it for the whole lesson and map each object to an
actor:

- A cloakroom ticket: the attendant who issues it is `idp`, the guest holding
  it is `client`, the counter that checks it is `api`, and the coat is
  `resource`.
- A wristband at an event: the ticket desk is `idp`, the guest is `client`, and
  the door staff are `api`. The door checks the band, not the desk.

## Roles

| Id | Role | Use |
|---|---|---|
| `user` | `user` | The person signing in |
| `client` | `client` | The app that holds the session |
| `idp` | `identity-provider` | The issuer of the token |
| `api` | `service` | The protected service |
| `resource` | `database` | The data behind the service |

## Diagram skeleton

```mermaid
flowchart LR
  user([User]) -->|1 sign in| client[Client]
  client -->|2 authorize| idp[Identity provider]
  idp -->|3 code| client
  client -->|4 exchange| idp
  idp -->|5 token| client
  client -->|6 request + token| api[API]
  api -->|7 verify| idp
  api -->|8 read| resource[(Resource)]
  resource -->|9 data| api
  api -->|10 response| client
```

The token is a value on an edge, not a node. Add a refresh edge only in the step
that explains expiry.

## Scene

```yaml
title: A valid token and an expired one
controls:
  - trigger: Call the API
  - toggle: { id: expired, label: Token is expired, default: false }
timeline:
  - packet: { from: client, to: api, label: request + token }
  - when: expired
    then:
      - bubble: { on: api, text: "Token expired: refuse" }
      - state: { node: api, to: error }
      - packet: { from: api, to: client, label: "401" }
      - packet: { from: client, to: idp, label: refresh }
      - packet: { from: idp, to: client, label: new token }
    else:
      - bubble: { on: api, text: "Token valid: read" }
      - state: { node: api, to: busy }
      - packet: { from: api, to: resource, label: read }
      - packet: { from: resource, to: api, label: data }
      - packet: { from: api, to: client, label: "200" }
narration:
  - at: 1
    text: The client sends the token with the request; the API checks it before reading.
```

The bubble on `api` shows what the check found before anything moves, and each
branch carries its own text.

## What the reader controls

- **Trigger:** calls the API with the current token.
- **Toggle:** expires the token, so the API refuses and the client has to
  refresh before retrying.
- No slider: the lesson is about a yes/no check, not a rate.
- **Failure to cause:** the token starts valid, so the reader first sees a
  normal read. Then the reader expires it and counts the extra hops.

## Suggested quiz

```yaml
question: Who checks that the token is valid on this request?
options:
  - The user
  - The client
  - The API
answer: The API
why: The identity provider issued the token, but the protected service must verify it before reading the resource.
```

Ask the reader to turn expiry on and trace how many hops the retry adds.