'use client';

import { useState } from 'react';

export default function PremiumPage() {
  const [status, setStatus] = useState('');

  const startCheckout = async () => {
    setStatus('Preparing checkout...');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_NODE_API_URL || 'http://localhost:4000'}/billing/create-checkout-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier: 'premium_monthly' })
      });
      const data = await res.json();
      setStatus(data.url ? `Redirect to: ${data.url}` : 'Checkout endpoint ready. Connect Stripe keys to enable redirect.');
    } catch {
      setStatus('Unable to reach billing service.');
    }
  };

  return (
    <section className="card">
      <h1 className="text-2xl font-semibold">Premium: Optional, Never Required</h1>
      <p className="mt-2 text-white/90">
        Unlock advanced AI insight layers, personalized journey pathing, and expanded content.
      </p>
      <button onClick={startCheckout} className="mt-4 rounded-xl bg-cosmic-mint px-4 py-2 font-semibold text-black">
        Start Subscription
      </button>
      <p className="mt-3 text-sm text-white/70">{status}</p>
    </section>
  );
}
