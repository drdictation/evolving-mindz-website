export type FeeId =
  | 'free-call'
  | 'individual'
  | 'couples'
  | 'coaching-assessment'
  | 'coaching-followup';

export interface FeeItem {
  id: FeeId;
  service: string;
  durationMinutes: number;
  feeAud: number;
  feeLabel: string;
  lateFeeAud: number;
  lateFeeLabel: string;
  formats: string;
  notes: string;
}

export const FEES: readonly FeeItem[] = [
  {
    id: 'free-call',
    service: 'Initial telephone conversation',
    durationMinutes: 15,
    feeAud: 0,
    feeLabel: 'Free',
    lateFeeAud: 0,
    lateFeeLabel: 'None',
    formats: 'Telephone',
    notes: 'Ask questions, discuss fees and format, and decide whether to arrange a session.',
  },
  {
    id: 'individual',
    service: 'Individual therapy',
    durationMinutes: 60,
    feeAud: 180,
    feeLabel: 'AUD $180',
    lateFeeAud: 90,
    lateFeeLabel: 'AUD $90 (50%)',
    formats: 'In person (Wheelers Hill) or online',
    notes: 'For adults and adolescents aged 12 and over. No minimum session commitment.',
  },
  {
    id: 'couples',
    service: 'Couples counselling',
    durationMinutes: 90,
    feeAud: 200,
    feeLabel: 'AUD $200',
    lateFeeAud: 100,
    lateFeeLabel: 'AUD $100 (50%)',
    formats: 'In person (Wheelers Hill) or online',
    notes: 'Joint session for both partners to share perspectives and agree on shared goals.',
  },
  {
    id: 'coaching-assessment',
    service: 'Life coaching assessment',
    durationMinutes: 90,
    feeAud: 300,
    feeLabel: 'AUD $300',
    lateFeeAud: 150,
    lateFeeLabel: 'AUD $150 (50%)',
    formats: 'Confirm format during free call',
    notes: 'Initial structured assessment session to clarify priorities and practical direction.',
  },
  {
    id: 'coaching-followup',
    service: 'Subsequent life coaching',
    durationMinutes: 60,
    feeAud: 180,
    feeLabel: 'AUD $180',
    lateFeeAud: 90,
    lateFeeLabel: 'AUD $90 (50%)',
    formats: 'Confirm format during free call',
    notes: 'Follow-up sessions reviewing progress, obstacles and next steps.',
  },
];

export function getFeeById(id: FeeId): FeeItem {
  const item = FEES.find((fee) => fee.id === id);
  if (!item) {
    throw new Error(`Fee record not found for id: ${id}`);
  }
  return item;
}

export const FEE_POLICIES = {
  noCommitment:
    'During the free 15-minute phone call we can discuss a suggested starting plan. For some concerns, three individual sessions (AUD $540 total) may be recommended as a starting point, but there is no package purchase required and you decide after each session whether to continue.',
  cancellation:
    'Please give at least 24 hours’ notice if you need to cancel or reschedule an appointment. For changes made with less than 24 hours’ notice, a 50% fee may apply, with discretion for emergencies and exceptional circumstances. (Exact application of the cancellation rule to life coaching sessions should be confirmed prior to public launch.)',
  paymentMethods: [
    'Cash',
    'Bank transfer',
    'PayID',
    'Credit or debit card',
    'Invoice by prior arrangement',
  ] as const,
  paymentNote: 'No payment or card details are collected on this website.',
  rebates:
    'No Medicare rebate is available for clinical hypnotherapy or psychotherapy sessions at Evolving Mindz. Some private health insurers may offer partial cover depending on your policy and provider eligibility. Please check directly with your insurer before booking.',
  onlinePlatforms:
    'Online sessions are planned via video conferencing (such as Zoom or Microsoft Teams) using unique meeting invitations with waiting-room controls and recording/transcription switched off. Standing links are never published. Final platform licence suitability is being verified before launch.',
} as const;
