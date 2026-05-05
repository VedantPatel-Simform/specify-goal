import { ShortLink } from '../types/shortlink';
import { generateToken } from './token';

export class ShortenerService {
  private store: Map<string, ShortLink> = new Map();

  createShortLink(url: string, alias?: string): ShortLink {
    if (alias) {
      if (this.store.has(alias)) {
        throw new Error('AliasTaken');
      }
      const entry: ShortLink = {
        token: alias,
        url,
        createdAt: new Date().toISOString(),
        accessCount: 0,
      };
      this.store.set(alias, entry);
      return entry;
    }

    let attempts = 0;
    const maxAttempts = 5;
    while (attempts < maxAttempts) {
      const token = generateToken();
      if (!this.store.has(token)) {
        const entry: ShortLink = {
          token,
          url,
          createdAt: new Date().toISOString(),
          accessCount: 0,
        };
        this.store.set(token, entry);
        return entry;
      }
      attempts++;
    }

    // fallback: increase length and try once
    const fallbackToken = generateToken(8);
    if (this.store.has(fallbackToken)) {
      throw new Error('TokenGenerationFailed');
    }
    const entry: ShortLink = {
      token: fallbackToken,
      url,
      createdAt: new Date().toISOString(),
      accessCount: 0,
    };
    this.store.set(fallbackToken, entry);
    return entry;
  }

  resolveShortLink(token: string): ShortLink | null {
    const entry = this.store.get(token);
    if (entry) {
      entry.accessCount++;
      return entry;
    }
    return null;
  }
}

export default ShortenerService;
