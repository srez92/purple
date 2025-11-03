# The Aesthetic Blueprint

A premium Next.js 14 application for **The Aesthetic Blueprint** - a $99 glow-up consultation service with Stripe payments, image uploads, and automated email notifications.

![The Aesthetic Blueprint](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Stripe](https://img.shields.io/badge/Stripe-Payment-blueviolet?style=for-the-badge&logo=stripe)

## 🎯 Overview

A complete consultation booking platform featuring:

- **Landing Page**: Dark, technical aesthetic inspired by Qoves.com
- **Payment Flow**: Secure $99 checkout via Stripe
- **Submission Form**: 3 image uploads + comprehensive questionnaire
- **Email Notifications**: Automatic alerts to admin
- **Database**: PostgreSQL with Prisma ORM

## 🚀 Quick Start

1. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

2. **Set up environment variables**:
   \`\`\`bash
   cp .env.example .env.local
   # Edit .env.local with your API keys
   \`\`\`

3. **Set up database**:
   \`\`\`bash
   npx prisma migrate dev
   npx prisma generate
   \`\`\`

4. **Run development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

## 📚 Documentation

See [SETUP.md](./SETUP.md) for complete setup instructions, including:
- Service configuration (Stripe, UploadThing, Resend)
- Database setup
- Testing procedures
- Deployment guide

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Payments**: Stripe
- **Database**: PostgreSQL (Vercel Postgres)
- **ORM**: Prisma
- **Image Storage**: UploadThing
- **Email**: Resend
- **Deployment**: Vercel

## 📁 Project Structure

\`\`\`
app/
├── api/              # API routes (Stripe, webhooks, form submission)
├── form/             # Form page (after payment)
├── success/          # Success confirmation
└── page.tsx          # Landing page

src/
├── components/       # React components
└── lib/              # Utilities (DB, Stripe, UploadThing)

prisma/
└── schema.prisma     # Database schema
\`\`\`

## 🎨 Design

- **Inspiration**: Qoves.com, Linear, Stripe
- **Color Scheme**: Deep navy (#0a0e27), electric blue (#3b82f6), cyan (#06b6d4)
- **Typography**: Space Grotesk (headings), Inter (body), JetBrains Mono (code)
- **Effects**: Animated grid backgrounds, glow effects, smooth transitions

## 🧪 Testing

**Stripe Test Card**:
- Card: 4242 4242 4242 4242
- Expiry: Any future date
- CVC: Any 3 digits

See [SETUP.md](./SETUP.md) for complete testing guide.

## 📧 Email Notifications

Submissions trigger automated emails to **ryanrezaei1@gmail.com** with:
- Customer details
- Questionnaire responses
- Image links
- Payment information

## 🚢 Deployment

Deploy to Vercel:

\`\`\`bash
npm i -g vercel
vercel
\`\`\`

Remember to:
1. Add environment variables in Vercel dashboard
2. Update Stripe webhook URL
3. Verify Resend domain (for production)

## 📝 License

© 2024 The Aesthetic Blueprint. All rights reserved.

## 🤝 Support

For setup questions, see [SETUP.md](./SETUP.md) or contact the developer.
