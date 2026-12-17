# 2. Architecture

![Layered architecture](images/architecture-3d.png)

## Layers

| # | Layer | Responsibility |
|---|---|---|
| 1 | **Portals** | Student exam room, Lecturer Exam Studio, Admin control room, Management registry. Server-rendered pages with progressive JavaScript. |
| 2 | **Application services** | Exam Builder, paper composer, attempt runtime (autosave, timer, auto-submit), review and re-mark, reporting and export, analytics. |
| 3 | **Assessment engine** | One marking engine for all question types: MCQ, fill-in, written, diagram, plus maths equivalence and language tools. |
| 4 | **Data and storage** | MySQL for identity, academic structure, question bank, exam runtime, results and audit. A file store for pictures and temporary exports. |
| 5 | **Platform and security foundation** | PHP, web server, database, sessions, CSRF protection, password hashing, security headers, bundled offline assets, installable web app shell. |

Dependencies point downward only: portals call services, services call the engine and data layer. The engine has no knowledge of portals, so the same marking runs for the student's submit, the lecturer's re-mark and the admin's script view.

## Runtime view

```mermaid
flowchart LR
  S[Student browser] -->|HTTPS| W[Web server: Apache or Nginx]
  L[Lecturer browser] --> W
  A[Admin browser] --> W
  M[Management browser] --> W
  W --> P[PHP application]
  P --> E[Assessment engine]
  P --> D[(MySQL / MariaDB)]
  P --> F[File store: pictures, temp exports]
  E --> X[Bundled lexicon: words, thesaurus, domain synonyms]
```

Everything in the diagram sits on one server. The only thing that leaves it is the web page the user's browser asks for.

## Request flow: a student answering a question

```mermaid
sequenceDiagram
  participant B as Browser
  participant P as PHP app
  participant D as Database
  B->>P: Save answer (token, question row, answer)
  P->>P: Check session, CSRF token, exam still open
  P->>D: Store the raw answer for this student's question
  P-->>B: Saved
  Note over B,P: On Submit or when the timer ends
  B->>P: Submit
  P->>D: Read the student's paper and answers
  P->>P: Grade each answer (engine returns marks and reasons)
  P->>D: Store the script, per-answer marks, reasons and review flags
  P-->>B: Submitted (result shown only if the lecturer allows)
```

## Security model

- **Sessions:** hardened session settings, role-checked on every page, idle sign-out on staff portals.
- **CSRF:** a token is issued per session and checked on every state-changing request, including AJAX.
- **Passwords:** hashed with bcrypt; password reset by token.
- **Output safety:** all output is escaped; rich question text and attachments pass through an HTML cleaner that removes scripts and event handlers.
- **Exam integrity:** a student can only open an exam they are enrolled for, inside its window; each student has a personal end time recorded on the server when they start; the exam room auto-submits at zero; the context menu is disabled in the exam room; the page checks exam status again when the tab regains focus.
- **Access control:** each role sees only its own portal; lecturers only their own courses; admin actions that change data are written to an audit trail.
- **Privacy:** no third-party scripts, fonts or analytics; no data sent to outside services.

## Deployment options

| Option | Use when | Notes |
|---|---|---|
| **Single server on the campus LAN** | Exams in a computer lab; unreliable internet | Fully offline. Students reach the server by its LAN address. |
| **Shared hosting (cPanel) or VPS** | Remote or hybrid exams | Standard PHP 7.4+/8.x and MySQL; HTTPS recommended. |
| **Staging copy** | Rehearsals and training | Same package, separate database. |

Sizing guidance: the application is lightweight, with PHP processing per request and short database queries. For large simultaneous sittings, size the web server for concurrent connections and keep MySQL on fast storage; the answer-saving requests are small and frequent.

## Backup and recovery

Back up the database and the upload folders together. Because answers are stored raw and marks can be recomputed, a restored database plus a re-mark reproduces every script.

## Quality

Automated tests cover the grader, the maths-equivalence engine and the wider engine behaviour. Marking decisions are explainable by design, which makes regressions visible in the per-answer reasons.
