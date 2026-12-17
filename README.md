<p align="center">
  <img src="docs/images/_src/assets/logo.png" alt="Allexama" width="280">
</p>

<h3 align="center">Computer-based examinations that mark themselves, and can explain every mark.</h3>

<p align="center">
  <b>Four question types</b> &nbsp;·&nbsp; <b>Random papers from question sources</b> &nbsp;·&nbsp; <b>Offline marking engine</b> &nbsp;·&nbsp; <b>Four role portals</b>
</p>

<p align="center">
  <img src="docs/images/student-3d.png" alt="Allexama student exam room" width="100%">
</p>

---

## What is Allexama?

Allexama is a web-based examination platform for universities and colleges. Lecturers build an exam from question files and written questions, students sit it on any browser, and the system **marks it automatically**, for multiple choice and also for fill-in-the-blank, written answers and drawn diagrams. Each mark comes with a plain-language reason, so lecturers can trust it and students can be shown why they got what they got.

It runs on an ordinary PHP and MySQL server, **needs no internet at the exam venue**, and uses **no external AI or cloud service**. Questions and answers never leave your server.

## Screens

| Student exam room | Lecturer Exam Studio |
|:--:|:--:|
| <img src="docs/images/student-3d.png" alt="Student exam room"> | <img src="docs/images/lecturer-3d.png" alt="Lecturer Exam Studio"> |
| Question palette by section, live timer, autosave, math keypad and diagram builder. | Schedule, question sources with a random pick from each, four question types, accepted answers. |

*Screens use fictional demo data.*

## Architecture and framework

<p align="center"><img src="docs/images/architecture-3d.png" alt="Layered architecture" width="100%"></p>

<p align="center"><img src="docs/images/framework-3d.png" alt="Framework and module map" width="100%"></p>

Read more in [Architecture](docs/02-architecture.md) and [Framework design](docs/03-framework-design.md).

## What makes it different

1. **Four question types, all auto-marked.** Multiple choice, fill in the blank, written answer (marked on key points) and diagram (marked on shapes and connections).
2. **Every mark has a reason.** Each answer is stored with an itemised explanation: what was matched, how, and why marks were or were not given. Doubtful answers are flagged for the lecturer instead of guessed.
3. **Question sources with random picks.** An exam is built from several sources (Excel files or questions written in the Studio), for example "20 from file A, 10 from file B". Every student gets a different paper of the same size and difficulty mix.
4. **Accepted answers and suggested alternatives.** Lecturers list other accepted answers for blanks, key points and diagram shapes. The Studio suggests other word forms and synonyms from a bundled thesaurus.
5. **Maths that matches by meaning.** `2x + 3` and `3 + 2x` are the same answer. Students enter formulas with a built-in math keypad.
6. **Spelling tolerance the lecturer controls.** Off by default. When on, small typos lose a set share of the mark, and short words must be exact.
7. **Works offline.** Fonts, icons, MathJax, dictionaries and the PDF library are bundled. Charts are drawn on the server.
8. **Built for oversight.** The admin control room shows every exam, source, picture and diagram, live participation, statistics, item analysis and an audit trail.
9. **Re-markable.** Answers are stored as given, so after a question is corrected the lecturer can re-mark every script. Manual adjustments are kept and logged.
10. **Excel in, Excel out.** Question templates for each type, downloads with pictures, results and statistics in Excel, scripts and papers as PDF.

The full list is in [Features](docs/04-features.md).

## Roles

| Role | Portal | Main jobs |
|---|---|---|
| **Student** | Exam room | Sign in, sit the exam, submit, see the result the lecturer allows |
| **Lecturer** | Exam Studio | Build exams, schedule, review and re-mark, monitor, export results |
| **Admin** | Control room | Oversee all exams, questions, results, statistics and audit |
| **Management** | Registry | Faculties, departments, courses, students and enrolment |

## Documentation

| Document | What is in it |
|---|---|
| [01 Overview](docs/01-overview.md) | What Allexama is, the problem it solves, who it serves, design principles |
| [02 Architecture](docs/02-architecture.md) | Layers, runtime, request flow, security, deployment options |
| [03 Framework design](docs/03-framework-design.md) | Modules, conventions, extension points |
| [04 Features](docs/04-features.md) | Feature catalogue and unique features |
| [05 Marking engine](docs/05-marking-engine.md) | How each question type is marked and explained |
| [06 Data model](docs/06-data-model.md) | Tables and relationships |
| [07 Exam lifecycle](docs/07-exam-lifecycle.md) | From building an exam to analytics, with sequence diagrams |

## Technology

PHP 7.4+ (8.x supported) · MySQL / MariaDB · jQuery and Bootstrap 3 · MathJax (bundled) · Dompdf (bundled) · server-side SVG charts · installable web app shell. No Node build step and no cloud dependencies.

## Repository note

This repository holds the project documentation and design material. Diagram sources are in [`docs/images/_src`](docs/images/_src) (HTML, re-rendered with a headless browser) so the visuals can be edited.

## Version and contact

Version: 2.0
Contact: dosumuololade.u@gmail.com
Owner: DUO

## License
_© 2026 DUO. All Rights Reserved_
