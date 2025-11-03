import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/src/lib/db';
import { stripe } from '@/src/lib/stripe';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * POST /api/submit-form
 * Handles form submission after payment
 * - Verifies Stripe session
 * - Saves submission to database
 * - Sends email notification to admin
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      sessionId,
      name,
      email,
      age,
      styleGoals,
      budgetRange,
      lifestyle,
      bodyType,
      concerns,
      frontImageUrl,
      sideImageUrl,
      lifestyleImageUrl,
    } = body;

    // Validate required fields
    if (
      !sessionId ||
      !name ||
      !email ||
      !age ||
      !styleGoals ||
      !budgetRange ||
      !lifestyle ||
      !frontImageUrl ||
      !sideImageUrl ||
      !lifestyleImageUrl
    ) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Verify Stripe session is valid and paid
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== 'paid') {
      return NextResponse.json(
        { error: 'Payment not verified' },
        { status: 402 }
      );
    }

    // Check if submission already exists for this session
    const existingSubmission = await prisma.submission.findUnique({
      where: { stripeSessionId: sessionId },
    });

    if (existingSubmission) {
      return NextResponse.json(
        { error: 'Submission already exists for this session' },
        { status: 409 }
      );
    }

    // Save submission to database
    const submission = await prisma.submission.create({
      data: {
        stripeSessionId: sessionId,
        stripePaymentId: session.payment_intent as string,
        customerEmail: email,
        customerName: name,
        age: parseInt(age),
        styleGoals,
        budgetRange,
        lifestyle,
        bodyType: bodyType || 'Not specified',
        concerns: concerns || 'None specified',
        frontImageUrl,
        sideImageUrl,
        lifestyleImageUrl,
        status: 'PENDING',
      },
    });

    // Send email notification to admin (you)
    try {
      await resend.emails.send({
        from: 'The Aesthetic Blueprint <onboarding@resend.dev>', // Replace with your verified domain
        to: 'ryanrezaei1@gmail.com',
        subject: `New Blueprint Submission - ${name}`,
        html: `
          <!DOCTYPE html>
          <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
                .section { background: #f8fafc; padding: 15px; border-radius: 8px; margin-bottom: 15px; }
                .label { font-weight: bold; color: #1e293b; margin-bottom: 5px; }
                .value { color: #475569; margin-bottom: 15px; }
                .images { display: flex; gap: 10px; flex-wrap: wrap; }
                .image-link { display: inline-block; background: #3b82f6; color: white; padding: 10px 15px; text-decoration: none; border-radius: 6px; margin: 5px; }
                .footer { text-align: center; color: #64748b; font-size: 12px; margin-top: 30px; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h1 style="margin: 0;">🎯 New Blueprint Submission</h1>
                  <p style="margin: 10px 0 0 0; opacity: 0.9;">Customer ready for analysis</p>
                </div>

                <div class="section">
                  <h2 style="margin-top: 0;">Customer Information</h2>
                  <div class="label">Name:</div>
                  <div class="value">${name}</div>

                  <div class="label">Email:</div>
                  <div class="value">${email}</div>

                  <div class="label">Age:</div>
                  <div class="value">${age}</div>

                  <div class="label">Budget Range:</div>
                  <div class="value">${budgetRange}</div>

                  <div class="label">Body Type:</div>
                  <div class="value">${bodyType || 'Not specified'}</div>
                </div>

                <div class="section">
                  <h2 style="margin-top: 0;">Style Goals</h2>
                  <div class="value">${styleGoals.replace(/\n/g, '<br>')}</div>
                </div>

                <div class="section">
                  <h2 style="margin-top: 0;">Lifestyle</h2>
                  <div class="value">${lifestyle.replace(/\n/g, '<br>')}</div>
                </div>

                ${concerns ? `
                <div class="section">
                  <h2 style="margin-top: 0;">Specific Concerns</h2>
                  <div class="value">${concerns.replace(/\n/g, '<br>')}</div>
                </div>
                ` : ''}

                <div class="section">
                  <h2 style="margin-top: 0;">Submitted Photos</h2>
                  <div class="images">
                    <a href="${frontImageUrl}" class="image-link" target="_blank">📸 Front View</a>
                    <a href="${sideImageUrl}" class="image-link" target="_blank">📸 Side Profile</a>
                    <a href="${lifestyleImageUrl}" class="image-link" target="_blank">📸 Lifestyle Photo</a>
                  </div>
                </div>

                <div class="section">
                  <h2 style="margin-top: 0;">Payment Details</h2>
                  <div class="label">Stripe Session ID:</div>
                  <div class="value">${sessionId}</div>

                  <div class="label">Payment ID:</div>
                  <div class="value">${session.payment_intent}</div>

                  <div class="label">Submission ID:</div>
                  <div class="value">${submission.id}</div>

                  <div class="label">Submission Time:</div>
                  <div class="value">${new Date().toLocaleString()}</div>
                </div>

                <div class="footer">
                  <p>© 2024 The Aesthetic Blueprint</p>
                  <p>Deliver blueprint within 48 hours</p>
                </div>
              </div>
            </body>
          </html>
        `,
      });
    } catch (emailError) {
      console.error('Email notification failed:', emailError);
      // Don't fail the request if email fails
    }

    return NextResponse.json({
      success: true,
      submissionId: submission.id,
    });
  } catch (error) {
    console.error('Form submission error:', error);
    return NextResponse.json(
      { error: 'Failed to process submission' },
      { status: 500 }
    );
  }
}
