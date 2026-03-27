export type NavItem = {
  label: string;
  href: string;
};

export type Feature = {
  title: string;
  description: string;
  bullets: string[];
};

export type SecurityPoint = {
  title: string;
  description: string;
};

export type LaunchStep = {
  title: string;
  description: string;
  status: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const site = {
  name: 'Northline',
  legalName: 'Northline Banking App',
  url: 'https://northline.example',
  email: 'hello@northline.example',
  socialImage: '/og-northline.svg',
  description:
    'Northline is a coming-soon banking app for everyday spending, savings pockets, instant transfers, and card controls in one calm mobile experience.',
  nav: [
    { label: 'Features', href: '#features' },
    { label: 'Security', href: '#security' },
    { label: 'Launch', href: '#launch' }
  ] as NavItem[],
  primaryCta: {
    label: 'Join waitlist',
    href: '#waitlist'
  },
  secondaryCta: {
    label: 'Email the team',
    href: 'mailto:hello@northline.example'
  },
  note:
    'Northline is currently a preview and waitlist site. Product screens and launch timing are illustrative until onboarding opens.'
} as const;

export const heroHighlights = [
  {
    label: 'Everyday money',
    value: 'One daily balance',
    note: 'Spending, salary, and scheduled bills in one clear home view.'
  },
  {
    label: 'Savings',
    value: 'Instant pockets',
    note: 'Move money into named goals without switching between screens.'
  },
  {
    label: 'Controls',
    value: 'One-tap card actions',
    note: 'Freeze, replace, or limit cards without waiting on support.'
  }
];

export const productFeatures: Feature[] = [
  {
    title: 'Daily banking without clutter',
    description:
      'Northline is designed to keep balances, recent activity, and upcoming obligations visible without turning the app into a dashboard maze.',
    bullets: ['Live balance view', 'Merchant-aware activity feed', 'Scheduled payments at a glance']
  },
  {
    title: 'Savings that stay close to spending',
    description:
      'Create lightweight pockets for rent, travel, or emergency cash and move money between them instantly from the same app surface.',
    bullets: ['Named savings pockets', 'Quick transfers', 'Goal progress without spreadsheets']
  },
  {
    title: 'Card control when it matters',
    description:
      'The first release is planned around the moments users actually need most: locking a card, checking limits, and seeing where money moved.',
    bullets: ['Freeze or unfreeze cards', 'Spending limit controls', 'Faster support context']
  }
];

export const securityPoints: SecurityPoint[] = [
  {
    title: 'Clear permissions and device checks',
    description:
      'The app is planned around trusted device recognition, straightforward login recovery, and visible session control.'
  },
  {
    title: 'Calm transaction review',
    description:
      'Payment activity, card events, and transfer history stay easy to scan so unusual behavior stands out quickly.'
  },
  {
    title: 'Launch-ready communication',
    description:
      'The waitlist site already explains the product honestly: what is in preview, what comes later, and how launch access will roll out.'
  }
];

export const launchSteps: LaunchStep[] = [
  {
    title: 'Waitlist open',
    description: 'Early interest collection, launch updates, and preview feedback are live now.',
    status: 'Current'
  },
  {
    title: 'Private beta rollout',
    description: 'A smaller release wave is planned to validate onboarding, cards, and transfer flows.',
    status: 'Next'
  },
  {
    title: 'Public app access',
    description: 'Broader availability will follow once onboarding, support, and launch coverage are ready.',
    status: 'Planned'
  }
];

export const faqs: FaqItem[] = [
  {
    question: 'Is Northline already live as a banking app?',
    answer:
      'Not yet. This site is a preview and waitlist experience for a banking app that is still preparing for launch.'
  },
  {
    question: 'Can users sign up for an account today?',
    answer:
      'No public onboarding is open yet. The current call to action is to join the waitlist and receive launch updates.'
  },
  {
    question: 'Why keep the site minimal instead of shipping every page now?',
    answer:
      'For a launch stub, clarity beats volume. The goal is to communicate what the product is, who it is for, and how access will open.'
  },
  {
    question: 'What happens after the waitlist phase?',
    answer:
      'The same Astro foundation can expand into a fuller marketing site with product detail, pricing, help, and support content when needed.'
  }
];

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}
