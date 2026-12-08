export interface JourneyCounter {
  value: number;
  suffix: string;
  label: string;
}

export interface SafetyPromise {
  icon: string;
  copy: string;
}

export interface SafetyChip {
  icon: string;
  label: string;
}

export interface PentemindMind {
  id: string;
  name: string;
  outcome: string;
  side: 'left' | 'right';
  y: number;
}

export interface PentemindElement {
  title: string;
  description: string;
  icon: string;
}

export interface JourneyProgramme {
  name: string;
  description: string;
  illustration: string;
  tone: 'blue' | 'pink' | 'purple';
}

export interface CurriculumFeature {
  title: string;
  description: string;
  icon: string;
}

export interface DayJourneyStep {
  title: string;
  description: string;
  image: string;
  icon: string;
}

export interface ParentAppBenefit {
  copy: string;
  icon: string;
}

export interface JourneyFaq {
  question: string;
  answer: string;
}

export interface WhyKidzeeContent {
  pageTitle: string;
  hero: {
    title: string;
    subtitle: string;
    principle: string;
    principleEmphasis: string;
    counters: readonly JourneyCounter[];
    startLabel: string;
    visitLabel: string;
  };
  navigation: readonly { label: string; href: string }[];
  safety: {
    id: string;
    title: string;
    tagline: string;
    promises: readonly SafetyPromise[];
    chips: readonly SafetyChip[];
    priority: string;
    photoPlaceholder: string;
    photoDescription: string;
  };
  pentemind: {
    id: string;
    title: string;
    tagline: string;
    diagramLabel: string;
    minds: readonly PentemindMind[];
    elementsTitle: string;
    elements: readonly PentemindElement[];
    closing: string;
  };
  programmes: {
    id: string;
    title: string;
    label: string;
    heading: string;
    highlight: string;
    intro: string;
    cards: readonly JourneyProgramme[];
    homeLearning: {
      title: string;
      description: string;
      availabilityNote: string;
    };
  };
  curriculum: {
    id: string;
    title: string;
    footnote: string;
    features: readonly CurriculumFeature[];
  };
  day: {
    id: string;
    title: string;
    tagline: string;
    note: string;
    steps: readonly DayJourneyStep[];
  };
  parentApp: {
    id: string;
    title: string;
    tagline: string;
    benefits: readonly ParentAppBenefit[];
  };
  // Client approval is required before publishing this legacy strip.
  legacy: {
    statement: string;
    detail: string;
  };
  finalCta: {
    title: string;
    visitLabel: string;
    whatsappLabel: string;
  };
  faqs: readonly JourneyFaq[];
}

export const whyKidzeeContent = {
  pageTitle: 'The Kidzee Journey',
  hero: {
    title: 'Why Kidzee?',
    subtitle: 'Nurturing Gen-Next',
    principle: 'The Kidzee Family follows the policy of',
    principleEmphasis: 'WRFC – What Is Right For the Child',
    counters: [
      { value: 23, suffix: '', label: 'Years of Legacy' },
      { value: 2500, suffix: '+', label: 'Pre-schools across India & Nepal' },
    ],
    startLabel: 'Start the Journey',
    visitLabel: 'Book a School Visit',
  },
  navigation: [
    { label: 'Safety', href: '#station-safety' },
    { label: 'Pentemind', href: '#station-pentemind' },
    { label: 'Programmes', href: '#station-programmes' },
    { label: 'NEP & NCF', href: '#station-curriculum' },
    { label: 'A Day', href: '#station-day' },
    { label: 'Parent App', href: '#station-parent-app' },
  ],
  safety: {
    id: 'station-safety',
    title: 'Safety & Security',
    tagline: 'Our promise, everyday!',
    promises: [
      {
        icon: '🛡️',
        copy: 'Every Kidzee centre goes through extensive audit procedures done by the Zee Learn team to provide a safe and secure environment for every child.',
      },
      {
        icon: '🎓',
        copy: 'Every staff member goes through extensive training to help nurture every child as per their comfortable space.',
      },
      {
        icon: '🔒',
        copy: 'Safety, security and care are at the heart of everything we do.',
      },
      {
        icon: '💛',
        copy: 'Kidzee’s I Care initiative promotes children’s rights and well-being. Ask our team how these principles are practised at this centre.',
      },
    ],
    chips: [
      { icon: '🛡️', label: 'Secure Infrastructure' },
      { icon: '📹', label: 'CCTV Surveillance' },
      { icon: '🪪', label: 'Verified & Trained Staff' },
      { icon: '✚', label: 'Health & Hygiene Standards' },
      { icon: '🧒', label: 'Child-Centric Environment' },
      { icon: '💛', label: 'I Care · Child Rights' },
    ],
    priority: "At Kidzee, your child's safety is our top priority",
    photoPlaceholder: 'Staff photo placeholder',
    photoDescription: 'Replace this visual with src/assets/images/why/safety-team.jpg when the school supplies a staff photo.',
  },
  pentemind: {
    id: 'station-pentemind',
    title: 'Pentemind',
    tagline: 'The Learning Minds',
    diagramLabel: 'Five learning minds connected to the Pentemind brain',
    minds: [
      { id: 'focused', name: 'Focused Mind', outcome: 'Knowledge Retention', side: 'left', y: 120 },
      { id: 'analytical', name: 'Analytical Mind', outcome: 'Knowledge Application', side: 'left', y: 250 },
      { id: 'conscientious', name: 'Conscientious Mind', outcome: 'Knowledge Acquisition', side: 'left', y: 380 },
      { id: 'inventive', name: 'Inventive Mind', outcome: 'Knowledge Development', side: 'right', y: 180 },
      { id: 'empathetic', name: 'Empathetic Mind', outcome: 'Emotional Balance propagates real learning', side: 'right', y: 320 },
    ],
    elementsTitle: '5 Core Elements of Pentemind',
    elements: [
      {
        icon: '🧠',
        title: 'Cognitive Growth',
        description: 'Activities that challenge thinking skills help children solve problems and make decisions independently.',
      },
      {
        icon: '🤝',
        title: 'Social and Emotional Development',
        description: 'Pentemind encourages group activities, teaching children how to communicate effectively, collaborate, and empathize.',
      },
      {
        icon: '🏃',
        title: 'Physical Growth',
        description: 'Kidzee integrates physical play to improve motor skills and overall health.',
      },
      {
        icon: '💡',
        title: 'Creative Exploration',
        description: 'Play-based learning stimulates imagination, helping children think outside the box.',
      },
      {
        icon: '💛',
        title: 'Moral and Ethical Awareness',
        description: 'Storytelling and discussions instill values, shaping responsible individuals.',
      },
    ],
    closing: 'By focusing on these elements, Pentemind ensures that each child reaches their full potential in a nurturing and supportive environment.',
  },
  programmes: {
    id: 'station-programmes',
    title: 'The 8 Programmes',
    label: 'Kidzee’s early-learning approach',
    heading: 'Little programmes, big',
    highlight: 'discoveries',
    intro: 'The 8 unique programmes of our child-centric learning pedagogy, Pentemind, foster young minds at an early age.',
    cards: [
      { name: 'Whirl & Twirl', description: 'Develops locomotor and non-locomotor activities', illustration: '🎵', tone: 'blue' },
      { name: 'Mental Might', description: 'Fosters emotional well-being', illustration: '🧠', tone: 'pink' },
      { name: 'Show Stopper', description: 'Encourages originality', illustration: '🎭', tone: 'blue' },
      { name: 'Artsy', description: 'Boosts brain power', illustration: '🎨', tone: 'purple' },
      { name: 'Critical Thinking', description: 'Promotes goal orientation to achieve the desired goal', illustration: '💡', tone: 'blue' },
      { name: 'Eco Conscious', description: 'Facilitates sustainability', illustration: '🌱', tone: 'pink' },
      { name: 'Personality Development', description: 'Increases self-confidence', illustration: '🌟', tone: 'purple' },
      { name: 'Tell-a-Tale', description: "Develops skills and capabilities to think 'out-of-the-box'", illustration: '📚', tone: 'pink' },
    ],
    homeLearning: {
      title: 'Learning can continue at home',
      description: 'The brochure introduces Fantasy Box as a home-learning activity that encourages parents to take part in a child’s learning.',
      availabilityNote: 'Please ask the Jankipuram team whether this resource is currently available at the centre.',
    },
  },
  curriculum: {
    id: 'station-curriculum',
    title: 'Features adapted in our curriculum from NEP* and NCF*',
    footnote: '* NEP – National Education Policy | * NCF – National Curriculum Framework',
    features: [
      { title: 'Foundation in Literacy and Numeracy', description: 'Building strong basics for lifelong learning.', icon: '📖' },
      { title: 'Art Education', description: 'Encouraging creativity, imagination and self-expression.', icon: '🎨' },
      { title: 'Personal Safety', description: 'Developing awareness and life skills for a safe tomorrow.', icon: '🛡️' },
      { title: 'Mental Health', description: 'Nurturing emotional well-being and positive mindsets.', icon: '💗' },
      { title: 'Panchkosh (Effective Human Development)', description: 'Holistic development of mind, body and consciousness.', icon: '🌱' },
      { title: 'Analytical Skills and Critical Thinking', description: 'Encouraging curiosity, problem-solving and logical reasoning.', icon: '💡' },
      { title: 'Assessment – Smriti', description: 'Continuous, holistic and child-centric progress tracking.', icon: '📋' },
      { title: 'Assessment (Parent and Child Self Assessment)', description: "Empowering parents as partners in their child's growth.", icon: '👨‍👩‍👧' },
      { title: 'Education to go beyond academics', description: 'Experiential learning for real-world readiness and future success.', icon: '🚀' },
    ],
  },
  day: {
    id: 'station-day',
    title: 'A Day at Kidzee',
    tagline: 'A visual journey of learning, growth & joy',
    note: 'This order is illustrative. Please confirm the school’s real routine.',
    steps: [
      { title: 'Warm Welcome', description: 'Every day begins with a warm smile, a friendly hello and a feeling of belonging.', image: 'welcome.jpg', icon: '👋' },
      { title: 'Circle Time', description: 'We come together to share, listen, sing and set the tone for a happy day.', image: 'circle-time.jpg', icon: '👨‍👩‍👧‍👦' },
      { title: 'Music & Movement', description: 'Music and movement boost mood, improve coordination and support overall development.', image: 'music.jpg', icon: '🎵' },
      { title: 'Creative Activities', description: 'Art and craft activities spark creativity, self-expression and help children think imaginatively.', image: 'creative.jpg', icon: '🎨' },
      { title: 'Healthy Snack Time', description: 'Nutritious snacks fuel little bodies and minds for a day full of learning and play.', image: 'snack.jpg', icon: '🍎' },
      { title: 'Storytelling', description: 'Stories spark imagination, build vocabulary and help children understand the world around them.', image: 'storytelling.jpg', icon: '📚' },
      { title: 'Outdoor Play', description: 'Fresh air, movement and fun help build strong bodies, confidence and lasting friendships.', image: 'outdoor-play.jpg', icon: '🏃' },
      { title: 'Happy Home Time', description: 'We end the day with full hearts, happy smiles and beautiful memories to take home.', image: 'home-time.jpg', icon: '🏡' },
    ],
  },
  parentApp: {
    id: 'station-parent-app',
    title: 'Stay Connected',
    tagline: 'The Kidzee Parent App',
    benefits: [
      { icon: '📱', copy: "Parents stay informed and connected with their child's daily activities." },
      { icon: '🔔', copy: 'Instant updates, alerts and important information reach parents seamlessly.' },
      { icon: '✓', copy: 'Accurate attendance tracking for better monitoring.' },
      { icon: '🔐', copy: 'Student data is stored securely and is easily accessible when required.' },
    ],
  },
  legacy: {
    statement: 'Part of the Zee Learn family, an Essel Group business',
    detail: '23 years of legacy | 2500+ pre-schools across India & Nepal',
  },
  finalCta: {
    title: 'A Safe Space. A Happy Place. A Brighter Future.',
    visitLabel: 'Book a School Visit',
    whatsappLabel: 'Chat on WhatsApp',
  },
  faqs: [
    {
      question: 'What safety measures are in place?',
      answer: 'Every Kidzee centre goes through extensive audit procedures done by the Zee Learn team. Every staff member goes through extensive training, and safety, security and care are at the heart of everything we do.',
    },
    {
      question: 'What is Pentemind?',
      answer: 'Pentemind is the learning minds approach: Focused Mind for Knowledge Retention, Analytical Mind for Knowledge Application, Conscientious Mind for Knowledge Acquisition, Inventive Mind for Knowledge Development, and Empathetic Mind for Emotional Balance that propagates real learning.',
    },
    {
      question: 'How is the curriculum aligned with NEP and NCF?',
      answer: 'Features adapted in the curriculum include foundational literacy and numeracy, art education, personal safety, mental health, Panchkosh, analytical skills and critical thinking, child-centric assessment, parent and child self-assessment, and education beyond academics.',
    },
    {
      question: 'What does a day at Kidzee look like?',
      answer: 'An illustrative day can include a warm welcome, circle time, music and movement, creative activities, healthy snack time, storytelling, outdoor play and happy home time. Please confirm the school’s real routine.',
    },
  ],
} satisfies WhyKidzeeContent;
