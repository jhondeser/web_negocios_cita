import type { MetadataRoute } from 'next';
import { NEGOCIO } from '@config/negocio';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: NEGOCIO.url, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }];
}
