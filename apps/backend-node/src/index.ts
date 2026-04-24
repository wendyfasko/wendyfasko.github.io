import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { billingRouter } from './routes/billing';
import { profileRouter } from './routes/profile';
import { toolsRouter } from './routes/tools';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'orbitalkora-node-api' });
});

app.use('/billing', billingRouter);
app.use('/profile', profileRouter);
app.use('/tools', toolsRouter);

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`OrbitalKora API running on :${port}`));
