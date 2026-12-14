import type { Ref } from 'react';
import type { YesNo } from '../../types';

interface Props {
  label: string;
  value: YesNo;
  onChange: (value: YesNo) => void;
  // Opcional: contorno vermelho de pergunta obrigatória não respondida. Sem ele
  // (o normal), o HTML renderizado é exatamente o de sempre.
  invalid?: boolean;
  ref?: Ref<HTMLDivElement>;
}

const INVALID_STYLE = {
  outline: '2px solid var(--color-risk-high)',
  outlineOffset: 6,
  borderRadius: 'var(--radius-sm)',
} as const;

export function YesNoToggle({ label, value, onChange, invalid, ref }: Props) {
  return (
    <div ref={ref} className="field" style={invalid ? INVALID_STYLE : undefined} aria-invalid={invalid || undefined}>
      <label>{label}</label>
      <div className="yesno-group">
        <button
          type="button"
          className={`yesno-btn ${value === 'sim' ? 'selected-yes' : ''}`}
          onClick={() => onChange(value === 'sim' ? null : 'sim')}
        >
          Sim
        </button>
        <button
          type="button"
          className={`yesno-btn ${value === 'nao' ? 'selected-no' : ''}`}
          onClick={() => onChange(value === 'nao' ? null : 'nao')}
        >
          Não
        </button>
      </div>
    </div>
  );
}
