import { listVisitsByPatient } from '../firebase/visits';
import { listPrescriptionsByPatient } from '../firebase/prescriptions';
import { getPatientProfessionalLink } from '../firebase/patientProfessionalLinks';
import { isPrescriptionActive } from '../domain/prescriptions';
import { generatePatientReportPdf } from './pdf';
import { todayIso } from './dates';
import type { Patient } from '../types';

// Gera o mesmo relatório do botão "📄 Gerar relatório" do prontuário
// (PatientRecord.tsx), para quando o profissional o pede a partir da lista de
// pacientes — onde os atendimentos ainda não estão carregados. Reúne os mesmos
// dados que o prontuário reúne ao abrir: atendimentos do próprio profissional
// + os do profissional anterior quando o vínculo atual registra consentimento
// vivo (as regras do Firestore continuam sendo quem de fato autoriza a leitura),
// e as prescrições ativas hoje.
export async function generatePatientReportFromList(patient: Patient, professionalId: string): Promise<void> {
  const [ownVisits, link, prescriptions] = await Promise.all([
    listVisitsByPatient(patient.id, professionalId),
    getPatientProfessionalLink(patient.id, professionalId),
    listPrescriptionsByPatient(patient.id, professionalId),
  ]);

  let visits = ownVisits;
  const previousId = link?.previousProfessionalId ?? null;
  const consented = link?.status === 'active' && link.historyAccessConsented === true;
  if (previousId && consented) {
    const sharedVisits = await listVisitsByPatient(patient.id, previousId);
    const byId = new Map(ownVisits.map((visit) => [visit.id, visit]));
    for (const visit of sharedVisits) byId.set(visit.id, visit);
    visits = Array.from(byId.values()).sort((a, b) => b.date - a.date);
  }

  const today = todayIso();
  generatePatientReportPdf(patient, visits, prescriptions.filter((p) => isPrescriptionActive(p, today)));
}
