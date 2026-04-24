import { Router } from 'express';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');

export const billingRouter = Router();

billingRouter.post('/create-checkout-session', async (req, res) => {
  const tier = req.body?.tier || 'premium_monthly';

  if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes('placeholder')) {
    return res.json({
      tier,
      url: null,
      message: 'Stripe keys missing. Endpoint scaffolded and ready for real keys.'
    });
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    success_url: 'http://localhost:3000/account?upgrade=success',
    cancel_url: 'http://localhost:3000/premium?upgrade=cancelled',
    line_items: [{ price: process.env.STRIPE_PREMIUM_PRICE_ID!, quantity: 1 }]
  });

  res.json({ url: session.url });
});
