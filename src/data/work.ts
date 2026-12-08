export interface CaseStudy {
  title: string;
  context: string;
  story: string;
  stack: string;
  facts: { label: string; detail: string }[];
}

export interface MoreWork {
  title: string;
  context: string;
  text: string;
  link?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    title: 'Radha Real Home CRM',
    context: 'Real estate · CRM and staff management',
    story:
      'A sales team was tracking leads, site visits and attendance across sheets and phone calls. I built one system that carries a lead from first call to booking and payment, and now 20 people run their working day in it.',
    stack: 'React · TypeScript · Node.js · Prisma · MySQL',
    facts: [
      { label: 'Leads and follow-ups', detail: '11 lakh+ records' },
      { label: 'Site visits and bookings', detail: 'with approvals' },
      { label: 'Instalments and payments', detail: 'tracked per customer' },
      { label: 'Attendance and targets', detail: 'QR and kiosk check-in' },
      { label: 'Roles and permissions', detail: 'set by the owner' },
      { label: 'Customer portal', detail: 'buyers see their own property' },
    ],
  },
];

export const moreWork: MoreWork[] = [
  {
    title: 'GrovvIthUs',
    context: 'Agency website and admin panel',
    text: 'An animated public website with a portfolio, plus an admin panel for leads, quotations, invoices and clients.',
  },
  {
    title: 'Unifit.hyd',
    context: 'Fitness studio',
    text: 'A public website, a member app for bookings and a dashboard for coaches and staff.',
  },
  {
    title: 'Associate partner portal',
    context: 'Construction company',
    text: 'A portal where sales partners log in, with separate access for the director, managers and associates.',
  },
  {
    title: 'Vyasthra Collections',
    context: 'Clothing brand · Online store',
    text: 'An online store with product pages, cart, checkout and an admin dashboard for inventory.',
    link: 'https://vyasthracollections.com',
  },
  {
    title: 'Employee management system',
    context: 'Clothing brand · Internal tool',
    text: 'Replaced spreadsheet commission tracking with a system for employee records and performance.',
  },
];
