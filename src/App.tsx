import { useCallback, useEffect, useState } from 'react';
import {
  QUESTION_SCHEMA_VERSION,
  safeParseQuestionDocument,
  type Question,
  type QuestionDocument,
} from '@codenkay/questionbankextractor-question-schema';
import { QuestionCard } from './components/QuestionCard';
import { PACKAGE_MATRIX, SAMPLE_PINNED } from './shared/versions';

type LoadState =
  | { kind: 'loading' }
  | { kind: 'ok'; doc: QuestionDocument }
  | { kind: 'error'; message: string };

async function typesetMath() {
  const mathjax = (window as unknown as {
    MathJax?: { typesetPromise?: (nodes?: Element[]) => Promise<unknown> };
  }).MathJax;
  if (mathjax?.typesetPromise) {
    await mathjax.typesetPromise();
  }
}

export default function App() {
  const [state, setState] = useState<LoadState>({ kind: 'loading' });
  const [showSolutions, setShowSolutions] = useState(true);

  const applyJson = useCallback(async (raw: unknown) => {
    const parsed = safeParseQuestionDocument(raw);
    if (!parsed.success) {
      const message =
        'error' in parsed && parsed.error && 'issues' in parsed.error
          ? parsed.error.issues.map((i: { message: string }) => i.message).join('; ')
          : 'Invalid Question JSON';
      setState({ kind: 'error', message });
      return;
    }
    setState({ kind: 'ok', doc: parsed.data });
  }, []);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch('/fixtures/sample-questions.json');
        if (!res.ok) throw new Error(`Failed to load fixture (${res.status})`);
        await applyJson(await res.json());
      } catch (err) {
        setState({
          kind: 'error',
          message: err instanceof Error ? err.message : 'Failed to load fixture',
        });
      }
    })();
  }, [applyJson]);

  useEffect(() => {
    if (state.kind !== 'ok') return;
    void typesetMath();
  }, [state, showSolutions]);

  const onFile = async (file: File | null) => {
    if (!file) return;
    try {
      const text = await file.text();
      await applyJson(JSON.parse(text));
    } catch (err) {
      setState({
        kind: 'error',
        message: err instanceof Error ? err.message : 'Could not parse JSON file',
      });
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Question Bank Extractor — React sample</h1>
        <p>
          Standalone Vite + React playground. Installs{' '}
          <code>@codenkay/questionbankextractor-question-schema</code> from{' '}
          <strong>npm</strong>, validates Studio Question JSON, and renders with
          MathJax + Studio <code>.q-html</code> spacing.
        </p>
      </header>

      <div className="toolbar">
        <label>
          Load export JSON{' '}
          <input
            type="file"
            accept="application/json,.json"
            onChange={(e) => void onFile(e.target.files?.[0] ?? null)}
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={showSolutions}
            onChange={(e) => setShowSolutions(e.target.checked)}
          />{' '}
          Show solutions
        </label>
        {state.kind === 'loading' && <span className="status">Loading fixture…</span>}
        {state.kind === 'ok' && (
          <span className="status ok">
            Valid · {state.doc.questions.length} question(s) · schema{' '}
            {state.doc.schemaVersion} (pkg {QUESTION_SCHEMA_VERSION})
          </span>
        )}
        {state.kind === 'error' && <span className="status error">{state.message}</span>}
      </div>

      {state.kind === 'ok' &&
        state.doc.questions.map((q: Question) => (
          <QuestionCard key={q.no} question={q} showSolution={showSolutions} />
        ))}

      <section className="pkg-panel" aria-label="Package catalog">
        <h2>SDK packages</h2>
        <p className="pkg-note">
          Pinned in this sample:{' '}
          {SAMPLE_PINNED.map((p) => `${p.name}@^${p.version}`).join(', ')}.
          Other packages are for Studio / portal-api (Node), not this browser demo.
        </p>
        <table>
          <thead>
            <tr>
              <th>Package</th>
              <th>Version</th>
              <th>Used here</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {PACKAGE_MATRIX.map((p) => (
              <tr key={p.name}>
                <td>
                  <code>{p.name}</code>
                </td>
                <td>{p.version}</td>
                <td>{p.usedInSample ? 'Yes' : 'No'}</td>
                <td>{p.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <footer>
        Port <strong>5175</strong> · Studio UI 5174 · Studio API 3150 · npm scope{' '}
        <code>@codenkay/questionbankextractor-*</code>
      </footer>
    </div>
  );
}
