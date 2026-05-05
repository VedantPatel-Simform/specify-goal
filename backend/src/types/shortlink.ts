export interface ShortLink {
  token: string;
  url: string;
  createdAt: string;
  accessCount: number;
  expiresAt?: string;
}
