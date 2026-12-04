# Question Bank Extractor — React sample

Official **public sample / demo** for validating and rendering Careerwill Question Extraction Studio **Question JSON**.

This is **not** a published `@codenkay/questionbankextractor-react` library. Map this GitHub repo as the product sample/demo link (nsg-player sample pattern).

| | |
|--|--|
| Port | **5175** |
| Repo | [questionbankextractor-sample-react](https://github.com/codenannu/questionbankextractor-sample-react) |
| Package (pinned locally) | `@codenkay/questionbankextractor-question-schema` **1.0.0** |
| Stack | Vite + React 19 + MathJax 3 |

> This sample mirrors the [nsgplayer-sample-react](https://github.com/codenannu/nsgplayer-sample-react) pattern: a **standalone** consumer app. After packages are published to npm, drop the `file:` dependency and pin the published version.

## Quick start

```bash
# From sibling layout (recommended while packages are unpublished):
#   crwill-nodejs/
#     question-bank-extractor/
#     questionbankextractor-sample-react/

cd questionbankextractor-sample-react
# Build schema package once from the monorepo
(cd ../question-bank-extractor && npm run build:packages)
npm install
npm run dev
```

Open http://localhost:5175

## What it demonstrates

1. Load bundled fixture or any Studio export JSON file
2. Validate with `safeParseQuestionDocument`
3. Render SCQ / MCQ / numeric HTML with Studio `.q-html` spacing
4. Typeset math via MathJax

## After npm publish

```bash
npm install @codenkay/questionbankextractor-question-schema@^1.0.0 zod
```

Update `package.json` to remove the `file:../question-bank-extractor/packages/question-schema` dependency.

## Related

| Resource | Location |
|----------|----------|
| Studio monorepo | [question-bank-extractor](https://github.com/codenannu/question-bank-extractor) |
| Publish guide | `question-bank-extractor/docs/packages/PUBLISH.md` |
| Web rendering notes | `question-bank-extractor/docs/integration/WEB_APP_RENDERING.md` |

## Ports

| App | Port |
|-----|------|
| Studio API | 3150 |
| Studio UI | 5174 |
| **This sample** | **5175** |
