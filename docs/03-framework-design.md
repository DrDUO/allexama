# 3. Framework design

![Framework and module map](images/framework-3d.png)

Allexama is a small, purpose-built PHP framework rather than a general one. The design aims for **few moving parts, shared logic, and portals that only compose pages**. In the picture above, block height reflects the size of each module.

## Modules

| District | Modules | Purpose |
|---|---|---|
| **Core and security** | `boot`, `ui`, `connect` | Session start, security headers, CSRF, password helpers, SQL escaping; the shared page shell, navigation and design system; the database connection |
| **Exam runtime** | `exam_portal`, `exe2`, `attempt`, `exam_status` | The exam room, paper composition (random picks per source), finishing and marking an attempt, live status |
| **Assessment engine** | `grader`, `mathx`, `diagram` | Marking for the four question types; maths expression equivalence; diagram matching |
| **Question I/O** | `qio`, `xlsx` | Excel templates in and out, picture handling, per-source ZIP and workbook exports, a dependency-free Excel writer |
| **Reporting and analytics** | `script_view`, `admin_lib`, `charts`, `pdf` | The marked-script view used by web and PDF, admin data and statistics, server-side SVG charts, PDF output |
| **Role portals** | Student, `lecturer/`, `admin/`, `management/` | Thin pages for each role |

## Design rules

1. **One bootstrap.** Every entry point loads the bootstrap first, so session, headers and CSRF behave identically everywhere.
2. **One marking contract.** Every grader returns the same structure:
   - `marks`: what was earned
   - `items`: one entry per blank, key point or diagram element, each with its own reason
   - `confidence` and `needs_review`: whether the lecturer should look
   The same record feeds the script view, the PDF, the lecturer's review page and the admin's script view.
3. **Thin portals, shared libraries.** Logic lives in the libraries (`ax_` core functions, `axa_` admin functions). Student, lecturer, admin and PDF output call the same code, which is why they never disagree.
4. **Safe data access.** Tables are read one at a time and combined in PHP rather than joined on text columns, so mixed database collations cannot break a page. Related rows are fetched in batches.
5. **Offline by design.** All front-end assets, dictionaries and the PDF library are bundled. Charts are server-side SVG. There is no CDN and no cloud call.
6. **Store raw, mark on demand.** Student answers are stored exactly as given, so correcting a question and re-marking updates every script, while lecturer adjustments are preserved.
7. **Explain, don't just compute.** A feature is not finished until its result can be shown to a human with a reason.

## Conventions

- Library function prefixes: `ax_` (shared core), `axa_` (admin toolkit).
- Role portals live in their own folders and use the shared page shell for navigation, so every role has the same look and keyboard shortcuts.
- Question types are identified by a short code: `mcq`, `fib`, `subj`, `diag`. Type-specific settings (blanks, key points, model diagram) are stored as structured data with the question.
- Exam-level settings (spelling tolerance, result display, schedule) live on the course record; per-source pick counts live on the question source.

## Extension points

| To add | Touch |
|---|---|
| A new question type | A grader returning the standard marking record, an entry in the type list, an Excel template, an exam-room input and a script-view renderer |
| A new report or chart | An admin library function and a page; charts are plain SVG helpers |
| A new export | A function that returns rows; the Excel writer and PDF helper are reusable |
| A new language list or domain vocabulary | Text files in the bundled lexicon folder |

## Testing

Test scripts cover the grader (all question types), the maths-equivalence engine and the wider engine behaviour. Because marking returns reasons, expected outcomes can assert on *why*, not only on the number.
