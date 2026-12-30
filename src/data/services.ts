import type { FeeId } from './fees';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  href: string;
  tier: 'priority' | 'additional';
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  visitorOpening: string;
  whoItIsFor: readonly string[];
  firstSession: string;
  optionsAndLimitations: string;
  whenOtherCare: string;
  feeIds: readonly FeeId[];
  formatNote: string;
  hypotheticalExample?: string;
  faqs: readonly ServiceFaq[];
  relatedIds: readonly string[];
  comparisonHubHref?: string;
  comparisonHubLabel?: string;
}

export interface ComparisonHub {
  slug: string;
  href: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  items: readonly {
    label: string;
    href: string;
    summary: string;
    focusPoints: readonly string[];
  }[];
  guidance: string;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'anxiety',
    slug: 'anxiety',
    href: '/therapy/anxiety/',
    tier: 'priority',
    title: 'Anxiety support in Wheelers Hill and online',
    shortTitle: 'Anxiety',
    metaTitle: 'Anxiety Support in Wheelers Hill & Online | Evolving Mindz',
    metaDescription:
      'Support for persistent worry, racing thoughts and physical tension. Clinical hypnotherapy and psychotherapy with Dr Bandara Bandaranayake.',
    summary:
      'Persistent worry, restlessness or overthinking that makes everyday decisions, sleep or work feel harder than they should.',
    visitorOpening:
      'If your mind rarely switches off — replaying conversations, anticipating what might go wrong, or feeling tight in your chest before ordinary tasks — you are not alone. Anxiety can feel exhausting even when life looks manageable from the outside.',
    whoItIsFor: [
      'Adults and adolescents aged 12 and over living with ongoing worry, tension or overwhelm.',
      'People experiencing work, study, family or social pressure alongside physical stress signs.',
      'Anyone curious whether combining psychotherapy and clinical hypnotherapy fits their preferences.',
    ],
    firstSession:
      'Your first paid session lasts 60 minutes. We map out when worry tends to rise, how it affects sleep or daily routines, what you have already tried and what you would like to change. If hypnotherapy feels appropriate, we explain it plainly and decide together before starting.',
    optionsAndLimitations:
      'Depending on your goals, I draw on clinical hypnotherapy, CBT, ACT, solution-focused brief therapy and relaxation techniques. Progress varies from person to person. I cannot guarantee specific outcomes or a fixed number of sessions.',
    whenOtherCare:
      'If anxiety is severe, linked with medical symptoms (such as chest pain or thyroid concerns), or you are thinking about medication, please speak with your GP. If you feel unable to stay safe, contact Emergency on 000 or Lifeline on 13 11 14.',
    feeIds: ['individual'],
    formatNote: '60-minute sessions in person in Wheelers Hill or online across Australia. English and Sinhala available.',
    faqs: [
      {
        question: 'What happens on the free 15-minute phone call?',
        answer:
          'You can ask questions about my background, how sessions work, fees and online or in-person availability. You share only what feels comfortable, and there is no obligation to book a paid session.',
      },
      {
        question: 'Will I lose control during hypnotherapy?',
        answer:
          'No. Clinical hypnotherapy is a calm, focused conversation. You stay aware of your surroundings, can speak or pause at any moment, and will not be asked to do anything against your wishes.',
      },
      {
        question: 'Do I have to commit to a package of sessions?',
        answer:
          'No. On the free call I may suggest starting with up to three sessions if that suits your goals, but you pay per session and decide after each visit whether to continue.',
      },
    ],
    relatedIds: ['panic-attacks', 'phobias', 'stress'],
    comparisonHubHref: '/overcome-your-anxiety-depression/',
    comparisonHubLabel: 'Compare anxiety and depression support',
  },
  {
    id: 'depression',
    slug: 'depression',
    href: '/therapy/depression/',
    tier: 'priority',
    title: 'Low mood and depression support',
    shortTitle: 'Depression & low mood',
    metaTitle: 'Depression & Low Mood Support in Wheelers Hill | Evolving Mindz',
    metaDescription:
      'Calm, practical support for low mood, fatigue and loss of motivation in Wheelers Hill and online across Australia.',
    summary:
      'Low mood, flattened energy or losing interest in routines that once mattered, supported at a steady and manageable pace.',
    visitorOpening:
      'Low mood does not always look like dramatic sadness. Often it feels like waking up already tired, putting off small tasks, withdrawing from people you care about or feeling disconnected from parts of life that used to matter.',
    whoItIsFor: [
      'Adults and adolescents aged 12 and over dealing with mild to moderate low mood, discouragement or loss of motivation.',
      'People navigating life transitions, prolonged stress or feelings of being stuck.',
      'Clients looking for non-judgemental support alongside existing GP or medical care.',
    ],
    firstSession:
      'In a 60-minute initial session, we talk through what your days currently feel like, sleep and energy patterns, supports around you and one or two realistic aims. We move at a pace that respects your energy rather than forcing unrealistic goals.',
    optionsAndLimitations:
      'Sessions may combine psychotherapy, ACT, CBT-informed planning, solution-focused steps and gentle relaxation or imagery. Clinical hypnotherapy is used only when suitable and agreed. Results vary and cannot be guaranteed.',
    whenOtherCare:
      'Because I am not a medical doctor or psychologist, I recommend consulting your GP for persistent or severe depression, physical health checks, medication questions or a Medicare Mental Health Treatment Plan. For urgent crisis support, call 000, Lifeline (13 11 14) or Suicide Call Back Service (1300 659 467).',
    feeIds: ['individual'],
    formatNote: '60-minute sessions in person in Wheelers Hill or online across Australia. English and Sinhala available.',
    faqs: [
      {
        question: 'Can I attend sessions while also seeing my GP or another health professional?',
        answer:
          'Yes. Many people work with a GP alongside talking therapy or hypnotherapy. With your permission, I can discuss coordination, though I do not provide medical diagnoses or medication advice.',
      },
      {
        question: 'What if I am not sure whether it is depression or burnout?',
        answer:
          'You do not need a label before getting in touch. We can talk plainly about what you have been experiencing during the free 15-minute phone call and help you decide whether my service is a sensible fit.',
      },
      {
        question: 'Are Medicare rebates available?',
        answer:
          'No. Medicare rebates are not available for sessions at Evolving Mindz. Please check directly with your private health insurer if you want to explore potential policy cover.',
      },
    ],
    relatedIds: ['anxiety', 'stress', 'confidence'],
    comparisonHubHref: '/overcome-your-anxiety-depression/',
    comparisonHubLabel: 'Compare anxiety and depression support',
  },
  {
    id: 'trauma-ptsd',
    slug: 'trauma-ptsd',
    href: '/therapy/trauma-ptsd/',
    tier: 'priority',
    title: 'Trauma and PTSD-related support',
    shortTitle: 'Trauma & PTSD',
    metaTitle: 'Trauma & PTSD Support in Wheelers Hill & Online | Evolving Mindz',
    metaDescription:
      'Trauma-informed psychotherapy and clinical hypnotherapy with a focus on safety, pacing and personal choice. Wheelers Hill and online.',
    summary:
      'Gentle, paced support for difficult past experiences, hypervigilance or feeling easily triggered — with safety and choice first.',
    visitorOpening:
      'After frightening, distressing or prolonged difficult experiences, the body and mind can stay on alert long after the event has passed. You may notice vivid memories, disrupted sleep, sudden tension or a strong urge to avoid reminders.',
    whoItIsFor: [
      'Adults and older adolescents seeking steady, paced support around distressing past experiences.',
      'People who want clarity about methods, boundaries and choice before deciding how to proceed.',
      'Clients looking to strengthen day-to-day grounding and emotional regulation.',
    ],
    firstSession:
      'The first 60-minute session does not require you to recount traumatic events in detail. We focus on what feels most important right now, your current safety and support network, pacing, grounding options and whether my scope fits your needs.',
    optionsAndLimitations:
      'Depending on readiness and preference, sessions may include grounding skills, relaxation, psychotherapy, ACT, ego-state approaches or hypnotherapy. Where EMDR-informed methods are discussed, I am transparent that my EMDR training is from workshops and short courses rather than accredited practitioner certification. Outcomes vary and cannot be promised.',
    whenOtherCare:
      'For acute trauma, severe PTSD, active dissociation or crisis situations, specialist care from a GP, psychologist or psychiatrist may be the safest option. I will discuss referral pathways honestly if another service would serve you better. In an emergency call 000 or Lifeline on 13 11 14.',
    feeIds: ['individual'],
    formatNote: '60-minute sessions in person in Wheelers Hill or online across Australia. English and Sinhala available.',
    faqs: [
      {
        question: 'Will I have to describe everything that happened in the first session?',
        answer:
          'No. You stay in charge of what you share and when. Early sessions focus on stability, goals and feeling comfortable with the pace.',
      },
      {
        question: 'Are you an accredited EMDR practitioner?',
        answer:
          'No. My EMDR training comes from workshops and short courses. I explain my training scope and alternative options clearly before any trauma-focused technique is considered.',
      },
      {
        question: 'How do you decide if online sessions are suitable for trauma work?',
        answer:
          'We discuss your privacy, home environment, support contacts and comfort level during the free 15-minute phone call and first session. If in-person or specialist care seems safer, I will tell you plainly.',
      },
    ],
    relatedIds: ['anxiety', 'panic-attacks', 'depression'],
  },
  {
    id: 'phobias',
    slug: 'phobias',
    href: '/therapy/phobias/',
    tier: 'priority',
    title: 'Support for specific phobias and avoidance',
    shortTitle: 'Phobias',
    metaTitle: 'Phobia Support in Wheelers Hill & Online | Evolving Mindz',
    metaDescription:
      'Collaborative support for specific fears and avoidance using clinical hypnotherapy and psychotherapy. Wheelers Hill and online.',
    summary:
      'Practical, step-by-step work for specific fears — such as flying, driving, needles or enclosed spaces — that narrow daily choices.',
    visitorOpening:
      'A specific fear can shrink life quietly. You may know logically that a lift, flight, dental visit or highway stretch is safe, yet your body reacts instantly — steering you toward detours, cancellations or persistent dread.',
    whoItIsFor: [
      'Adults and adolescents aged 12 and over dealing with specific fears or strong avoidance habits.',
      'People preparing for an upcoming travel, medical, driving or speaking situation.',
      'Anyone wanting calm, gradual preparation rather than being pushed abruptly into fear.',
    ],
    firstSession:
      'During the first 60-minute appointment, we clarify what triggers the fear response, how avoidance currently shows up, your physical warning signs and a concrete, realistic goal. We agree on a gentle pace together.',
    optionsAndLimitations:
      'Work commonly draws on clinical hypnotherapy, gradual mental rehearsal, CBT-informed strategies, relaxation and guided imagery. I do not force exposure or promise immediate elimination of a fear.',
    whenOtherCare:
      'If a phobia involves severe medical risk, complex trauma or prevents essential health care, coordinating with your GP or a registered psychologist may be helpful.',
    feeIds: ['individual'],
    formatNote: '60-minute sessions in person in Wheelers Hill or online across Australia. English and Sinhala available.',
    faqs: [
      {
        question: 'Will you force me to confront what I fear?',
        answer:
          'No. We work collaboratively and gradually. Any step you take — in session or between appointments — is discussed and agreed beforehand.',
      },
      {
        question: 'How many sessions are usually needed?',
        answer:
          'It varies depending on how long the fear has been present and how complex the situation is. On the free phone call I may suggest an initial starting point, with no obligation to book a package.',
      },
    ],
    relatedIds: ['panic-attacks', 'anxiety', 'confidence'],
    comparisonHubHref: '/overcome-your-phobia-and-panic-attacks/',
    comparisonHubLabel: 'Compare phobias and panic attacks support',
  },
  {
    id: 'panic-attacks',
    slug: 'panic-attacks',
    href: '/therapy/panic-attacks/',
    tier: 'priority',
    title: 'Support for panic attacks and fear of episodes',
    shortTitle: 'Panic attacks',
    metaTitle: 'Panic Attack Support in Wheelers Hill & Online | Evolving Mindz',
    metaDescription:
      'Support for sudden panic episodes, racing heart and fear of future attacks. Wheelers Hill and online across Australia.',
    summary:
      'Steady support for sudden waves of intense fear, physical symptoms and the ongoing worry about when the next episode might happen.',
    visitorOpening:
      'A panic attack can arrive out of nowhere — heart racing, shortness of breath, dizziness or a sudden sense that something is seriously wrong. Often the fear of having another episode becomes just as disruptive as the attack itself.',
    whoItIsFor: [
      'Adults and adolescents aged 12 and over who have had sudden panic episodes (following medical checks where appropriate).',
      'People who have started avoiding shops, driving, public transport or social settings out of fear of panic.',
      'Clients looking for practical grounding skills alongside talking therapy and hypnotherapy.',
    ],
    firstSession:
      'Your first 60-minute session explores what happens before, during and after an episode, any medical checks you have had, and what situations feel hardest. You leave with clear understanding of our options and simple starting strategies.',
    optionsAndLimitations:
      'I draw on CBT-informed psychoeducation, breathing and progressive muscle relaxation, ACT and clinical hypnotherapy to address both physical arousal and fear-of-fear patterns. Individual progress varies.',
    whenOtherCare:
      'Because panic symptoms can resemble heart, respiratory or other medical conditions, please see your GP or seek emergency care (000) to rule out medical causes, especially for new or changing chest pain, fainting or severe shortness of breath.',
    feeIds: ['individual'],
    formatNote: '60-minute sessions in person in Wheelers Hill or online across Australia. English and Sinhala available.',
    faqs: [
      {
        question: 'Should I see a doctor before booking for panic attacks?',
        answer:
          'Yes, if you have not yet had physical symptoms checked by a doctor. Ruling out medical causes is an important first step and gives peace of mind.',
      },
      {
        question: 'Can online sessions work if driving makes me anxious?',
        answer:
          'Yes. Online video sessions across Australia let you start from a familiar setting while we build confidence and practical tools.',
      },
    ],
    relatedIds: ['anxiety', 'phobias', 'stress'],
    comparisonHubHref: '/overcome-your-phobia-and-panic-attacks/',
    comparisonHubLabel: 'Compare phobias and panic attacks support',
  },
  // --- 7 Additional Services (Preserved Legacy URLs) ---
  {
    id: 'stress',
    slug: 'release-stress-detox-emotions-online-in-person-therapy',
    href: '/release-stress-detox-emotions-online-in-person-therapy/',
    tier: 'additional',
    title: 'Stress and emotional regulation',
    shortTitle: 'Stress & emotional regulation',
    metaTitle: 'Stress & Emotional Regulation Support | Evolving Mindz',
    metaDescription:
      'Practical support for everyday pressure, emotional overload and chronic stress in Wheelers Hill and online.',
    summary: 'Practical ways to handle work, study, caregiving and everyday emotional pressure without burnout.',
    visitorOpening:
      'Ongoing stress rarely shows up as one dramatic crisis. It builds quietly through tight deadlines, poor sleep, irritability, family demands and feeling permanently stretched thin.',
    whoItIsFor: [
      'Adults balancing demanding work, study, parenting or caregiving commitments.',
      'Adolescents aged 12 and over facing exam, school or peer pressure.',
      'People wanting grounded emotional regulation skills rather than quick fixes.',
    ],
    firstSession:
      'We review your main pressure points, how stress shows up in sleep, mood and habits, and identify one or two realistic adjustments alongside relaxation techniques.',
    optionsAndLimitations:
      'Sessions use talking therapy, progressive muscle relaxation, guided imagery, CBT/ACT tools and clinical hypnotherapy. I do not make medical “detox” claims.',
    whenOtherCare:
      'Prolonged stress can affect physical health. Check in with your GP for ongoing fatigue, blood pressure, sleep disorders or persistent physical symptoms.',
    feeIds: ['individual'],
    formatNote: '60-minute sessions in person in Wheelers Hill or online across Australia.',
    faqs: [
      {
        question: 'Is this a medical or “emotional detox” programme?',
        answer:
          'No. Sessions focus on realistic stress management, emotional regulation, boundary setting and relaxation habits.',
      },
    ],
    relatedIds: ['anxiety', 'depression', 'confidence'],
  },
  {
    id: 'couples',
    slug: 'relationship-marriage-counselling-online-in-person',
    href: '/relationship-marriage-counselling-online-in-person/',
    tier: 'additional',
    title: 'Couples counselling',
    shortTitle: 'Couples counselling',
    metaTitle: 'Couples Counselling in Wheelers Hill & Online | Evolving Mindz',
    metaDescription:
      'Structured 90-minute couples counselling sessions in Wheelers Hill or online across Australia. AUD $200 per session.',
    summary: 'Structured 90-minute joint sessions helping both partners slow down conflict, listen and rebuild clarity.',
    visitorOpening:
      'Even caring relationships can fall into repeating loops — the same argument escalating quickly, unspoken resentment or feeling like you are speaking past each other.',
    whoItIsFor: [
      'Couples navigating communication breakdowns, trust concerns or major life transitions.',
      'Partners seeking a calm, impartial setting where both voices are heard.',
      'Couples comfortable meeting in person in Wheelers Hill or together online.',
    ],
    firstSession:
      'Couples appointments run for 90 minutes. Both partners have equal time to describe what feels strained, what still matters and what you hope will improve. We agree on communication ground rules and clear next steps.',
    optionsAndLimitations:
      'I facilitate structured, respectful dialogue using psychotherapy and solution-focused frameworks. Couples counselling cannot guarantee a specific relationship outcome or prevent every disagreement.',
    whenOtherCare:
      'Joint counselling is not suitable where there is ongoing domestic or family violence, coercion or immediate safety risk. For confidential 24/7 support, contact 1800RESPECT (1800 737 732) or Emergency on 000.',
    feeIds: ['couples'],
    formatNote: '90-minute joint sessions (AUD $200) in person in Wheelers Hill or online across Australia. English and Sinhala available.',
    faqs: [
      {
        question: 'How long is a couples session and what does it cost?',
        answer: 'Couples counselling sessions run for 90 minutes and cost AUD $200.',
      },
      {
        question: 'Do both partners need to attend?',
        answer:
          'Yes, joint sessions are designed for both people to participate together. If you want individual support first, you can book a 60-minute individual session.',
      },
    ],
    relatedIds: ['stress', 'anxiety', 'confidence'],
  },
  {
    id: 'life-coaching',
    slug: 'unlock-potential-with-life-coaching-online-in-person',
    href: '/unlock-potential-with-life-coaching-online-in-person/',
    tier: 'additional',
    title: 'Life coaching',
    shortTitle: 'Life coaching',
    metaTitle: 'Life Coaching in Wheelers Hill & Online | Evolving Mindz',
    metaDescription:
      'Structured goal-focused life coaching beginning with a 90-minute assessment (AUD $300) and 60-minute follow-ups (AUD $180).',
    summary: 'Goal-focused sessions for career transitions, decision-making, habits and personal direction.',
    visitorOpening:
      'Sometimes you are not looking for clinical therapy — you want clear thinking space, accountability and a structured plan for a career shift, personal goal or next chapter.',
    whoItIsFor: [
      'Adults facing career decisions, leadership transitions or major personal changes.',
      'People wanting structured goals and follow-through rather than clinical mental health treatment.',
      'Clients who appreciate a calm, evidence-informed sounding board.',
    ],
    firstSession:
      'Life coaching begins with a 90-minute assessment session (AUD $300) to map priorities, strengths, constraints and realistic milestones. Subsequent follow-up coaching sessions run for 60 minutes (AUD $180).',
    optionsAndLimitations:
      'Coaching focuses on present goals and future actions. If mental health difficulties such as severe anxiety, depression or trauma emerge, I will discuss switching focus to therapy or referring to an appropriate practitioner.',
    whenOtherCare:
      'For regulated financial, legal, medical or specialist career licensing advice, please consult a qualified professional in that field.',
    feeIds: ['coaching-assessment', 'coaching-followup'],
    formatNote: '90-minute assessment (AUD $300), then 60-minute follow-ups (AUD $180). Confirm in-person or online format during your free call.',
    faqs: [
      {
        question: 'How is life coaching different from therapy?',
        answer:
          'Coaching focuses on clarifying practical goals, decisions and accountability for everyday performance and direction. Therapy focuses on emotional distress, unhelpful patterns and mental wellbeing.',
      },
      {
        question: 'What is the fee for life coaching?',
        answer:
          'The initial 90-minute assessment is AUD $300, and subsequent 60-minute coaching sessions are AUD $180.',
      },
    ],
    relatedIds: ['confidence', 'stress'],
  },
  {
    id: 'fertility',
    slug: 'fertility-hypnotherapy-parenthood-melbourne',
    href: '/fertility-hypnotherapy-parenthood-melbourne/',
    tier: 'additional',
    title: 'Fertility and IVF emotional support',
    shortTitle: 'Fertility & IVF support',
    metaTitle: 'Fertility & IVF Emotional Support | Evolving Mindz',
    metaDescription:
      'Compassionate emotional support during fertility treatment and IVF. Non-medical complementary support in Wheelers Hill and online.',
    summary: 'Emotional support for the stress, uncertainty and waiting periods of fertility journeys and IVF.',
    visitorOpening:
      'Fertility challenges and IVF cycles can take a quiet emotional toll — weeks of waiting, medical appointments, hope, disappointment and unsolicited advice from well-meaning people.',
    whoItIsFor: [
      'Individuals or couples seeking emotional steadiness during natural conception attempts or IVF.',
      'People wanting calm relaxation tools to cope with clinic visits and waiting periods.',
      'Anyone seeking non-medical, judgement-free support alongside their fertility team.',
    ],
    firstSession:
      'In the first 60-minute session, we discuss what feels heaviest emotionally, how the process is affecting sleep, stress or relationships, and which relaxation or talking-therapy approaches feel most supportive.',
    optionsAndLimitations:
      'This service provides emotional support only. I make no promises about conception, pregnancy or IVF success rates, and sessions never replace medical fertility care.',
    whenOtherCare:
      'All medical investigations, treatment plans and medication questions belong with your GP, gynaecologist or fertility specialist.',
    feeIds: ['individual', 'couples'],
    formatNote: '60-minute individual sessions (AUD $180) or 90-minute couples sessions (AUD $200). In person or online.',
    faqs: [
      {
        question: 'Can hypnotherapy increase the chance of getting pregnant?',
        answer:
          'No. I do not make conception or IVF success-rate claims. Sessions focus purely on emotional support, stress reduction and coping through a demanding process.',
      },
    ],
    relatedIds: ['stress', 'anxiety', 'couples'],
  },
  {
    id: 'chronic-pain',
    slug: 'chronic-pain-relief-hypnotherapy-melbourne',
    href: '/chronic-pain-relief-hypnotherapy-melbourne/',
    tier: 'additional',
    title: 'Chronic pain complementary support',
    shortTitle: 'Chronic pain support',
    metaTitle: 'Chronic Pain Complementary Support | Evolving Mindz',
    metaDescription:
      'Complementary clinical hypnotherapy and psychotherapy supporting people living with chronic pain. Not a cure or medical treatment.',
    summary: 'Complementary support focused on stress, tension and coping alongside medical pain management.',
    visitorOpening:
      'Living with ongoing pain affects more than the body. Over time it drains sleep, patience, mood and confidence in making simple plans.',
    whoItIsFor: [
      'Adults living with medically assessed persistent pain seeking complementary coping strategies.',
      'People interested in relaxation, pacing and reducing pain-related tension or distress.',
    ],
    firstSession:
      'We review your current medical care, how pain affects daily life and sleep, and explore safe, gentle relaxation and cognitive strategies that complement your doctor’s plan.',
    optionsAndLimitations:
      'Clinical hypnotherapy and psychotherapy are offered strictly as complementary support. There is no promise of curing, eliminating or medically treating the underlying cause of pain.',
    whenOtherCare:
      'Always seek medical assessment for new, worsening or undiagnosed pain, and follow your GP or pain specialist’s plan regarding medication and physical rehabilitation.',
    feeIds: ['individual'],
    formatNote: '60-minute sessions in person in Wheelers Hill or online across Australia.',
    faqs: [
      {
        question: 'Does this replace my doctor or physiotherapist?',
        answer:
          'No. Sessions complement medical and physical care by supporting relaxation, sleep routines and emotional coping.',
      },
    ],
    relatedIds: ['stress', 'depression', 'anxiety'],
  },
  {
    id: 'weight',
    slug: 'lose-weight-be-healthy-hypnotherapy-melbourne',
    href: '/lose-weight-be-healthy-hypnotherapy-melbourne/',
    tier: 'additional',
    title: 'Weight management and eating habits',
    shortTitle: 'Weight management',
    metaTitle: 'Weight Management & Habit Support | Evolving Mindz',
    metaDescription:
      'Respectful, non-stigmatising support for emotional eating, stress habits and realistic routines. No promised weight change.',
    summary: 'Respectful, non-stigmatising support for emotional eating, stress patterns and sustainable daily habits.',
    visitorOpening:
      'Changes in weight and eating patterns are rarely about willpower alone. Stress, poor sleep, busy schedules, emotional cues and years of strict dieting can all pull habits off course.',
    whoItIsFor: [
      'Adults looking for calm, non-judgemental support around stress eating or habitual patterns.',
      'People wanting realistic, sustainable routines rather than rigid or shaming rules.',
    ],
    firstSession:
      'We talk respectfully about your relationship with food, stress triggers, routines and what a healthy, workable pattern looks like for your life — without judgement or unrealistic targets.',
    optionsAndLimitations:
      'I use psychotherapy, ACT, habit awareness and clinical hypnotherapy to support behaviour and stress coping. I do not prescribe diets or promise specific weight changes.',
    whenOtherCare:
      'For eating disorders, medical weight management, metabolic conditions or tailored nutrition plans, please consult your GP, an accredited practising dietitian or a specialist service.',
    feeIds: ['individual'],
    formatNote: '60-minute sessions in person in Wheelers Hill or online across Australia.',
    faqs: [
      {
        question: 'Do you guarantee a certain amount of weight loss?',
        answer:
          'No. Every body and circumstance is different. Sessions focus on respectful habit change, emotional cues and sustainable wellbeing.',
      },
    ],
    relatedIds: ['stress', 'confidence', 'anxiety'],
  },
  {
    id: 'confidence',
    slug: 'boost-self-esteem-confidence-hypnotherapy-melbourne',
    href: '/boost-self-esteem-confidence-hypnotherapy-melbourne/',
    tier: 'additional',
    title: 'Confidence and self-esteem',
    shortTitle: 'Confidence & self-esteem',
    metaTitle: 'Confidence & Self-Esteem Support | Evolving Mindz',
    metaDescription:
      'Practical support for self-doubt, perfectionism and confidence in work, study and everyday life. Wheelers Hill and online.',
    summary: 'Practical support for self-doubt, harsh self-criticism and building steady confidence through action.',
    visitorOpening:
      'Low confidence often looks like holding back in meetings, over-preparing to avoid mistakes, second-guessing small decisions or assuming other people are handling life effortlessly.',
    whoItIsFor: [
      'Adults and adolescents aged 12 and over dealing with self-criticism, imposter feelings or perfectionism.',
      'People preparing for presentations, interviews, study milestones or new social situations.',
    ],
    firstSession:
      'We look at where self-doubt hits hardest, the self-talk patterns involved and one small, concrete real-world step you can test between sessions.',
    optionsAndLimitations:
      'Sessions combine CBT/ACT thinking skills, solution-focused goal setting and clinical hypnotherapy. Confidence tends to grow gradually through practice rather than overnight.',
    whenOtherCare:
      'Where low self-worth sits alongside severe depression, trauma or safety concerns, addressing those foundations with your GP or appropriate specialist care comes first.',
    feeIds: ['individual'],
    formatNote: '60-minute sessions in person in Wheelers Hill or online across Australia.',
    hypotheticalExample:
      'Hypothetical example: A university student who avoids speaking in tutorials agrees to start with one manageable goal — asking a single prepared question in a small group during week two — while practising calmer breathing and noticing self-critical thoughts without treating them as facts.',
    faqs: [
      {
        question: 'Is confidence work suitable for teenagers?',
        answer:
          'Yes, I work with adolescents aged 12 and over. Consent, parent or guardian involvement and confidentiality boundaries are discussed individually before starting.',
      },
    ],
    relatedIds: ['anxiety', 'life-coaching', 'depression'],
  },
];

export const PRIORITY_SERVICES = SERVICES.filter((s) => s.tier === 'priority');
export const ADDITIONAL_SERVICES = SERVICES.filter((s) => s.tier === 'additional');

export function getServiceById(id: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.id === id);
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export const COMPARISON_HUBS: readonly ComparisonHub[] = [
  {
    slug: 'overcome-your-anxiety-depression',
    href: '/overcome-your-anxiety-depression/',
    title: 'Anxiety and depression: understanding the difference',
    metaTitle: 'Anxiety vs Depression Support | Evolving Mindz',
    metaDescription:
      'Compare anxiety and low-mood support at Evolving Mindz in Wheelers Hill and online across Australia.',
    intro:
      'Anxiety and low mood frequently overlap, which can make it hard to know where to start. The guide below outlines how each commonly shows up and links to the dedicated service page for each.',
    items: [
      {
        label: 'Anxiety support',
        href: '/therapy/anxiety/',
        summary: 'Focuses on persistent worry, racing thoughts, physical tension and anticipating threat.',
        focusPoints: [
          'Restlessness, feeling “on edge” or struggling to switch off',
          'Overthinking conversations, decisions or worst-case scenarios',
          'Tight chest, jaw tension or disrupted sleep from racing thoughts',
        ],
      },
      {
        label: 'Depression & low mood support',
        href: '/therapy/depression/',
        summary: 'Focuses on drained energy, low motivation, discouragement and feeling disconnected.',
        focusPoints: [
          'Flat or persistently low mood and loss of interest in usual routines',
          'Fatigue, heaviness or difficulty starting everyday tasks',
          'Self-critical thoughts and withdrawing from friends or family',
        ],
      },
    ],
    guidance:
      'You do not need to decide which label fits before speaking with me. During a free 15-minute phone call, we can talk through what you have been noticing and decide on a practical starting point — or discuss whether GP or specialist care is more suitable.',
  },
  {
    slug: 'overcome-your-phobia-and-panic-attacks',
    href: '/overcome-your-phobia-and-panic-attacks/',
    title: 'Phobias and panic attacks: understanding the difference',
    metaTitle: 'Phobias vs Panic Attacks Support | Evolving Mindz',
    metaDescription:
      'Compare support for specific phobias and sudden panic attacks at Evolving Mindz in Wheelers Hill and online.',
    intro:
      'Phobias and panic attacks both involve intense fear responses, yet they often behave differently day to day. Knowing the distinction helps clarify what we might work on first.',
    items: [
      {
        label: 'Phobia support',
        href: '/therapy/phobias/',
        summary: 'An intense fear triggered by a specific object, setting or activity, often leading to avoidance.',
        focusPoints: [
          'Clear trigger such as flying, driving, needles, heights or enclosed spaces',
          'Strong urge to detour, cancel or avoid the situation altogether',
          'Gradual, collaborative pacing and mental rehearsal',
        ],
      },
      {
        label: 'Panic attack support',
        href: '/therapy/panic-attacks/',
        summary: 'Sudden waves of intense physical fear that can arrive unexpectedly, plus worry about future episodes.',
        focusPoints: [
          'Rapid heartbeat, shortness of breath, dizziness or sudden rush of alarm',
          'Fear of when or where another episode might happen',
          'Grounding, regulation tools and medical checks where appropriate',
        ],
      },
    ],
    guidance:
      'If you have experienced new or unexplained physical symptoms such as chest pain or severe dizziness, please see your GP or seek emergency care (000) to rule out medical causes before starting therapy.',
  },
];
