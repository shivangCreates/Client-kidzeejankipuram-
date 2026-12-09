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
  teacherPhoto: string;
  teacherPhotoAlt: string;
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
    siteUrl: 'https://www.kidzeejankipuram.com',
    openGraphImage: '/assets/images/brand/og-image.jpg',
    socialLinks: [] as string[],
  },
  school: {
    name: 'Kidzee Jankipuram',
    location: 'Sector G, Jankipuram, Lucknow, Uttar Pradesh',
    fullAddress: 'Jankipuram, Sector G, Lucknow',
    streetAddress: 'Sector G, Jankipuram',
    addressLocality: 'Lucknow',
    addressRegion: 'Uttar Pradesh',
    geo: { latitude: 26.913311, longitude: 80.9528122 },
    phone: '8604632318',
    email: 'kidzee3972@kidzee.com',
    hours: 'Open from 9:00 AM',
    mapUrl: 'https://www.google.com/maps/place/26%C2%B054%2747.9%22N+80%C2%B057%2710.1%22E/@26.913311,80.9502373,17z/data=!3m1!4b1!4m4!3m3!8m2!3d26.913311!4d80.9528122?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D',
    mapEmbedUrl: 'https://maps.google.com/maps?q=26.913311%2C80.9528122&output=embed',
  },
  hero: {
    badge: 'Admissions Open 2027-28',
    firstLine: 'Where kids',
    highlights: ['play', 'learn', 'grow'],
    connector: 'and',
    description: 'A safe, joyful preschool and daycare in Sector G, Jankipuram, Lucknow, where every child is curious, confident and cared for.',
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
      subtitle: 'Annual Day 2023–24 highlights, with campus and activity photos to come.',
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
    loadingLabel: 'Sending...',
    successHeading: 'Thank you!',
    successMessage: 'Thank you! We will contact you soon.',
    whatsappLabel: 'Chat on WhatsApp',
    anotherInquiryLabel: 'Send another inquiry',
    errorHeading: 'We couldn’t send that just now.',
    errorMessage: 'Something went wrong. Please try again or WhatsApp us.',
    whatsappErrorLabel: 'WhatsApp us',
    retryLabel: 'Try again',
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
      message: 'Message (optional)',
      messageHint: 'Share anything else you’d like us to know.',
    },
    validation: {
      required: 'Please fill out this field.',
      minLength: 'Please enter at least 2 characters.',
      phone: 'Please enter a valid 10-digit mobile number.',
      messageMaxLength: 'Please keep your message under 300 characters.',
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
      teacherPhoto: '/images/team/playgroup-teacher.webp',
      teacherPhotoAlt: 'Playgroup teacher',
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
      teacherPhoto: '/images/team/nursery-teacher.webp',
      teacherPhotoAlt: 'Nursery teacher',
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
      teacherPhoto: '/images/team/kindergarten-teacher.webp',
      teacherPhotoAlt: 'Kindergarten teacher',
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
      teacherPhoto: '/images/team/daycare-caregiver.webp',
      teacherPhotoAlt: 'Daycare caregiver',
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
      src: '/images/activities/preschool-photo-01.webp',
      alt: 'Teacher sharing an animal picture card during a preschool lesson',
      category: 'Activities',
      width: 1350,
      height: 1800,
    },
    {
      src: '/images/events/annual-day-2023-24-stage-performance-1.jpg',
      alt: 'Children performing a costumed group dance at Kidzee Jankipuram’s Annual Day 2023–24',
      category: 'Events',
      width: 1600,
      height: 900,
    },
    {
      src: 'https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=960&h=640&q=80',
      alt: 'Bright classroom arranged for a day of learning',
      category: 'Campus',
      width: 960,
      height: 640,
    },
    {
      src: '/images/activities/preschool-photo-02.webp',
      alt: 'Teacher leading an animal-learning activity with children',
      category: 'Activities',
      width: 1350,
      height: 1800,
    },
    {
      src: '/images/events/annual-day-2023-24-stage-performance-2.jpg',
      alt: 'Young children in white and yellow costumes gathered on stage during Annual Day 2023–24',
      category: 'Celebrations',
      width: 1600,
      height: 900,
    },
    {
      src: '/images/events/annual-day-2023-24-performers.jpg',
      alt: 'Annual Day 2023–24 performers lined up together on the Kidzee stage',
      category: 'Events',
      width: 1600,
      height: 900,
    },
    {
      src: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=960&h=640&q=80&sat=15',
      alt: 'A sunny outdoor corner ready for curious explorers',
      category: 'Campus',
      width: 960,
      height: 640,
    },
    {
      src: '/images/events/annual-day-2023-24-dance-performance-1.jpg',
      alt: 'Children performing a coordinated dance in yellow costumes at Annual Day 2023–24',
      category: 'Celebrations',
      width: 1600,
      height: 900,
    },
    {
      src: '/images/activities/preschool-photo-03.webp',
      alt: 'Five Kidzee Jankipuram staff members standing together',
      category: 'Activities',
      width: 1350,
      height: 1800,
    },
    {
      src: '/images/events/annual-day-2023-24-dance-performance-2.jpg',
      alt: 'Young dancers performing together at Kidzee Jankipuram’s Annual Day 2023–24',
      category: 'Events',
      width: 1600,
      height: 900,
    },
    {
      src: '/images/events/annual-day-2023-24-celebration.jpg',
      alt: 'Children and teachers in colorful costumes celebrating Annual Day 2023–24',
      category: 'Celebrations',
      width: 1600,
      height: 900,
    },
    {
      src: '/images/activities/preschool-photo-04.webp',
      alt: 'Two children taking part in a classroom activity',
      category: 'Activities',
      width: 1350,
      height: 1800,
    },
    {
      src: '/images/activities/preschool-photo-05.webp',
      alt: 'Teacher sharing a bird picture with children during a classroom lesson',
      category: 'Activities',
      width: 1350,
      height: 1800,
    },
    {
      src: '/images/activities/preschool-photo-06.webp',
      alt: 'Teacher guiding children through a group classroom activity',
      category: 'Activities',
      width: 1800,
      height: 1350,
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
    { title: 'Visit us', detail: 'Jankipuram, Sector G, Lucknow', icon: '📍' },
    { title: 'Call the school', detail: '8604632318', icon: '☎️' },
    { title: 'Write to us', detail: 'kidzee3972@kidzee.com', icon: '✉️' },
    { title: 'School timings', detail: 'Open from 9:00 AM', icon: '🕘' },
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
    teamPhoto: {
      src: '/images/team/teaching-team.webp',
      width: 1600,
      height: 1200,
      alt: 'Five members of the Kidzee Jankipuram teaching team',
    },
    team: [
      { name: 'Our Playgroup Teacher', role: 'Early years educator', photo: '/images/team/playgroup-teacher.webp', photoAlt: 'Playgroup teacher portrait' },
      { name: 'Our Nursery Teacher', role: 'Early years educator', photo: '/images/team/nursery-teacher.webp', photoAlt: 'Nursery teacher portrait' },
      { name: 'Our Kindergarten Teacher', role: 'Early years educator', photo: '/images/team/kindergarten-teacher.webp', photoAlt: 'Kindergarten teacher portrait' },
      { name: 'Our Daycare Caregiver', role: 'Childcare educator', photo: '/images/team/daycare-caregiver.webp', photoAlt: 'Daycare caregiver portrait' },
      { name: 'Our Teaching Team Member', role: 'Early years educator', photo: '/images/team/teaching-team-member.webp', photoAlt: 'Teaching team member portrait' },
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
    team: { label: 'Friendly faces', heading: 'Meet our', highlight: 'team', subtitle: 'Meet the educators caring for every little learner.' },
    programmes: { label: 'Learning through every little stage', heading: 'A programme for', highlight: 'every beginning', subtitle: 'Explore a day shaped around your child’s age, curiosity and growing confidence.' },
    admissions: { label: 'A simple, friendly start', heading: 'Four little steps to', highlight: 'get started', subtitle: 'Our team will help your family through each part of the process.' },
    documents: { label: 'Ready for your visit', heading: 'A few helpful', highlight: 'documents', subtitle: 'Please confirm the current application checklist with the school.' },
    fees: { label: 'A note for families', heading: 'Ask us about', highlight: 'fees and timings', subtitle: 'Fees, current schedules and availability are confirmed directly with the school.' },
    gallery: { label: 'Moments from our community', heading: 'Explore the', highlight: 'gallery', subtitle: 'See classroom activities and Annual Day highlights from our Jankipuram community.' },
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
