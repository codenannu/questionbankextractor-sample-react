import type { Question } from '@codenkay/questionbankextractor-question-schema';

type Props = {
  question: Question;
  showSolution: boolean;
};

export function QuestionCard({ question, showSolution }: Props) {
  return (
    <article className="card">
      <div className="card-meta">
        <span className="badge">Q{question.no}</span>
        <span className="badge">{question.type}</span>
        {question.type !== 'numeric' && (
          <span>answers: {question.answers.join(', ') || '—'}</span>
        )}
        {question.type === 'numeric' && question.numericAnswer && (
          <span>numeric: {question.numericAnswer.value}</span>
        )}
      </div>

      <div
        className="q-html"
        dangerouslySetInnerHTML={{ __html: question.value }}
      />

      {question.options.map((opt) => (
        <div
          key={opt.prompt}
          className={`option${opt.iscorrect ? ' correct' : ''}`}
        >
          <span className="option-key">{opt.prompt.toUpperCase()}.</span>
          <div
            className="q-html"
            dangerouslySetInnerHTML={{ __html: opt.value }}
          />
        </div>
      ))}

      {showSolution && question.solutions ? (
        <div className="solution">
          <h3>Solution</h3>
          <div
            className="q-html"
            dangerouslySetInnerHTML={{ __html: question.solutions }}
          />
        </div>
      ) : null}
    </article>
  );
}
