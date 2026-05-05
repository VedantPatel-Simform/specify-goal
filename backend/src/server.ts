import express from 'express';
import ShortenerService from './services/shortener';
import { shortenSchema } from './validators/shorten';

const app = express();
app.use(express.json());

const service = new ShortenerService();

app.post('/shorten', (req, res) => {
  try {
    const parsed = shortenSchema.parse(req.body);
    const { url, alias } = parsed;
    try {
      const short = service.createShortLink(url, alias);
      const host = req.get('host') || 'localhost:3000';
      const protocol = req.protocol;
      const shortUrl = `${protocol}://${host}/${short.token}`;
      res.status(201).json({ shortUrl });
    } catch (err) {
      if (err instanceof Error && err.message === 'AliasTaken') {
        res.status(409).json({ error: 'Alias already taken' });
      } else if (
        err instanceof Error &&
        err.message === 'TokenGenerationFailed'
      ) {
        res.status(500).json({ error: 'Failed to generate unique token' });
      } else {
        res.status(500).json({ error: 'Internal error' });
      }
    }
  } catch (err) {
    res.status(400).json({ error: (err as any).errors || String(err) });
  }
});

app.get('/:token', (req, res) => {
  const { token } = req.params;
  const entry = service.resolveShortLink(token);
  if (!entry) {
    return res.status(404).json({ error: 'Not found' });
  }
  return res.redirect(entry.url);
});

const port = 3010;
app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
