// Bloco discreto com as perguntas da anamnese que ficaram sem resposta (lista
// calculada por listUnansweredQuestions, domain/unansweredQuestions.ts). Não
// renderiza nada quando todas foram respondidas.
export function UnansweredQuestions({ questions, style }: { questions: string[]; style?: React.CSSProperties }) {
  if (questions.length === 0) return null;
  return (
    <div className="card" style={{ marginBottom: 20, ...style }}>
      <h4 style={{ marginTop: 0, marginBottom: 4 }}>Perguntas sem resposta ({questions.length})</h4>
      <p className="hint" style={{ marginTop: 0, marginBottom: 8 }}>
        O nível de atenção considera apenas o que foi respondido.
      </p>
      <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, color: 'var(--color-text-muted)' }}>
        {questions.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ul>
    </div>
  );
}
