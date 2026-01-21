import type { Metadata } from 'next';
import { Section, SectionHeader } from '@/components/ui/Section';
import { ContactForm } from '@/components/contact/ContactForm';
import { Card } from '@/components/ui/Card';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with TechWorks One to discuss your project and discover how we can help bring your vision to life',
};

export default function ContactPage() {
  return (
    <Section className="bg-secondary-50">
      <SectionHeader
        title="Get in Touch"
        subtitle="Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible."
        centered
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Contact Info Cards */}
        <Card className="text-center">
          <div className="mb-4 flex justify-center">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <svg
                className="w-6 h-6 text-primary-600"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <h3 className="font-semibold text-lg text-secondary-900 mb-2">Email</h3>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="text-primary-600 hover:text-primary-700 transition-colors"
          >
            {SITE_CONFIG.email}
          </a>
        </Card>

        <Card className="text-center">
          <div className="mb-4 flex justify-center">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <svg
                className="w-6 h-6 text-primary-600"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
          </div>
          <h3 className="font-semibold text-lg text-secondary-900 mb-2">Phone</h3>
          <a
            href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
            className="text-primary-600 hover:text-primary-700 transition-colors"
          >
            {SITE_CONFIG.phone}
          </a>
        </Card>

        <Card className="text-center">
          <div className="mb-4 flex justify-center">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <svg
                className="w-6 h-6 text-primary-600"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
          <h3 className="font-semibold text-lg text-secondary-900 mb-2">Address</h3>
          <p className="text-secondary-600 text-sm">{SITE_CONFIG.address}</p>
        </Card>
      </div>

      {/* Contact Form */}
      <ContactForm />
    </Section>
  );
}
