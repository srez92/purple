import Stripe from 'stripe';

/**
 * Stripe client configuration
 * Used for creating checkout sessions and handling webhooks
 */

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not defined in environment variables');
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-11-20.acacia',
  typescript: true,
});

// Stripe product configuration
export const PRODUCT_CONFIG = {
  name: 'The Aesthetic Blueprint',
  description: 'Comprehensive glow-up consultation with personalized analysis and recommendations',
  price: 9900, // $99.00 in cents
  currency: 'usd',
};
