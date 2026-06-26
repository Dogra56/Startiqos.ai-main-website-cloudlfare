export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
}

export const navigationData: NavItem[] = [
  {
    label: 'Home',
    href: '#hero',
  },
  {
    label: 'About Us',
    children: [
      { label: 'Our Mission', href: '#about' },
      { label: 'Our Vision', href: '#about' },
      { label: 'Our Team', href: '#about' },
    ],
  },
  {
    label: 'Industries',
    href: '#industries',
  },
  {
    label: 'Services',
    children: [
      { label: 'Startup Idea Validation', href: '#platform' },
      { label: 'Pitch Deck Creation', href: '#platform' },
      { label: 'Talent Network & Hiring', href: '#platform' },
      { label: 'Marketing & CMO Support', href: '#platform' },
      { label: 'Execution & Workflow Management', href: '#platform' },
      { label: 'AI Agent Assistance', href: '#platform' },
      { label: 'Startup Dashboard & Tracking', href: '#platform' },
      { label: 'Expert & Advisor Booking', href: '#platform' },
      { label: 'Student Hiring & Internship Matching', href: '#platform' },
      { label: 'Startup Operations Support', href: '#platform' },
    ],
  },
  {
    label: 'Platform',
    children: [
      { label: 'Idea Validation & Pitch Deck OS', href: '#platform' },
      { label: 'Execution & Methodology OS', href: '#platform' },
      { label: 'CMO OS', href: '#platform' },
      { label: 'Elite Talent Network OS', href: '#platform' },
    ],
  },
  {
    label: 'Resources',
    children: [
      { label: 'Blog', href: '#insights' },
      { label: 'Press', href: '#insights' },
      { label: 'Case Studies', href: '#insights' },
    ],
  },
  {
    label: 'Careers',
    href: '#cta',
  },
  {
    label: 'Contact Us',
    href: '#cta',
  },
];
