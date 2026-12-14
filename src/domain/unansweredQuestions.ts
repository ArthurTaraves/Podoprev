import type { Anamnesis, DiabetesData, YesNo } from '../types';

// Rótulos das perguntas principais da anamnese — fonte única, usada tanto pelo
// formulário (StepAnamnesis) quanto pela lista de "Perguntas sem resposta", para
// os dois nunca divergirem.
export const MAIN_COMPLAINT_LABEL = 'Queixa principal';

type MainYesNoKey = 'hasPain' | 'wearsClosedShoesLongHours' | 'practicesPhysicalActivity' | 'hadFootWoundsBefore' | 'hadPodiatricTreatmentBefore';
type DiabetesYesNoKey = Exclude<keyof DiabetesData, 'type' | 'diagnosisTime'>;

export const MAIN_QUESTION_LABELS: Record<MainYesNoKey, string> = {
  hasPain: 'Dor nos pés?',
  wearsClosedShoesLongHours: 'Usa calçado fechado por muitas horas?',
  practicesPhysicalActivity: 'Realiza atividade física?',
  hadFootWoundsBefore: 'Já teve feridas nos pés?',
  hadPodiatricTreatmentBefore: 'Já fez tratamento podológico antes?',
};

export const DIABETES_QUESTION_LABELS: Record<DiabetesYesNoKey, string> = {
  hasDiabetes: 'Possui diabetes?',
  hasMedicalFollowUp: 'Faz acompanhamento médico?',
  usesMedication: 'Usa medicação?',
  hadFootWound: 'Já teve ferida nos pés?',
  hadAmputation: 'Já teve amputação?',
  hasTingling: 'Sente formigamento nos pés?',
  hasNumbness: 'Sente dormência nos pés?',
  hasColorChange: 'Percebe alteração de cor nos pés?',
  hasTemperatureChange: 'Percebe alteração de temperatura nos pés?',
  hasHealingDifficulty: 'Tem dificuldade de cicatrização?',
};

// Na mesma ordem em que aparecem no formulário.
const MAIN_KEYS: MainYesNoKey[] = ['hasPain', 'wearsClosedShoesLongHours', 'practicesPhysicalActivity', 'hadFootWoundsBefore', 'hadPodiatricTreatmentBefore'];
const DIABETES_DETAIL_KEYS: Exclude<DiabetesYesNoKey, 'hasDiabetes'>[] = [
  'hasMedicalFollowUp',
  'usesMedication',
  'hadFootWound',
  'hadAmputation',
  'hasTingling',
  'hasNumbness',
  'hasColorChange',
  'hasTemperatureChange',
  'hasHealingDifficulty',
];

// `undefined` (documento antigo sem o campo) conta como em branco, igual a null.
const isBlank = (answer: YesNo | undefined) => answer === null || answer === undefined;

/** "Possui diabetes?" é a única pergunta obrigatória do formulário. */
export function isDiabetesAnswered(anamnesis: Anamnesis): boolean {
  return !isBlank(anamnesis.diabetes?.hasDiabetes);
}

/**
 * Rótulos das perguntas principais visíveis que ficaram sem resposta, calculados
 * na hora a partir do formulário (nada disso é salvo). Conta a queixa principal em
 * branco e as perguntas sim/não; as perguntas de diabetes só entram quando
 * "Possui diabetes?" é "sim" (senão ficam escondidas no formulário). Campos
 * opcionais de detalhe (intensidade/local da dor, tipo e tempo de diagnóstico) e
 * os fatores de risco em checkbox não contam. Não interfere no score: pergunta em
 * branco continua valendo 0 pontos em riskScore.ts.
 */
export function listUnansweredQuestions(anamnesis: Anamnesis): string[] {
  const unanswered: string[] = [];
  if (!(anamnesis.mainComplaint ?? '').trim()) unanswered.push(MAIN_COMPLAINT_LABEL);
  for (const key of MAIN_KEYS) {
    if (isBlank(anamnesis[key])) unanswered.push(MAIN_QUESTION_LABELS[key]);
  }
  const diabetes = anamnesis.diabetes;
  if (isBlank(diabetes?.hasDiabetes)) unanswered.push(DIABETES_QUESTION_LABELS.hasDiabetes);
  if (diabetes?.hasDiabetes === 'sim') {
    for (const key of DIABETES_DETAIL_KEYS) {
      if (isBlank(diabetes[key])) unanswered.push(DIABETES_QUESTION_LABELS[key]);
    }
  }
  return unanswered;
}
