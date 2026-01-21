# TechWorks One - Portfolio Website

This is a modern corporate website for TechWorks One built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- ✨ Modern, responsive design
- 🎨 Tailwind CSS for styling
- 🎭 Framer Motion animations
- 📱 Mobile-first approach
- 🔍 SEO optimized with metadata, sitemap, and robots.txt
- 📧 Contact form with validation
- 🖼️ Portfolio with image gallery and lightbox
- 🎯 TypeScript for type safety

## Project Structure

```
techworksone-web/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (site)/            # Site routes group
│   │   │   ├── layout.tsx     # Main layout with Navbar/Footer
│   │   │   ├── page.tsx       # Home page
│   │   │   ├── contact/       # Contact page
│   │   │   └── portfolio/     # Portfolio pages
│   │   ├── api/               # API routes
│   │   ├── sitemap.ts         # Sitemap generation
│   │   └── robots.ts          # Robots.txt
│   ├── components/
│   │   ├── layout/            # Navbar, Footer
│   │   ├── ui/                # Reusable UI components
│   │   ├── portfolio/         # Portfolio components
│   │   └── contact/           # Contact form
│   ├── content/
│   │   └── projects.ts        # Project data
│   ├── lib/
│   │   ├── constants.ts       # Site configuration
│   │   └── utils.ts           # Utility functions
│   └── styles/
│       └── globals.css        # Global styles
├── public/
│   ├── brand/                 # Logo and brand assets
│   └── portfolio/             # Project images
└── Configuration files
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Configure environment variables:

Edit `.env.local` with your configuration:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=TechWorks One
```

3. Add project images:

Place your project images in the following directories:
- `public/portfolio/micartera/01.png`, `02.png`
- `public/portfolio/unibus/01.png`, `02.png`
- `public/portfolio/encuestas/01.png`, `02.png`
- `public/portfolio/backup-manager/01.png`, `02.png`

4. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see your website.

## Routes

- `/` - Home page with hero, services, featured portfolio, and CTA
- `/portfolio` - Portfolio listing with all 4 projects
- `/portfolio/[slug]` - Individual project detail pages
- `/contact` - Contact page with form

## Customization

### Adding Projects

Edit `src/content/projects.ts` to add or modify projects:

```typescript
{
  slug: 'project-slug',
  name: 'Project Name',
  shortDescription: 'Brief description',
  longDescription: 'Detailed description',
  stack: ['Tech1', 'Tech2'],
  images: ['/portfolio/project-slug/01.png'],
  status: 'Production',
  year: 2024,
  highlights: ['Feature 1', 'Feature 2'],
}
```

### Updating Site Info

Edit `src/lib/constants.ts` to update:
- Company information
- Contact details
- Social media links
- Services

### Styling

- Global styles: `src/styles/globals.css`
- Tailwind config: `tailwind.config.ts`
- Component styles: Inline with Tailwind utilities

## Contact Form API

The contact form uses the API route at `/api/contact`. Currently, it logs submissions to the console. To enable email sending:

1. Choose an email service (SendGrid, AWS SES, Resend, etc.)
2. Add credentials to `.env.local`
3. Implement the email logic in `src/app/api/contact/route.ts`

Example with SendGrid:

```typescript
import sgMail from '@sendgrid/mail';
sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

await sgMail.send({
  to: process.env.CONTACT_EMAIL,
  from: process.env.SENDGRID_FROM_EMAIL,
  subject: `New Contact: ${body.name}`,
  html: `<p>Name: ${body.name}</p>...`,
});
```

## Building for Production

```bash
npm run build
npm run start
```

## Deployment

This project can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Any Node.js hosting

### Vercel Deployment

1. Push your code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

## License

© 2026 TechWorks One. All rights reserved.
