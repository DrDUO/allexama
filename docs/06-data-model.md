# 6. Data model

The database is MySQL / MariaDB with about two dozen tables. Exam-level settings live on the course; the question bank hangs off **question sources**; each submitted script has a header row and one marked row per question.

```mermaid
erDiagram
  FACULTY ||--o{ DEPARTMENT : "has"
  FACULTY ||--o{ COURSE : "groups"
  DEPARTMENT ||--o{ COURSE : "offers"
  LECTURER ||--o{ COURSE : "teaches"
  COURSE ||--o{ QUESTION_SOURCE : "is built from"
  QUESTION_SOURCE ||--o{ QUESTION : "contains"
  STUDENT ||--o{ ENROLLED_COURSES : "registers"
  COURSE ||--o{ ENROLLED_COURSES : "has students"
  STUDENT ||--o{ EXAM_START_DATE : "starts"
  STUDENT ||--o{ STUDENT_QUESTION : "receives a paper"
  STUDENT ||--o{ ANSWER : "submits"
  ANSWER ||--o{ ANSWER_REPORT : "is marked per question"
  ANSWER_REPORT ||--o{ MARK_OVERRIDE : "may be adjusted"
```

Links between students, courses and scripts are made by matric number and course code.

## Tables by purpose

| Group | Tables | Purpose |
|---|---|---|
| **Identity** | `student`, `lecturer`, `admin`, `management`, `password_reset` | People and sign-in; reset tokens |
| **Academic structure** | `faculty`, `department`, `course`, `enrolled_courses` | Structure; the course row holds the exam schedule, duration and marking and result settings |
| **Question bank** | `question_source`, `question` | A source is an Excel file or a Studio set with a pick count; each question stores its type, marks, text, picture and type-specific settings (blanks, key points, model diagram) |
| **Exam runtime** | `exam_start_date`, `student_question` | Each student's personal start and end, and the questions they were given with their saved answers |
| **Results** | `answer`, `answer_report`, `mark_override` | The script header (score, total marks of that student's paper, review flag); one marked row per question (marks, itemised reasons, confidence, review state); manual adjustments |
| **Audit and logs** | `log`, `lecturer_log`, `lecturer_submit_exam_log`, `admin_audit` | Sign-ins, lecturer activity, exams submitted on a student's behalf, admin actions |
| **Registry support** | `dumped_results` | Students whose results are excluded from registry exports |

A few older auxiliary tables remain for compatibility with earlier versions.

## Important design points

- **Total marks live on the script.** `answer` stores the total marks of *that student's paper*. Because every student gets a different random set, percentages must always be computed from this stored total, never from the whole question bank.
- **Raw answers are kept.** `student_question` stores what the student typed or chose; `answer_report` stores the marking record. Re-marking rewrites the marking record from the raw answers.
- **Settings travel with the exam.** Spelling tolerance, penalty, result display and schedule are columns on `course`; pick counts are on `question_source`.
- **Type-specific data is structured.** Blanks, key points and the model diagram are stored as structured data on the question, so adding detail to a question type does not need a new table.
- **No joins on text columns.** Application code reads tables separately and combines them in PHP, which keeps pages working when tables use different collations.
