# The Aesthetic Blueprint - Setup Guide

A premium Next.js 14 application for The Aesthetic Blueprint - a $99 glow-up consultation service.

## 🎯 Features

- **Landing Page**: Qoves.com-inspired dark aesthetic with animated grid backgrounds
- **Stripe Integration**: Secure $99 payment processing
- **Form Submission**: Comprehensive questionnaire + 3 image uploads
- **Email Notifications**: Automatic admin notifications via Resend
- **Database**: PostgreSQL with Prisma ORM
- **Image Storage**: UploadThing for secure image hosting

## 📋 Prerequisites

- Node.js 18+ and npm
- Stripe account (free in test mode)
- Vercel account (for database and deployment)
- UploadThing account (free tier available)
- Resend account (free tier: 3k emails/month)

## 🚀 Quick Start

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Set Up Environment Variables

Copy \`.env.example\` to \`.env.local\`:

\`\`\`bash
cp .env.example .env.local
\`\`\`

### 3. Configure Services

#### **Database (Vercel Postgres)**

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Create a new Postgres database (Storage → Create Database → Postgres)
3. Copy the \`DATABASE_URL\` to your \`.env.local\`
4. Run migrations:

\`\`\`bash
npx prisma migrate dev --name init
npx prisma generate
\`\`\`

#### **Stripe Setup**

1. Create account at [Stripe Dashboard](https://dashboard.stripe.com)
2. Get test API keys from: Developers → API Keys
3. Add to \`.env.local\`:
   - \`STRIPE_PUBLIC_KEY\` (starts with \`pk_test_\`)
   - \`STRIPE_SECRET_KEY\` (starts with \`sk_test_\`)

**Webhook Configuration** (for production):
1. Go to: Developers → Webhooks
2. Add endpoint: \`https://yourdomain.com/api/webhooks/stripe\`
3. Select events: \`checkout.session.completed\`
4. Copy webhook secret to \`STRIPE_WEBHOOK_SECRET\`

For local testing, use [Stripe CLI](https://stripe.com/docs/stripe-cli):
\`\`\`bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
\`\`\`

#### **UploadThing Setup**

1. Create account at [UploadThing](https://uploadthing.com)
2. Create new app
3. Get API keys from Settings
4. Add to \`.env.local\`:
   - \`UPLOADTHING_SECRET\`
   - \`UPLOADTHING_APP_ID\`

#### **Resend Setup**

1. Create account at [Resend](https://resend.com)
2. Generate API key from Settings → API Keys
3. Add to \`.env.local\`: \`RESEND_API_KEY\`

**Note**: In test mode, Resend uses \`onboarding@resend.dev\` as sender. For production, verify your domain.

### 4. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit [http://localhost:3000](http://localhost:3000)

## 🧪 Testing the Complete Flow

### Test Mode (No Real Charges)

1. **Landing Page**: Click "Get Your Blueprint → $99"
2. **Stripe Checkout**: Use test card:
   - Card: \`4242 4242 4242 4242\`
   - Expiry: Any future date
   - CVC: Any 3 digits
   - ZIP: Any 5 digits
3. **Form Page**: Upload images and fill questionnaire
4. **Success**: View confirmation page
5. **Email**: Check ryanrezaei1@gmail.com for notification

### Stripe Test Cards

| Card Number | Description |
|-------------|-------------|
| 4242 4242 4242 4242 | Successful payment |
| 4000 0000 0000 0002 | Card declined |
| 4000 0000 0000 9995 | Insufficient funds |

Full list: [Stripe Test Cards](https://stripe.com/docs/testing)

## 📁 Project Structure

\`\`\`
attractiveness-app/
├── app/                          # Next.js 14 App Router
│   ├── api/                      # API routes
│   │   ├── create-checkout-session/  # Stripe checkout
│   │   ├── submit-form/          # Form submission + email
│   │   ├── verify-session/       # Payment verification
│   │   ├── uploadthing/          # Image upload handler
│   │   └── webhooks/stripe/      # Stripe webhook
│   ├── form/                     # Form page (after payment)
│   ├── success/                  # Success confirmation
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── src/
│   ├── components/               # React components
│   │   ├── ui/                   # UI components (Button, Card, etc.)
│   │   └── Navbar.tsx
│   └── lib/                      # Utilities
│       ├── db.ts                 # Prisma client
│       ├── stripe.ts             # Stripe config
│       └── uploadthing.ts        # UploadThing config
├── prisma/
│   └── schema.prisma             # Database schema
└── .env.local                    # Environment variables (not committed)
\`\`\`

## 🎨 Design System

### Color Palette
- **Primary Background**: \`#0a0e27\` (deep navy)
- **Secondary Background**: \`#0f1220\`, \`#1a1d29\`
- **Accent**: \`#3b82f6\` (blue), \`#06b6d4\` (cyan)
- **Text**: \`#e2e8f0\` (off-white)

### Typography
- **Headings**: Space Grotesk
- **Body**: Inter
- **Monospace**: JetBrains Mono

### Components
- Animated grid backgrounds
- Glow effects on CTAs
- Smooth scroll animations (Framer Motion)
- Dark theme with subtle borders

## 🚢 Deployment

### Deploy to Vercel

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
\`\`\`

### Environment Variables on Vercel

1. Go to Project Settings → Environment Variables
2. Add all variables from \`.env.local\`
3. Make sure \`NEXT_PUBLIC_APP_URL\` is your production URL

### Post-Deployment

1. **Update Stripe Webhook**: Add production endpoint URL
2. **Verify Resend Domain**: For production email sending
3. **Test Payment Flow**: Use test mode first, then switch to live keys

## 📧 Email Template

Email notifications are sent to **ryanrezaei1@gmail.com** with:
- Customer information
- Questionnaire responses
- Links to uploaded images
- Stripe payment details
- Submission timestamp

## 🔒 Security

- Payment processing handled by Stripe (PCI compliant)
- Session verification before form access
- Image uploads validated (max 10MB, images only)
- Webhook signature verification
- Environment variables for sensitive data

## 📊 Database Schema

\`\`\`prisma
model Submission {
  id                String   @id @default(cuid())
  stripeSessionId   String   @unique
  customerEmail     String
  customerName      String
  age               Int
  styleGoals        String
  budgetRange       String
  lifestyle         String
  bodyType          String?
  concerns          String?
  frontImageUrl     String
  sideImageUrl      String
  lifestyleImageUrl String
  status            SubmissionStatus @default(PENDING)
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt
}

enum SubmissionStatus {
  PENDING
  IN_PROGRESS
  COMPLETED
}
\`\`\`

## 🐛 Troubleshooting

### Prisma Issues
\`\`\`bash
# Reset database
npx prisma migrate reset

# Regenerate client
npx prisma generate
\`\`\`

### UploadThing Not Working
- Check API keys are correct
- Verify app ID matches
- Check file size limits (10MB max)

### Stripe Webhook Errors
- Verify webhook secret is correct
- Check endpoint URL is accessible
- Test with Stripe CLI locally

### Email Not Sending
- Verify Resend API key
- Check email is from \`onboarding@resend.dev\` in test mode
- Verify domain for production

## 📝 Development Commands

\`\`\`bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Prisma Studio (database GUI)
npx prisma studio

# Type checking
npm run lint
\`\`\`

## 🎯 Next Steps

1. **Customize Email Template**: Edit \`app/api/submit-form/route.ts\`
2. **Add Privacy/Terms Pages**: Create in \`app/privacy\` and \`app/terms\`
3. **Set Up Analytics**: Add Google Analytics or Vercel Analytics
4. **Custom Domain**: Configure in Vercel settings
5. **Production Keys**: Switch to live Stripe keys when ready

## 💡 Tips

- Use Stripe test mode during development (free)
- Test webhook locally with Stripe CLI
- Monitor submissions in Prisma Studio
- Check Vercel logs for errors
- Keep environment variables secure

## 📞 Support

For questions about this codebase, contact the developer or check:
- [Next.js Docs](https://nextjs.org/docs)
- [Stripe Docs](https://stripe.com/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [UploadThing Docs](https://docs.uploadthing.com)
- [Resend Docs](https://resend.com/docs)

---

**The Aesthetic Blueprint** © 2024 | Built with Next.js 14
