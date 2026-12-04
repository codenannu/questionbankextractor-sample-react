# Question Bank Extractor — React sample

Public playground for Careerwill Question Extraction Studio **Question JSON**.

| | |
|--|--|
| Port | **5175** |
| Repo | [questionbankextractor-sample-react](https://github.com/codenannu/questionbankextractor-sample-react) |
| SDK (pinned) | `@codenkay/questionbankextractor-question-schema` **^1.0.0** |
| Stack | Vite + React 19 + MathJax 3 |

> This sample is **standalone**. It installs packages from **npm** only (nsgplayer-sample-react pattern).  
> It is **not** a published `@codenkay/questionbankextractor-react` library.

## SDK packages

| Package | Role | Used here |
|---------|------|-----------|
| [`@codenkay/questionbankextractor-question-schema`](https://www.npmjs.com/package/@codenkay/questionbankextractor-question-schema) | Question JSON + Zod | **Yes** |
| [`@codenkay/questionbankextractor-document-ir`](https://www.npmjs.com/package/@codenkay/questionbankextractor-document-ir) | Document IR schema | No — pipeline / advanced tooling |
| [`@codenkay/questionbankextractor-processing-contracts`](https://www.npmjs.com/package/@codenkay/questionbankextractor-processing-contracts) | Engine contracts | No — Nest/engine TypeScript APIs |
| [`@codenkay/questionbankextractor-extract-engine`](https://www.npmjs.com/package/@codenkay/questionbankextractor-extract-engine) | Pattern2 DOCX extract | No — **Node only** (use Next sample) |

## Related samples

| Sample | Repository | Port | Purpose |
|--------|------------|------|---------|
| **This repo** | [questionbankextractor-sample-react](https://github.com/codenannu/questionbankextractor-sample-react) | **5175** | Validate + render Question JSON |
| Next.js + extract BFF | [questionbankextractor-sample-nextjs](https://github.com/codenannu/questionbankextractor-sample-nextjs) | **3002** | Schema + **DOCX extract** on the server |

## Quick start

```bash
git clone https://github.com/codenannu/questionbankextractor-sample-react.git
cd questionbankextractor-sample-react
npm install
npm run dev
```

Open http://localhost:5175

## What it demonstrates

1. Load bundled fixture or any Studio export JSON (`mode=question`)
2. Validate with `safeParseQuestionDocument`
3. Render SCQ / MCQ / numeric HTML with Studio `.q-html` spacing
4. Typeset math via MathJax 3

## Install into your own app

```bash
npm install @codenkay/questionbankextractor-question-schema@^1.0.0 zod
```

```ts
import { safeParseQuestionDocument } from '@codenkay/questionbankextractor-question-schema';

const parsed = safeParseQuestionDocument(json);
```

For DOCX extraction in Node/Next, use the [Next.js sample](https://github.com/codenannu/questionbankextractor-sample-nextjs).

## Ports

| App | Port |
|-----|------|
| Studio API | 3150 |
| Studio UI | 5174 |
| **This sample** | **5175** |
| Next.js sample | 3002 |

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Vite on 5175 |
| `npm run build` | Typecheck + production build |
| `npm run typecheck` | `tsc --noEmit` |

## Integrate DOCX extract

This sample is **schema-only**. For server-side Pattern2 DOCX → Question JSON, use the public Next.js lab:

https://github.com/codenannu/questionbankextractor-sample-nextjs (port **3002**)

