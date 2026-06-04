import type { VercelRequest, VercelResponse } from '@vercel/node';
import Stripe from 'stripe';

const PLAN_PRICE_MAP: Record<string, string | undefined> = {
  'Hypertrophy Blueprint': process.env.STRIPE_PRICE_ID_HYPERTROPHY,
  '12-Week Transformation': process.env.STRIPE_PRICE_ID_TRANSFORMATION,
  'Executive Longevity': process.env.STRIPE_PRICE_ID_LONGEVITY,
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // ── Method guard ──────────────────────────────────────────────
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // ── Same-origin guard ─────────────────────────────────────────
  const origin = req.headers.origin || req.headers.referer || '';
  const allowedOrigins = [
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '',
    process.env.NEXT_PUBLIC_VERCEL_URL ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}` : '',
    'http://localhost:3000',
    'http://localhost:5173',
  ].filter(Boolean);

  const isAllowed = allowedOrigins.some((allowed) => origin.startsWith(allowed));
  if (!isAllowed && process.env.NODE_ENV === 'production') {
    return res.status(403).json({ error: 'Forbidden: invalid origin' });
  }

  // ── Parse & validate body ─────────────────────────────────────
  const { firstName, lastName, email, phone, fitnessGoals, plan } = req.body || {};

  if (!firstName || !lastName || !email || !phone || !plan) {
    return res.status(400).json({
      error: 'Missing required fields: firstName, lastName, email, phone, plan',
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  // ── Resolve Price ID ──────────────────────────────────────────
  const priceId = PLAN_PRICE_MAP[plan] || process.env.STRIPE_PRICE_ID_TRANSFORMATION || process.env.STRIPE_PRICE_ID;

  if (!priceId) {
    return res.status(500).json({ error: 'Server configuration error: missing Price ID' });
  }

  // ── Stripe session ────────────────────────────────────────────
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2024-12-18.acacia',
  });

  const requestOrigin =
    req.headers.origin ||
    (req.headers.referer ? new URL(req.headers.referer).origin : null) ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: email,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      metadata: {
        firstName,
        lastName,
        email,
        phone,
        fitnessGoals: fitnessGoals || '',
        planName: plan,
      },
      success_url: `${requestOrigin}/apply/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${requestOrigin}/apply/cancel`,
    });

    return res.status(200).json({ url: session.url });
  } catch (err: any) {
    console.error('Stripe checkout error:', err);
    return res.status(500).json({ error: err.message || 'Failed to create checkout session' });
  }
}
