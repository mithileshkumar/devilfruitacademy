# Devil Fruit Academy

Use Node 24.15+ and run `npm ci` then `npm run build`. Preview with `python3 -m http.server 8080 -d dist`. Any static host can serve the contents of dist.

## Editing the curriculum

1. Open content/order.json. The five arrays correspond to N5, N4, N3, N2 and N1.
2. Swap the filenames in an array to change the order, or move a name between levels. Leave each lesson's id unchanged. The id connects student notes and completion to that lesson, even after a move.
3. Edit individual JSON files in content to change text, hints, PDF page numbers or choices. For a new lesson, duplicate a file, assign a unique id, and add its filename without .json to the order. Use an empty pages array when there are no notes.
4. Run npm run build. The catalog script validates the IDs and regenerates data.ts. Do not edit data.ts directly.

## Practice

- content/vocabulary.json contains themed word lists with a page number, term, meaning and hint. The test builder draws three different distractors from the same list. Use at least four unique meanings.
- content/grammar.json holds complete MCQs with source pages. Keep test IDs stable to retain score history.
- tests.ts assembles these tests and supplemental higher-level reviews. question.ts handles hints and options in both lessons and tests. practice.ts and practice.html manage scoring and retries.
- The last five full scores per test, preferences, notes and completed lessons are stored locally under michi1. Retry rounds do not replace full scores.

Contact shows the mentor email address and opens an email draft when it is clicked. 
Only N5 is enabled. Add the zero-based level index to available in main.ts when releasing another course. The other levels retain their saved data.

Study notes live in content/study-notes.json. Each section maps to original PDF page IDs. Rows contain Japanese, an optional reading, and the meaning. Repeated worksheets are grouped. No source scans are required. Lessons show kana readings and romaji so the Japanese is easier to pronounce.
