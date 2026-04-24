import { Router } from 'express';

export const profileRouter = Router();

profileRouter.get('/me', (_req, res) => {
  res.json({
    id: 'demo-user',
    subscription: 'free',
    accessibility: {
      reducedMotion: true,
      dyslexiaFont: true,
      screenReaderHints: true
    }
  });
});
