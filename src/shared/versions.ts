/**
 * Full @codenkay/questionbankextractor-* catalog.
 * This React sample only installs packages marked usedInSample.
 * extract-engine / processing-contracts are Node/Nest (Studio + portal-api).
 */
export const PACKAGE_MATRIX = [
  {
    name: '@codenkay/questionbankextractor-question-schema',
    version: '1.0.0',
    role: 'Question JSON Zod schema + validators',
    usedInSample: true,
  },
  {
    name: '@codenkay/questionbankextractor-document-ir',
    version: '1.0.0',
    role: 'Document IR schema (pipeline / advanced tooling)',
    usedInSample: false,
  },
  {
    name: '@codenkay/questionbankextractor-processing-contracts',
    version: '1.0.0',
    role: 'Reader/parser/stage TypeScript contracts',
    usedInSample: false,
  },
  {
    name: '@codenkay/questionbankextractor-extract-engine',
    version: '1.0.0',
    role: 'Pattern2 DOCX extract API (Node — Studio + portal-api)',
    usedInSample: false,
  },
] as const;

export const SAMPLE_PINNED = PACKAGE_MATRIX.filter((p) => p.usedInSample);
