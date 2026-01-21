export interface Project {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  stack: string[];
  images: string[];
  status: 'MVP' | 'Production' | 'In Development';
  year: number;
  highlights: string[];
}

export const projects: Project[] = [
  {
    slug: 'micartera',
    name: 'MiCartera',
    shortDescription: 'Digital wallet and payment management platform for modern consumers',
    longDescription: 'MiCartera is a comprehensive digital wallet solution that enables users to manage their finances, make payments, and track transactions in real-time. Built with security and user experience as top priorities, it provides a seamless payment experience across multiple platforms.',
    stack: ['React Native', 'Node.js', 'MySql', 'Redis',],
    images: [
      '/portfolio/micartera/01.png',
      '/portfolio/micartera/02.png',
    ],
    status: 'Production',
    year: 2024,
    highlights: [
      'Secure payment processing with PCI DSS compliance',
      'Real-time transaction notifications',
      'Multi-currency support',
      'Biometric authentication',
      'Integration with major payment providers',
    ],
  },
  {
    slug: 'unibus',
    name: 'UniBus',
    shortDescription: 'Smart public transportation tracking and management system',
    longDescription: 'UniBus revolutionizes public transportation by providing real-time bus tracking, route optimization, and passenger information systems. The platform helps transit authorities improve efficiency while giving passengers accurate arrival predictions and service updates.',
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'WebSockets', 'Google Maps API'],
    images: [
      '/portfolio/unibus/01.png',
      '/portfolio/unibus/02.png',
    ],
    status: 'Production',
    year: 2023,
    highlights: [
      'Real-time GPS tracking of buses',
      'Predictive arrival times using ML',
      'Route optimization algorithms',
      'Mobile-first responsive design',
      'Admin dashboard for fleet management',
    ],
  },
  {
    slug: 'encuestas',
    name: 'Encuestas Pro',
    shortDescription: 'Advanced survey and feedback collection platform for enterprises',
    longDescription: 'Encuestas Pro is a powerful survey creation and analysis platform designed for businesses and researchers. It offers advanced question types, branching logic, real-time analytics, and comprehensive reporting tools to gather meaningful insights from your audience.',
    stack: ['Vue.js', 'Laravel', 'MySQL', 'Chart.js', 'Tailwind CSS'],
    images: [
      '/portfolio/encuestas/01.png',
      '/portfolio/encuestas/02.png',
    ],
    status: 'Production',
    year: 2024,
    highlights: [
      'Drag-and-drop survey builder',
      'Conditional logic and branching',
      'Real-time response analytics',
      'Export to multiple formats (PDF, Excel, CSV)',
      'White-label customization options',
    ],
  },
  {
    slug: 'backup-manager',
    name: 'Backup Manager',
    shortDescription: 'Enterprise-grade automated backup and disaster recovery solution',
    longDescription: 'Backup Manager provides enterprise organizations with reliable, automated backup solutions and disaster recovery capabilities. With support for multiple cloud providers and on-premise storage, it ensures your critical data is always protected and recoverable.',
    stack: ['Python', 'FastAPI', 'Docker', 'Kubernetes', 'S3', 'Azure Blob'],
    images: [
      '/portfolio/backup-manager/01.png',
      '/portfolio/backup-manager/02.png',
    ],
    status: 'MVP',
    year: 2025,
    highlights: [
      'Automated scheduled backups',
      'Multi-cloud storage support',
      'Encryption at rest and in transit',
      'One-click disaster recovery',
      'Detailed backup versioning and retention policies',
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}
