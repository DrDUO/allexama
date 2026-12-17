# 4. Features

## The unique features

| # | Feature | Why it matters |
|---|---|---|
| 1 | **Four question types, all auto-marked** (multiple choice, fill in the blank, written answer, diagram) | Exams can test understanding, not only recognition, without hand-marking |
| 2 | **Explainable marking.** Every answer stores marks, itemised reasons and a confidence level | Fewer disputes; lecturers and students can see the logic |
| 3 | **Question sources with random picks.** "Pick N from each source", each source an Excel file or a set written in the Studio | Different paper for each student with the same structure and marks |
| 4 | **Accepted answers and suggested alternatives.** Other accepted answers per blank, key point or diagram shape; word forms and synonyms suggested from a bundled thesaurus | Fair marking of valid phrasings, built in minutes |
| 5 | **Maths by meaning.** Formulas are compared symbolically; a math keypad (Basic, Variables, Greek, Trig and functions, Calculus, Sets and logic, Geometry, Statistics) | `2x+3` and `3+2x` score the same; no LaTeX needed |
| 6 | **Diagram questions.** Students draw shapes and arrows in the browser; the engine marks shapes and connections against a model diagram | Flowcharts, ER diagrams and process maps become markable |
| 7 | **Honest uncertainty.** Doubtful answers are flagged for review rather than guessed | Trust in automatic marking |
| 8 | **Offline-first and private.** No internet needed at the venue, no external AI or cloud service | Works anywhere; data stays on the institution's server |
| 9 | **Admin oversight.** All exams, sources, pictures and diagrams, participation, statistics and audit trail in one control room | Management can see problems while an exam is running |
| 10 | **Re-mark any time.** Raw answers are kept; corrections update every script; manual adjustments are preserved and logged | Mistakes in a question are fixable after the exam |

## For students

- Sign in with matric number and registered surname; only enrolled exams are offered.
- Personal timer started at the student's own start; auto-submit at zero.
- Question palette grouped by section, with answered, flagged and not-yet states.
- Section tabs, progress bar, previous/next navigation and **Flag for review**.
- Autosave of every answer as the student works, and a saved indicator.
- Per-student, repeatable shuffle of questions within each section and of multiple-choice options.
- Math keypad for formulas and a diagram builder with shapes, arrows and drag-and-drop.
- Pictures and tables shown with the question.
- Result shown only in the form the lecturer chooses (marks or percentage) or hidden.

## For lecturers (Exam Studio)

- **Schedule:** opening and closing times and minutes per student. While live, only the window can move, so everyone sits the same paper.
- **Question sources:** upload Excel files from templates (one per question type), or write questions in the Studio; set how many each student gets from each source; the Studio shows questions and marks per paper.
- **Write a question:** multiple choice, fill in the blank (several blanks per question), written answer (key points, minimum words, model answer) and diagram (model diagram, shape names, shape vs connection weighting, arrow direction).
- **Accepted answers:** other accepted answers for every blank, key point and diagram shape, with suggestions for other word forms and synonyms.
- **Pictures and tables** attached to any question, preserved in downloads.
- **Try it:** test how an answer would be marked before the exam.
- **Marking settings:** spelling tolerance on or off with a penalty per typo; whether and how students see results.
- **Monitor:** who has started, who is writing, who has not submitted; submit an exam on behalf of a student when needed (logged).
- **Review:** flagged answers queue, manual adjustment with a reason, re-mark all scripts.
- **Results:** per-exam results, grade distribution, Excel export; marked scripts and question papers as PDF.
- **Downloads:** questions per source as Excel or Excel with pictures.

## For administrators (control room)

- **Dashboard:** KPIs, live-exam alerts, and a Scheduled Examinations table showing status, window, questions and marks per student (derived from the sources), question types, pictures, participation, average and review counts.
- **Per-source downloads:** each question source as an Excel workbook or as upload-format Excel files with pictures; whole-exam workbook, ZIP or PDF (paper, with or without answers).
- **Media viewer:** every attached picture, table and model diagram grouped by question type, in a modal.
- **Exam page:** details, paper structure, participation, a live monitor, score distribution, review queue and a change-the-window action.
- **All Results:** results computed on each student's own paper total, marks by question type, grade and GP, review flags, filters and Excel export, plus a registry-format export.
- **Statistics:** score distribution, grades, submissions by day, performance by question type and source, hardest and easiest questions, exam comparison, departments, lecturer workload and marking quality, with Excel export.
- **Question bank:** every question of every exam with filters, previews and usage statistics.
- **Marked scripts:** read-only view and PDF of any script.
- **Audit trail:** mark adjustments, scripts submitted by lecturers and admin actions.
- **Registry:** faculties, departments, students, lecturers and courses.

## For management (registry)

- Faculties, departments, courses and student records.
- Enrolment of students in courses.
- Bulk upload of students and courses from spreadsheets.

## Platform

- Runs on PHP and MySQL; no internet required.
- Installable web app shell with cached static assets.
- Shared design system with light and dark modes and a command palette on staff portals.
- Idle sign-out, CSRF protection, bcrypt passwords and password reset by token.
- Automated tests for grading and maths.
