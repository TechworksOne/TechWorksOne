export const SITE_CONFIG = {
  name: 'TechWorks One',
  description: 'Soluciones de software innovadoras para empresas modernas',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  email: 'contacto@techworksone.com',
  phone: '+1 (555) 123-4567',
  address: 'Calle Tech 123, Ciudad Innovación, CI 12345',
  social: {
    linkedin: 'https://linkedin.com/company/techworksone',
    twitter: 'https://twitter.com/techworksone',
    github: 'https://github.com/techworksone',
  },
};

export const SERVICES = [
  {
    title: 'Desarrollo de Software Personalizado',
    description: 'Soluciones a medida diseñadas para cumplir con tus requisitos únicos de negocio',
    icon: '💻',
  },
  {
    title: 'Desarrollo de Aplicaciones Móviles',
    description: 'Aplicaciones móviles nativas y multiplataforma para iOS y Android',
    icon: '📱',
  },
  {
    title: 'Soluciones en la Nube',
    description: 'Infraestructura cloud escalable y servicios de migración',
    icon: '☁️',
  },
  {
    title: 'Consultoría Técnica',
    description: 'Asesoramiento experto para optimizar tu estrategia tecnológica',
    icon: '🎯',
  },
];

export const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/portfolio', label: 'Portafolio' },
  { href: '/contact', label: 'Contacto' },
];
