import { Dict } from './pt';

/**
 * Dicionário inglês. Tipado como `Dict`, então o compilador garante paridade
 * estrutural com o português.
 */
export const EN: Dict = {
  meta: {
    title: 'João Pedro Lourenço David — Java Backend Developer | Full-Stack',
    description:
      'Full-stack developer focused on Java backend: Spring Boot, Jakarta EE and Angular.',
  },

  a11y: {
    skipToContent: 'Skip to content',
    themeLabel: 'Toggle theme',
    mainNav: 'Main navigation',
    closeDialog: 'Close',
    home: 'João Pedro Lourenço David, home page',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    pauseMotion: 'Pause animations',
    resumeMotion: 'Resume animations',
    newTab: '(opens in a new tab)',
  },

  theme: {
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  },

  nav: {
    about: 'About',
    skills: 'Stack',
    projects: 'Projects',
    experience: 'Experience',
    contact: 'Contact',
    resume: 'Resume',
  },

  hero: {
    role: 'Java Backend Developer · Full-Stack · AI Engineer',
    availability: 'Open to opportunities',
    headline: 'From operations',
    headlineAccent: 'to code.',
    lead:
      'I started my career in logistics, moved into data analysis, and now build software end ' +
      'to end, from the back end to the interface.',
    location: 'São Paulo, Brazil',
    ctaExperience: 'See experience',
    ctaResume: 'Download resume',
    searching: 'Looking through my work...',
  },

  about: {
    label: 'About',
    heading: 'I learned operations',
    headingAccent: 'before code.',
    paragraphs: [
      'I did not move into tech from the outside. I started my career as a transport ' +
        'intern, learned the operation from the people running it, and drifted ' +
        'toward code as I realised how much of it could be automated.',
      'As a data analyst I spent two years building logistics cost indicators and ' +
        'automations in Python and SQL. One of them became a messaging system that ' +
        'reaches over a thousand customers a day. That is where programming stopped ' +
        'being a tool and became the job.',
      'Today I work as a full-stack developer: APIs and management systems in Java and ' +
        'Python, interfaces in Angular and React, and integrations between systems, ERPs and ' +
        'external services. I also build my own projects, like the Ita Calçados e-commerce, ' +
        'which I took from architecture to production. My background in operations is still ' +
        'a strength: before thinking about how to write the code, I try to understand the ' +
        'problem it needs to solve.',
    ],
    photoAlt: 'Portrait of João Pedro Lourenço David',
  },

  numbers: {
    label: 'In numbers',
    heading: 'What I can',
    headingAccent: 'measure.',
  },

  howIWork: {
    label: 'How I work',
    heading: 'First I understand the problem.',
    headingAccent: 'Then I write the code.',
  },

  skills: {
    label: 'Stack',
    heading: 'The tools',
    headingAccent: 'of the job.',
    lead: 'What I work with day to day, grouped by where it applies.',
  },

  projects: {
    label: 'Projects',
    heading: 'What I built',
    headingAccent: 'end to end.',
    lead: 'An e-commerce and a weather API. Each case shows the hard part and how I solved it.',
    // TODO(joão): my draft — adjust to your voice.
    instructions: 'Pick a city and a date to look up the estimate.',
    testButton: 'Try it',
    visitSite: 'Visit site',
    readCase: 'Read the case',
    hardPart: 'Hard part',
    exampleCaption: 'Example from the API documentation',
    modal: {
      cityLabel: 'City',
      dateLabel: 'Date',
      searchButton: 'Search',
      loading: 'Searching…',
      highLabel: 'High',
      lowLabel: 'Low',
      historicalNote: 'Estimate based on historical data (2020–2024) — not a real-time forecast.',
      errorNotSupported: 'This city is not supported by the API yet.',
      errorBadDate: 'Invalid date. Try another date.',
      errorGeneric: 'Could not fetch the forecast right now. Please try again.',
    },
  },

  caseStudy: {
    back: 'Back to projects',
    role: 'Role',
    period: 'Period',
    tech: 'Technologies',
    problem: 'The problem',
    built: 'What I built',
    hardPart: 'The hard part',
    status: 'Current status',
    next: 'Next case',
    viewRepo: 'View code',
    screens: 'Project screens',
  },

  experience: {
    label: 'Experience',
    heading: 'From intern',
    headingAccent: 'to developer.',
    lead: 'I joined the transport team in 2022, became a data analyst and now build the software.',
    presentLabel: 'present',
    otherWork: 'Side work',
    howIBuilt: 'How I built it',
  },

  education: {
    heading: 'Education',
    expected: 'expected',
  },

  languages: {
    heading: 'Languages',
  },

  contact: {
    label: 'Contact',
    heading: 'Shall we',
    headingAccent: 'talk?',
    lead: 'Open to conversations about opportunities and projects.',
    timezone: 'UTC−3',
    emailLabel: 'Email',
    copyEmail: 'Copy email',
    emailCopied: 'Email copied',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    resumeLabel: 'Resume (PDF)',
  },

  footer: {
    builtWith: 'Built with Angular',
  },

  notFound: {
    title: 'Page not found',
    lead: 'The address you opened does not exist.',
    back: 'Back to home',
  },
};
