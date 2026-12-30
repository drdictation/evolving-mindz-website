export interface Qualification {
  award: string;
  institution: string;
}

export interface Membership {
  organisation: string;
  category: string;
  note: string;
}

export interface TherapeuticApproach {
  name: string;
  description: string;
}

export const PRACTITIONER = {
  fullName: 'Dr Bandara Bandaranayake',
  displayHeading: 'Dr Bandara Bandaranayake, PhD (Monash)',
  role: 'Clinical Hypnotherapist & Psychotherapist',
  practiceStartYear: 2018,
  orcidUrl: 'https://orcid.org/0009-0006-4248-9811',
  titleClarification:
    'The title “Dr” reflects a PhD in Education from Monash University. I am not a medical doctor or a registered psychologist.',
  shortBio:
    'I’m Dr Bandara Bandaranayake, a clinical hypnotherapist and psychotherapist. I have been in clinical practice since 2018. My doctorate is in education. My work in teaching, research and public administration has shaped my interest in how people respond to pressure and make decisions.',
  extendedBackground: [
    'Before entering clinical practice in 2018, my career spanned teaching and educational administration in Sri Lanka, as well as public service roles in New Zealand and Victoria.',
    'That background informs a calm, practical and structured way of working. I focus on helping people notice unhelpful patterns, clarify what matters to them and build steady day-to-day responses.',
    'Consultations are available in English and Sinhala for adults and adolescents aged 12 and over, in person by appointment in Wheelers Hill or online across Australia.',
  ],
  qualifications: [
    { award: 'PhD in Education', institution: 'Monash University, Australia' },
    { award: 'MPhil in Sociology', institution: 'University of Colombo, Sri Lanka' },
    { award: 'Bachelor of Education (Honours)', institution: 'University of Colombo, Sri Lanka' },
    { award: 'Diploma of Clinical Hypnotherapy', institution: 'Academy of Advanced Changework' },
    { award: 'Diploma of Neuro-Linguistic Programming', institution: 'Academy of Advanced Changework' },
  ] as readonly Qualification[],
  memberships: [
    {
      organisation: 'Australian Hypnotherapists Association',
      category: 'Clinical Member',
      note: 'Current membership status to be confirmed before public launch.',
    },
    {
      organisation: 'Australian & New Zealand Mental Health Association',
      category: 'Member',
      note: 'Current membership status to be confirmed before public launch.',
    },
  ] as readonly Membership[],
  scopeBoundaries: [
    'I am not a medical doctor, psychiatrist or registered psychologist.',
    'I do not prescribe medication, issue formal medical diagnoses or complete Medicare Mental Health Treatment Plans.',
    'My EMDR training comes from workshops and short courses. I do not hold accredited EMDR practitioner status.',
    'Therapy is collaborative and voluntary. You can ask questions at any stage and stop whenever you choose.',
  ] as readonly string[],
  approaches: [
    {
      name: 'Clinical Hypnotherapy',
      description:
        'A focused, relaxed state used collaboratively alongside talking therapy to examine habitual responses, ease tension and rehearse calmer ways of responding. You remain aware and in control throughout.',
    },
    {
      name: 'Cognitive Behavioural Therapy (CBT)',
      description:
        'Practical strategies for recognising how thoughts, physical sensations, emotions and actions interact, and for testing smaller, manageable shifts in everyday life.',
    },
    {
      name: 'Acceptance and Commitment Therapy (ACT)',
      description:
        'Working to make room for difficult thoughts and feelings without letting them dictate your choices, while taking steady steps aligned with your personal values.',
    },
    {
      name: 'Solution-Focused Brief Therapy',
      description:
        'Clarifying what you want to be different, noticing existing strengths and building concrete, achievable goals step by step.',
    },
    {
      name: 'Progressive Muscle Relaxation & Guided Imagery',
      description:
        'Simple somatic and imagery-based practices you can learn in session and use between appointments to settle physical stress responses.',
    },
    {
      name: 'Timeline Therapy & Ego-State Techniques',
      description:
        'Exploratory approaches drawn from mixed training to reflect on past experiences, internal tension and conflicting parts of yourself, used only when appropriate and agreed beforehand.',
    },
    {
      name: 'EMDR-Informed Techniques (Workshop Training)',
      description:
        'I have completed workshop and short-course training in EMDR methods. I discuss training scope, evidence levels and alternative referral options before using any trauma-focused method.',
    },
  ] as readonly TherapeuticApproach[],
} as const;
