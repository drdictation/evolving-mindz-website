import { getFeeById } from './fees';
import { PRACTITIONER } from './practitioner';
import { SITE } from './site';

export interface FaqEntry {
  question: string;
  answer: string;
  linkHref?: string;
  linkLabel?: string;
}

const individual = getFeeById('individual');
const couples = getFeeById('couples');
const coachingAssessment = getFeeById('coaching-assessment');
const coachingFollowup = getFeeById('coaching-followup');

export const GENERAL_FAQS: readonly FaqEntry[] = [
  {
    question: 'How much does an individual therapy session cost?',
    answer: `An individual session costs ${individual.feeLabel} and lasts ${individual.durationMinutes} minutes. There is no minimum commitment or package purchase required.`,
    linkHref: '/fees/',
    linkLabel: 'View all fees and policies',
  },
  {
    question: 'How much is a couples counselling session or life coaching?',
    answer: `Couples counselling is ${couples.feeLabel} for ${couples.durationMinutes} minutes. Life coaching starts with a ${coachingAssessment.durationMinutes}-minute assessment (${coachingAssessment.feeLabel}), followed by ${coachingFollowup.durationMinutes}-minute sessions (${coachingFollowup.feeLabel}).`,
    linkHref: '/fees/',
    linkLabel: 'Compare fees',
  },
  {
    question: 'Do I have to commit to three sessions?',
    answer:
      'No. During the free 15-minute phone call I may suggest three individual sessions (AUD $540 total) as a starting point depending on your goals, but you never have to buy a package and you decide after each visit whether to continue.',
  },
  {
    question: 'What is Dr Bandaranayake’s doctorate in?',
    answer: `${PRACTITIONER.titleClarification} My clinical practice began in ${PRACTITIONER.practiceStartYear}.`,
    linkHref: '/about-us/',
    linkLabel: 'View qualifications and background',
  },
  {
    question: 'Are consultations available in Sinhala?',
    answer:
      'Yes. Consultations are available in both English and Sinhala, in person by appointment in Wheelers Hill or online across Australia.',
  },
  {
    question: 'Do you see teenagers and adolescents?',
    answer:
      'Yes, I work with adults and adolescents aged 12 and over. For ages 12–17, parent or guardian involvement, consent and confidentiality boundaries are discussed individually before booking.',
  },
  {
    question: 'Are Medicare rebates available?',
    answer:
      'No Medicare rebate is available for sessions at Evolving Mindz. Private health cover depends on your individual insurer and policy, so please check directly with your insurer.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'Please give at least 24 hours’ notice to cancel or reschedule. Changes made with less than 24 hours’ notice may incur a 50% fee, with discretion for emergencies and exceptional circumstances.',
    linkHref: '/fees/#policies',
    linkLabel: 'Read fee terms',
  },
  {
    question: 'Where is the clinic and can I walk in?',
    answer: `In-person appointments take place at ${SITE.address.full}. ${SITE.address.note}`,
    linkHref: '/location/',
    linkLabel: 'Clinic location details',
  },
  {
    question: 'What happens during clinical hypnotherapy?',
    answer:
      'Clinical hypnotherapy uses calm, focused attention alongside talking therapy to examine habits and rehearse calmer responses. You remain aware and in control throughout and can pause or stop at any time.',
    linkHref: '/approach/',
    linkLabel: 'Read about my approach',
  },
];
