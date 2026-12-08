export interface TrustCounter {
  label: string;
  value: number;
  suffix: string;
  icon: string;
  tone: string;
}

export interface Programme {
  id: string;
  name: string;
  age: string;
  icon: string;
  tone: string;
  image: string;
  imageAlt: string;
  description: string;
  learns: readonly string[];
  schedule: readonly { time: string; activity: string }[];
}

export interface SiteImage {
  src: string;
  alt: string;
  category: 'Events' | 'Activities' | 'Campus' | 'Celebrations';
  width: number;
  height: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const siteContent = {
  whatsappNumber: '918604632318',
  seo: {
    siteUrl: 'https://kidzeejankipuram.in',
    openGraphImage: '/assets/images/brand/og-image.jpg',
    socialLinks: [] as string[],
  },
  school: {
    name: 'Kidzee Jankipuram',
    location: 'Sector G, Jankipuram, Lucknow, Uttar Pradesh',
    fullAddress: 'Full school address to be confirmed',
    phone: 'Phone number to be confirmed',
    email: 'Email address to be confirmed',
    hours: 'School and daycare timings to be confirmed',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Kidzee%20Jankipuram%20Sector%20G%20Lucknow&output=embed',
  },
  hero: {
    badge: 'Admissions Open 2027-28',
    firstLine: 'Where kids',
    highlights: ['play', 'learn', 'grow'],
    connector: 'and',
    description: 'A safe, joyful preschool and daycare in Jankipuram, Lucknow, where every child is curious, confident and cared for.',
    visitLabel: 'Book a School Visit',
    callLabel: 'Call Now',
    scrollLabel: 'Scroll to explore',
  },
  trustPoints: [
    { icon: '✦', label: 'Trained Teachers' },
    { icon: '♡', label: 'Safe Campus' },
    { icon: '✎', label: 'Activity-Based Learning' },
  ],
  homeSections: {
    programmes: {
      label: 'Little learners, big adventures',
      heading: 'Find a happy place to',
      highlight: 'begin',
      subtitle: 'Every programme brings caring guidance and playful discovery to a child’s day.',
      cardLinkLabel: 'Explore programme',
    },
    features: {
      label: 'Made for little learners',
      heading: 'A thoughtful place to',
      highlight: 'grow',
      subtitle: 'The everyday things that help children feel ready to explore.',
    },
    routine: {
      label: 'Little moments make a day',
      heading: 'A day at',
      highlight: 'Kidzee',
      subtitle: 'A gentle rhythm of welcome, discovery, rest and stories.',
    },
    gallery: {
      label: 'Little moments, big smiles',
      heading: 'A peek into our',
      highlight: 'happy days',
      subtitle: 'A few placeholder moments from a world of play, creativity and discovery.',
      buttonLabel: 'View Full Gallery',
    },
    testimonials: {
      label: 'Kind words from families',
      heading: 'Growing together,',
      highlight: 'one day at a time',
      subtitle: 'A few placeholder notes from families in our little community.',
      carouselLabel: 'Parent testimonials',
      carouselControlLabel: 'Choose a parent testimonial',
    },
    faq: {
      label: 'A few helpful answers',
      heading: 'Questions families',
      highlight: 'often ask',
      subtitle: 'Have another question? Our team will be happy to help.',
    },
    admissions: {
      eyebrow: 'Big smiles start with a visit',
      heading: 'Admissions Open 2027-28',
      description: 'Come meet our team, explore the school and find the right little beginning for your family.',
      visitLabel: 'Book a School Visit',
      whatsappLabel: 'WhatsApp Us',
    },
    contact: {
      label: 'Come say hello',
      heading: 'Find your way to',
      highlight: 'Kidzee',
      subtitle: 'We would love to welcome your family for a school visit.',
      inquiryHeading: 'Book a School Visit',
      inquiryNote: 'Our school visit enquiry form is coming soon. Please contact the school directly in the meantime.',
      whatsappLabel: 'Ask us on WhatsApp',
      mapTitle: 'Map showing Kidzee Jankipuram in Sector G, Lucknow',
    },
    faqContactLabel: 'Get in touch with our team',
    photoActionLabel: 'View photo',
  },
  inquiryForm: {
    eyebrow: 'We can’t wait to meet you',
    heading: 'Book a School Visit',
    description: 'Tell us a little about your family and we’ll be in touch to plan a friendly visit.',
    submitLabel: 'Send my enquiry',
    loadingLabel: 'Sending…',
    successHeading: 'Thank you!',
    successMessage: 'We will call you within 24 hours.',
    whatsappLabel: 'Chat on WhatsApp',
    anotherInquiryLabel: 'Send another inquiry',
    errorHeading: 'We couldn’t send that just now.',
    errorPrefix: 'Something went wrong. Please try again or call us on',
    retryLabel: 'Try again',
    storageError: 'Your browser could not save the short repeat-submission limit. Please enable local storage and try again.',
    rateLimitMessage: 'Please wait {seconds} seconds before sending another inquiry.',
    infoHeading: 'A happy start begins with a hello',
    infoDescription: 'Visit us, meet the team and see if Kidzee feels right for your little learner.',
    whyParentsTitle: 'Why parents choose us',
    honeypotLabel: 'Leave this field empty',
    phoneHint: 'Enter a 10-digit Indian mobile number.',
    contactLabels: {
      address: 'Address',
      phone: 'Phone',
      email: 'Email',
      hours: 'Opening hours',
    },
    infoPoints: [
      'Child-centred, playful learning',
      'A caring team and welcoming environment',
      'A school visit before you decide',
    ],
    fields: {
      parentName: 'Parent name',
      phone: 'Phone number',
      email: 'Email address',
      childName: 'Child’s name',
      programme: 'Programme',
      childAge: 'Child’s age (optional)',
      visitDate: 'Preferred visit date (optional)',
      message: 'Message (optional)',
      consent: 'I agree to be contacted by Kidzee Jankipuram regarding my inquiry',
      chooseProgramme: 'Choose a programme',
      chooseAge: 'Choose an age range',
      messageHint: 'Share anything else you’d like us to know.',
    },
    programs: ['Playgroup', 'Nursery', 'Kindergarten', 'Daycare', 'Not sure yet'],
    ages: ['Under 2 years', '2-3 years', '3-4 years', '4-5 years', '5+ years'],
    validation: {
      required: 'Please fill out this field.',
      namePattern: 'Please use letters and spaces only.',
      minLength: 'Please enter at least 2 characters.',
      phone: 'Please enter a valid 10-digit mobile number.',
      email: 'Please enter a valid email address.',
      pastDate: 'Please choose today or a future date.',
      sunday: 'Please choose a day other than Sunday.',
      consent: 'Please agree so we can respond to your inquiry.',
    },
  },
  counters: [
    { label: 'Happy Kids', value: 250, suffix: '+', icon: '☺', tone: 'pink' },
    { label: 'Years of Experience', value: 12, suffix: '+', icon: '✿', tone: 'yellow' },
    { label: 'Trained Teachers', value: 18, suffix: '+', icon: '✦', tone: 'sky' },
    { label: 'Programmes', value: 4, suffix: '', icon: '▦', tone: 'green' },
  ] satisfies readonly TrustCounter[],
  about: {
    eyebrow: 'A little about us',
    heading: 'Big beginnings start with',
    highlight: 'little moments',
    subtitle: 'A warm place to belong, explore and grow.',
    description: 'At Kidzee Jankipuram, childhood is full of small discoveries that build confidence for a lifetime. Our welcoming preschool and daycare create room for every child to learn at their own pace, make friends and feel right at home.',
    highlights: [
      'A caring, child-first approach to every day',
      'Playful experiences that encourage curiosity',
      'A welcoming partnership with families',
    ],
    buttonLabel: 'Know More',
    imageAlt: 'Young children learning and playing together in a bright classroom',
  },
  programmes: [
    {
      id: 'playgroup',
      name: 'Playgroup',
      age: '1.5–2.5 years',
      icon: '🧸',
      tone: 'pink',
      image: '/WhatsApp%20Image%202026-12-06%20at%207.56.35%20PM%20(1).jpeg',
      imageAlt: 'Young child discovering and playing with colorful blocks',
      description: 'A gentle first step into a happy world of songs, stories, sensory play and new friendships.',
      learns: ['Playful language and listening', 'Movement and sensory discovery', 'Confidence in a group'],
      schedule: [
        { time: '9:00 AM', activity: 'Welcome and free play' },
        { time: '10:00 AM', activity: 'Songs, stories and discovery' },
        { time: '11:00 AM', activity: 'Snack, outdoor play and goodbye' },
      ],
    },
    {
      id: 'nursery',
      name: 'Nursery',
      age: '2.5–3.5 years',
      icon: '🌈',
      tone: 'sky',
      image: '/WhatsApp%20Image%202026-12-06%20at%207.56.34%20PM.jpeg',
      imageAlt: 'Young children enjoying creative and social activities',
      description: 'A day of guided play that nurtures communication, independence and an eager imagination.',
      learns: ['Early language and number sense', 'Creative expression', 'Sharing and self-help skills'],
      schedule: [
        { time: '9:00 AM', activity: 'Welcome and circle time' },
        { time: '10:00 AM', activity: 'Hands-on learning and snack' },
        { time: '11:00 AM', activity: 'Play, stories and reflection' },
      ],
    },
    {
      id: 'kindergarten',
      name: 'Kindergarten',
      age: '3.5–5.5 years',
      icon: '🚀',
      tone: 'yellow',
      image: '/WhatsApp%20Image%202026-12-06%20at%207.56.35%20PM.jpeg',
      imageAlt: 'Young learner smiling while reading a book',
      description: 'A joyful foundation for school readiness, built through meaningful projects and playful practice.',
      learns: ['Early literacy and numeracy', 'Problem-solving and teamwork', 'Confidence to try new things'],
      schedule: [
        { time: '9:00 AM', activity: 'Circle time and calendar' },
        { time: '10:00 AM', activity: 'Learning centres and snack' },
        { time: '11:30 AM', activity: 'Projects, play and story time' },
      ],
    },
    {
      id: 'daycare',
      name: 'Daycare',
      age: 'Age eligibility on enquiry',
      icon: '☀️',
      tone: 'green',
      image: '/WhatsApp%20Image%202026-12-06%20at%207.56.33%20PM.jpeg',
      imageAlt: 'Child enjoying a happy and active day at preschool',
      description: 'A comfortable, caring space for little ones to play, rest and feel at home through the day.',
      learns: ['A reassuring daily rhythm', 'Time for play and quiet rest', 'Thoughtful care and connection'],
      schedule: [
        { time: 'Morning', activity: 'Arrival, breakfast and free play' },
        { time: 'Midday', activity: 'Lunch and a restful nap' },
        { time: 'Afternoon', activity: 'Gentle play and family pick-up' },
      ],
    },
  ] satisfies readonly Programme[],
  features: [
    { icon: '🛡️', title: 'Safe and secure campus', description: 'A welcoming environment with thoughtful care for children throughout the day.', tone: 'pink' },
    { icon: '🤗', title: 'Caring teachers', description: 'Warm educators who help every child feel seen, supported and ready to try.', tone: 'yellow' },
    { icon: '🧩', title: 'Learning through play', description: 'Hands-on activities make room for curiosity, creativity and discovery.', tone: 'sky' },
    { icon: '🫧', title: 'Clean, healthy spaces', description: 'Daily routines encourage clean hands, tidy spaces and healthy habits.', tone: 'green' },
    { icon: '🍎', title: 'Time to eat and rest', description: 'A calm rhythm makes space for snack breaks, meals and little rests.', tone: 'orange' },
    { icon: '💌', title: 'Family connections', description: 'Regular updates help families stay close to the little moments of the day.', tone: 'purple' },
  ],
  routine: [
    { time: '9:00', title: 'A warm welcome', description: 'Settle in, say hello and ease into the day.', icon: '👋' },
    { time: '9:30', title: 'Circle time', description: 'Share a song, a story and a few bright ideas.', icon: '🎵' },
    { time: '10:15', title: 'Play and discover', description: 'Explore activities, make things and learn together.', icon: '🧩' },
    { time: '11:15', title: 'Snack and stretch', description: 'Take a little break, refuel and enjoy some fresh air.', icon: '🍎' },
    { time: '12:00', title: 'Story and reflection', description: 'Wind down with a favourite book and a happy thought.', icon: '📚' },
    { time: '12:30', title: 'See you soon', description: 'Share a goodbye and get ready to tell your family all about it.', icon: '🏡' },
  ],
  images: [
    {
      src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=960&h=640&q=80',
      alt: 'Child smiling during an outdoor school activity',
      category: 'Activities',
      width: 960,
      height: 640,
    },
    {
      src: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=960&h=640&q=80',
      alt: 'Children discovering nature together in the sunshine',
      category: 'Events',
      width: 960,
      height: 640,
    },
    {
      src: 'https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=960&h=640&q=80',
      alt: 'Bright classroom arranged for a day of learning',
      category: 'Campus',
      width: 960,
      height: 640,
    },
    {
      src: 'https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=960&h=640&q=80',
      alt: 'Children painting and sharing a creative activity',
      category: 'Activities',
      width: 960,
      height: 640,
    },
    {
      src: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=960&h=640&q=80&sat=25',
      alt: 'A cheerful group of children celebrating together',
      category: 'Celebrations',
      width: 960,
      height: 640,
    },
    {
      src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=960&h=640&q=80&sat=-35',
      alt: 'A little learner enjoying a playful moment with friends',
      category: 'Events',
      width: 960,
      height: 640,
    },
    {
      src: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=960&h=640&q=80&sat=15',
      alt: 'A sunny outdoor corner ready for curious explorers',
      category: 'Campus',
      width: 960,
      height: 640,
    },
    {
      src: 'https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=960&h=640&q=80&sat=-20',
      alt: 'A colorful classroom corner filled with learning materials',
      category: 'Celebrations',
      width: 960,
      height: 640,
    },
    {
      src: 'https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=960&h=640&q=80&sat=20',
      alt: 'Young children creating colorful art side by side',
      category: 'Activities',
      width: 960,
      height: 640,
    },
    {
      src: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=960&h=640&q=80&sat=-10',
      alt: 'A happy class gathering for a special day',
      category: 'Celebrations',
      width: 960,
      height: 640,
    },
  ] satisfies readonly SiteImage[],
  testimonials: [
    {
      quote: 'Our little one comes home excited to tell us about the songs, stories and new things they tried.',
      name: 'Aarav’s family',
      detail: 'Playgroup family',
      rating: 5,
    },
    {
      quote: 'The warm welcome each morning has made starting preschool feel like a lovely new adventure.',
      name: 'Meera’s family',
      detail: 'Nursery family',
      rating: 5,
    },
    {
      quote: 'We appreciate the caring routine and the little updates that help us feel part of the day.',
      name: 'Kabir’s family',
      detail: 'Daycare family',
      rating: 5,
    },
    {
      quote: 'There is always a new story or activity to look forward to. Our child has grown in confidence.',
      name: 'Anaya’s family',
      detail: 'Kindergarten family',
      rating: 5,
    },
  ],
  faqs: [
    {
      question: 'How do I begin the admission process?',
      answer: 'Start by booking a school visit or speaking with our team. We can walk you through the programme options and next steps.',
    },
    {
      question: 'What are the age criteria for each programme?',
      answer: 'Playgroup is for ages 1.5–2.5 years, Nursery for 2.5–3.5 years and Kindergarten for 3.5–5.5 years. Our team can help you choose the right fit.',
    },
    {
      question: 'Can I ask about fees and school timings?',
      answer: 'Fees and timings depend on the programme and care arrangement. Please contact the school directly for current details.',
    },
    {
      question: 'Is daycare available for longer hours?',
      answer: 'Daycare is listed among our programmes. Contact the school to confirm current availability, hours and daily arrangements.',
    },
    {
      question: 'What safety and hygiene routines do you follow?',
      answer: 'Children are supported with caring supervision and everyday hygiene routines. During your school visit, our team can explain the current campus practices.',
    },
    {
      question: 'How can I book a school visit?',
      answer: 'Contact the school to arrange a convenient time for your family to visit.',
    },
  ] satisfies readonly FAQItem[],
  admissionSteps: [
    { title: 'Enquire', description: 'Tell us a little about your child and the programme you are exploring.', icon: '💬' },
    { title: 'Visit the school', description: 'See the learning spaces and meet the people who make each day special.', icon: '🏫' },
    { title: 'Submit documents', description: 'Our team will share the simple checklist for your application.', icon: '📝' },
    { title: 'Welcome to Kidzee', description: 'Get ready for a happy start and your child’s first little discoveries.', icon: '🎉' },
  ],
  documents: [
    'Child’s birth certificate',
    'Recent passport-size photographs',
    'Parent or guardian contact details',
    'Any relevant health or care notes',
  ],
  contactCards: [
    { title: 'Visit us', detail: 'Sector G, Jankipuram, Lucknow, Uttar Pradesh', icon: '📍' },
    { title: 'Call the school', detail: 'Phone number to be confirmed', icon: '☎️' },
    { title: 'Write to us', detail: 'Email address to be confirmed', icon: '✉️' },
    { title: 'School timings', detail: 'Please contact the school for current timings', icon: '🕘' },
  ],
  aboutPage: {
    story: 'We believe the earliest years should feel safe, joyful and full of possibility. Kidzee Jankipuram is a neighbourhood preschool and daycare where caring relationships and playful discovery help children take their first confident steps.',
    mission: 'To create a welcoming place where children feel cared for, curious and confident to learn through everyday experiences.',
    vision: 'To partner with families as children grow into kind, capable and enthusiastic learners.',
    values: [
      { title: 'Care', description: 'Meet every child with patience, warmth and respect.', icon: '♡' },
      { title: 'Curiosity', description: 'Make room for questions, exploration and joyful discovery.', icon: '✦' },
      { title: 'Belonging', description: 'Build a welcoming community for children and families.', icon: '☀' },
      { title: 'Growth', description: 'Celebrate each small step and each child’s unique pace.', icon: '🌱' },
    ],
    team: [
      { name: 'Our Playgroup Teacher', role: 'Early years educator', icon: '🌼' },
      { name: 'Our Nursery Teacher', role: 'Early years educator', icon: '🌈' },
      { name: 'Our Kindergarten Teacher', role: 'Early years educator', icon: '📚' },
      { name: 'Our Daycare Caregiver', role: 'Childcare educator', icon: '☀️' },
    ],
  },
  pageBanners: {
    about: { eyebrow: 'Get to know us', title: 'About Us', description: 'A little place for big beginnings.' },
    programmes: { eyebrow: 'Find their next adventure', title: 'Our Programmes', description: 'Thoughtful beginnings for every little learner.' },
    admissions: { eyebrow: 'Your next little step', title: 'Admissions', description: 'Let’s make a happy start together.' },
    gallery: { eyebrow: 'Little moments, big smiles', title: 'Our Gallery', description: 'A peek into a day of play and discovery.' },
    contact: { eyebrow: 'We would love to meet you', title: 'Contact Us', description: 'Come say hello to our Jankipuram team.' },
  },
  pageSections: {
    aboutStory: { label: 'Our little story', heading: 'A caring start,', highlight: 'full of possibility', subtitle: 'A warm place to belong, explore and grow.' },
    missionVision: { label: 'What guides us', heading: 'Growing with', highlight: 'purpose', subtitle: 'A shared promise to children and families.', missionLabel: 'Our mission', visionLabel: 'Our vision' },
    values: { label: 'The little things that matter', heading: 'Our everyday', highlight: 'values', subtitle: 'The care, curiosity and kindness we bring to each day.' },
    team: { label: 'Friendly faces', heading: 'Meet our', highlight: 'team', subtitle: 'Our educator profiles are placeholders until the school shares its team details.' },
    programmes: { label: 'Learning through every little stage', heading: 'A programme for', highlight: 'every beginning', subtitle: 'Explore a day shaped around your child’s age, curiosity and growing confidence.' },
    admissions: { label: 'A simple, friendly start', heading: 'Four little steps to', highlight: 'get started', subtitle: 'Our team will help your family through each part of the process.' },
    documents: { label: 'Ready for your visit', heading: 'A few helpful', highlight: 'documents', subtitle: 'Please confirm the current application checklist with the school.' },
    fees: { label: 'A note for families', heading: 'Ask us about', highlight: 'fees and timings', subtitle: 'Fees, current schedules and availability are confirmed directly with the school.' },
    gallery: { label: 'Moments from our community', heading: 'Explore the', highlight: 'gallery', subtitle: 'These sample photographs are placeholders and can be replaced with school photos.' },
    contact: { label: 'Find us in Jankipuram', heading: 'Let’s plan a', highlight: 'school visit', subtitle: 'We look forward to welcoming you and your little learner.' },
    notFound: { label: 'Oops, little detour', title: 'We can’t find that page', description: 'Let’s head back to a happier place.' },
    backHome: 'Back to Home',
    enquireLabel: 'Enquire Now',
    learnLabel: 'What children explore',
    scheduleLabel: 'A sample day',
    visitNote: 'Timings and activities shown are sample placeholders. Please confirm current programme details with the school.',
    filterAll: 'All moments',
    contactVisitLabel: 'Book a School Visit',
  },
} as const;
