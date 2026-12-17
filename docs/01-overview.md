# 1. Overview: what Allexama is about

## In one paragraph

Allexama is a computer-based examination platform for universities and colleges. Lecturers assemble an exam from question sources, students sit it in a browser, and the system marks every answer, including written answers and drawn diagrams, and records *why* each mark was given. It is designed for institutions that need reliable exams on ordinary servers and sometimes unreliable internet: it runs on PHP and MySQL, works without internet at the venue, and sends no data to any outside service.

## The problem it addresses

| Typical situation | What goes wrong | How Allexama responds |
|---|---|---|
| Computer-based tests only mark multiple choice | Lecturers still hand-mark everything that needs thinking, so exams drift back to MCQ-only | Fill-in, written and diagram answers are marked automatically, with flagged doubt |
| One fixed paper for everyone | Easy to copy from a neighbour | Each student gets a random set from every question source, and sections and options are shuffled per student |
| "The computer gave me 40%" | No one can explain a mark | Every answer carries an itemised reason a lecturer can read and a student can be shown |
| Exams depend on the cloud | A network failure at the venue stops the exam | Fully self-hosted. Fonts, MathJax, dictionaries and PDF tools are bundled |
| Question banks live in scattered files | Reuse and auditing are painful | Excel templates for each question type, per-source downloads with pictures, one bank per exam |
| Results are a spreadsheet at the end | Management sees problems too late | Live monitoring, item analysis, statistics and an audit trail |

## Who uses it

- **Students** sign in with their matric number and registered surname, pick an enrolled exam inside its window and write it. Their timer is personal, answers save as they work, and the paper submits itself when time is up.
- **Lecturers** work in the Exam Studio: schedule, add sources, set marking rules, write questions, watch the exam, review flagged answers and export results.
- **Administrators** oversee every exam across the institution: question sources and downloads, pictures and diagrams, participation, results, statistics and an audit trail.
- **Management** keep the registry: faculties, departments, courses, students and enrolment.

## Design principles

1. **Explainable first.** A mark nobody can explain is a dispute waiting to happen. Every grader returns marks *and* reasons.
2. **Honest about doubt.** When the engine is not confident (an unusual written answer, a half-matched diagram) it flags the answer for the lecturer instead of guessing.
3. **Lecturer in control.** Accepted answers, spelling tolerance, picks per source and result visibility are lecturer decisions, per exam.
4. **Fair by construction.** Random picks come from the same sources, so papers differ in questions but not in structure.
5. **Offline-first, private by default.** No cloud AI, no telemetry. Questions, answers and results stay on the institution's server.
6. **Simple to run.** One PHP application and one database. No build pipeline, no containers required.

## Scale of the system

- Four role portals sharing one design system and one code library.
- Four auto-marked question types.
- A marking engine with layered matching: exact, word-form, approved synonym, typo-tolerant and negation-aware.
- About two dozen database tables.
- Automated tests for the grading, maths and engine layers.
