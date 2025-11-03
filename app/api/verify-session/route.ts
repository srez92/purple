import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/src/lib/stripe';

/**
 * GET /api/verify-session?session_id=xxx
 * Verifies that a Stripe checkout session is valid and paid
 * Used by the form page to ensure user has paid before showing the form
 */
export async function GET(req: NextRequest) {
  try {
    const sessionId = req.nextUrl.searchParams.get('session_id');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Missing session_id parameter' },
        { status: 400 }
      );
    }

    // Retrieve the checkout session from Stripe
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    // Verify payment was successful
    if (session.payment_status !== 'paid') {
      return NextResponse.json(
        { error: 'Payment not completed', valid: false },
        { status: 402 }
      );
    }

    // Return session details for the form
    return NextResponse.json({
      valid: true,
      customerEmail: session.customer_details?.email || '',
      sessionId: session.id,
    });
  } catch (error) {
    console.error('Session verification error:', error);
    return NextResponse.json(
      { error: 'Invalid session', valid: false },
      { status: 400 }
    );
  }
}
