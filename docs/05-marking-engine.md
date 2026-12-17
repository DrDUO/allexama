# 5. Marking engine

One engine marks all four question types and always returns **marks plus the reason**. It runs entirely on the server in PHP: no external AI, no network call.

## Matching layers

Cheapest and most explainable first:

| Layer | What it does | Example |
|---|---|---|
| 1. Exact | Compares normalised text (case, spacing, punctuation) | `Stack` = `stack` |
| 2. Word form | Matches other forms of the same word | `inputs`, `inputting` for `input` |
| 3. Approved synonym | Accepts any alternative the lecturer approved | `enter` for `input` |
| 4. Typo tolerance | Close spellings (Damerau-Levenshtein distance) with a guard against *real different words*; optional, off by default | `algoritm` for `algorithm` |
| 5. Negation check | Rejects a key point that is mentioned but negated | "does **not** require input" |

Typo tolerance is an exam-level switch, off by default. When on, each typo costs a share of that answer's mark (the lecturer sets the percentage, 0 to 50), and the number of typos allowed depends on word length: words of 4 letters or fewer must be exact, 5 to 8 letters allow one typo, 9 to 14 allow two, longer words allow three.

## By question type

### Multiple choice
The selected option's text is compared (normalised) with the correct option's text. Option order is shuffled per student, and marking does not depend on position.

### Fill in the blank
Each blank has its own marks and a list of accepted answers. Answers can be text or **formulas**. Formulas are compared by *meaning*, so `2x + 3` equals `3 + 2x`. The item record lists the accepted answers, and which one the student matched.

### Written answer
The lecturer defines **key points**, each with marks and optional approved alternatives. The answer is scanned for each key point through the five layers above, and the reason names the evidence found, for example where in the answer it appeared and how it matched. A minimum word count and a model answer can be set. When the engine is not confident about a key point, the answer is given lower confidence and flagged for the lecturer to review.

### Diagram
The student builds a diagram from shapes and arrows. The model diagram defines the expected **shapes** (each with accepted names) and **connections**. Marks are split between shapes and connections (the share is the lecturer's choice) and arrow direction can be required or ignored. Shape labels use the same matching layers, so `Decision` and `Diamond` can be treated as the same shape if the lecturer approves.

## The marking record

Each marked answer stores:

- marks obtained and marks available
- one item per blank, key point or diagram element, each with its own reason and, where relevant, the accepted answers and the one matched
- a confidence level and a **needs review** flag
- the student's raw answer

The same record renders in the lecturer's script page, the Marking Review page, the PDF and the admin's script view, including the **Also accepted** lists.

## Review and re-mark

- **Review queue:** flagged answers collect on a Marking Review page where the lecturer accepts or adjusts the mark and gives a reason.
- **Manual adjustments** are stored separately from the automatic mark and logged (who, when, old mark, new mark, reason). They appear in the admin's audit trail.
- **Re-mark:** if a question or its accepted answers are corrected, the lecturer can re-mark all scripts. Adjustments the lecturer made by hand are preserved.

## Why not a machine-learning model?

A rule-based, layered engine is **predictable, explainable and private**. A lecturer can predict what it will accept, a student can be shown why, and no answer leaves the institution. Where the rules are not sure, the answer is flagged rather than guessed.
