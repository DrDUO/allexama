# 7. Exam lifecycle

## End to end

```mermaid
flowchart LR
  A[1 Register<br/>faculty, department,<br/>course, students] --> B[2 Build<br/>sources, questions,<br/>accepted answers]
  B --> C[3 Schedule<br/>window and minutes]
  C --> D[4 Sit<br/>random paper,<br/>autosave, timer]
  D --> E[5 Mark<br/>engine gives marks<br/>and reasons]
  E --> F[6 Review<br/>flagged answers,<br/>adjust, re-mark]
  F --> G[7 Publish<br/>results, scripts,<br/>exports]
  G --> H[8 Analyse<br/>statistics, item<br/>analysis, audit]
```

## Exam status

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> NotScheduled: questions added
  NotScheduled --> Scheduled: window set
  Scheduled --> Live: opening time reached
  Live --> Closed: closing time reached
  Closed --> [*]
```

| Status | Meaning |
|---|---|
| Draft | No questions yet |
| Not scheduled | Questions exist, no opening and closing time |
| Scheduled | Window set, not open yet |
| Live | Students can sit it; the lecturer cannot change questions or settings |
| Closed | Window over; review, re-mark and results continue |

## Building a paper

For each student, at the moment they start, the system picks the set number of questions at random from each active source. For example, with three sources picking 20, 10 and 5, every student gets 35 questions. The student's paper, its total marks and their personal start and end times are saved. Sections and multiple-choice options are shuffled per student in a repeatable way, so a reload shows the same order.

## During the exam

```mermaid
sequenceDiagram
  participant S as Student
  participant R as Exam room
  participant N as Server
  S->>R: Sign in (matric number and surname)
  R->>N: Check enrolment and exam window
  N-->>R: Paper built from sources, personal end time
  loop While writing
    S->>R: Answer, flag, navigate
    R->>N: Autosave answer
  end
  S->>R: Submit, or timer reaches zero
  R->>N: Finish and mark
  N-->>R: Submitted, result shown only if allowed
```

The lecturer and admin can watch participation live: who has started, who is writing, and who ran out of time without submitting. A lecturer can submit an exam on behalf of a student whose time ran out; this is recorded in the audit trail.

## After the exam

1. **Marking record:** every answer has marks, reasons and a confidence level.
2. **Review:** answers flagged by the engine collect in the lecturer's review queue. Adjustments need a reason and are logged.
3. **Re-mark:** if a question or its accepted answers change, all scripts can be re-marked; manual adjustments are kept.
4. **Results:** per-student marks out of that student's own paper total, grades, per-type marks, distribution and Excel export.
5. **Oversight:** the admin sees statistics (including hardest and easiest questions), exam comparison, department performance and the audit trail.
