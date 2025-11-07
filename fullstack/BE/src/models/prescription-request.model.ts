import { PrescriptionRequest } from '../common/types';

const now = new Date();
const oneDayMs = 24 * 60 * 60 * 1000;

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function generateTimestamp(daysAgo: number): string {
  const date = new Date(now.getTime() - daysAgo * oneDayMs);
  return date.toISOString();
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const syncDurations = ['1 min.', '5 sec.', '30 sec.', '2 min.', '10 sec.', '45 sec.'];
const senderNames = [
  'Dr. Sarah Mitchell',
  'Dr. James Anderson',
  'Dr. Emily Chen',
  'Dr. Michael Rodriguez',
  'Dr. Lisa Thompson',
  'Dr. David Kim',
  'Dr. Jennifer Martinez',
  'Dr. Robert Wilson',
  'Dr. Maria Garcia',
  'Dr. Christopher Lee',
  'Dr. Amanda White',
  'Dr. Daniel Brown',
  'Dr. Jessica Taylor',
  'Dr. Kevin Johnson',
  'Dr. Nicole Davis',
];

const labReportMessages = [
  'Blood test results are ready for review. All values are within normal ranges.',
  'Complete metabolic panel completed. Please review the attached results.',
  'Lipid panel results available. Cholesterol levels require attention.',
  'Hematology report ready. White blood cell count is elevated.',
  'Thyroid function test results are in. TSH levels are normal.',
  'Liver function tests completed. All enzymes are within normal limits.',
  'Kidney function panel ready for review. Creatinine levels are stable.',
  'Vitamin D levels test completed. Results indicate supplementation needed.',
];

const renewalMessages = [
  'Prescription renewal request for medication. Patient requires refill.',
  'Medication renewal needed. Patient has been compliant with treatment.',
  'Prescription refill request. Current supply is running low.',
  'Medication renewal approved. Please process the refill.',
  'Prescription renewal for chronic condition. Patient is stable.',
  'Medication refill request. Dosage remains the same.',
  'Prescription renewal needed. Patient has follow-up scheduled.',
  'Medication renewal request. Insurance coverage verified.',
];

const freeTextMessages = [
  'Patient called regarding appointment scheduling. Please follow up.',
  'Question about insurance coverage for upcoming procedure.',
  'Request for medical records to be sent to specialist.',
  'Patient inquiry about test preparation instructions.',
  'Follow-up needed on previous consultation.',
  'Patient requested information about treatment options.',
  'Urgent: Patient experiencing side effects from medication.',
  'General inquiry about office hours and availability.',
  'Patient needs clarification on discharge instructions.',
  'Request for prior authorization for procedure.',
];

function generateRequest(type: 'labReport' | 'renewal' | 'freeText', daysAgo: number): PrescriptionRequest {
  let message: string;
  switch (type) {
    case 'labReport':
      message = randomChoice(labReportMessages);
      break;
    case 'renewal':
      message = randomChoice(renewalMessages);
      break;
    case 'freeText':
      message = randomChoice(freeTextMessages);
      break;
  }

  return {
    id: generateId(),
    type,
    senderName: randomChoice(senderNames),
    timestampIso: generateTimestamp(daysAgo),
    syncDuration: randomChoice(syncDurations),
    message,
    isRead: false,
  };
}

export const prescriptionRequests: PrescriptionRequest[] = [
  generateRequest('labReport', 0),
  generateRequest('renewal', 0),
  generateRequest('freeText', 0),
  generateRequest('labReport', 0),
  generateRequest('renewal', 0),

  generateRequest('freeText', 1),
  generateRequest('labReport', 1),
  generateRequest('renewal', 1),
  generateRequest('freeText', 1),
  generateRequest('labReport', 1),

  generateRequest('renewal', 2),
  generateRequest('freeText', 2),
  generateRequest('labReport', 2),
  generateRequest('renewal', 2),
  generateRequest('freeText', 2),

  generateRequest('labReport', 3),
  generateRequest('renewal', 3),
  generateRequest('freeText', 3),
  generateRequest('labReport', 3),
  generateRequest('renewal', 3),

  generateRequest('freeText', 4),
  generateRequest('labReport', 4),
  generateRequest('renewal', 5),
  generateRequest('freeText', 5),
  generateRequest('labReport', 6),
  generateRequest('renewal', 6),
  generateRequest('freeText', 7),
  generateRequest('labReport', 7),
  generateRequest('renewal', 7),
  generateRequest('freeText', 7),
];

