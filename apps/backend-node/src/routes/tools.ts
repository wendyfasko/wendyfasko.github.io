import { Router } from 'express';

export const toolsRouter = Router();

toolsRouter.get('/catalog', (_req, res) => {
  res.json({
    free: [
      'Neurodivergent support suite',
      'Mental health support and crisis grounding',
      'Sensory overwhelm mode',
      'Women\'s health and body literacy'
    ],
    premium: ['Advanced AI insights', 'Expanded content library', 'Deep personalization']
  });
});
