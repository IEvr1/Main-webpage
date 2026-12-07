import { createHash } from 'node:crypto';
import type { MarketingEventPayload } from './events';

function toTrackData(
  data?: MarketingEventPayload,
  idempotencyKey?: string,
): Record<string, string | number | boolean | null> {
  const out: Record<string, string | number | boolean | null> = {};
  if (data?.cid) out.cid = data.cid.slice(0, 255);
  if (data?.kind) out.kind = data.kind.slice(0, 255);
  if (idempotencyKey) out.idempotency_key = idempotencyKey.slice(0, 255);
  return out;
}

/**
 * Server-side custom event (one track() call per invocation).
 * Pass a stable idempotency key so retries within the same window reuse the same key.
 */
export async function trackMarketingEventOnce(
  idempotencyKey: string,
  eventName: string,
  data?: MarketingEventPayload,
): Promise<boolean> {
  const key = idempotencyKey.slice(0, 255);
  const { track } = await import('@vercel/analytics/server');
  await track(eventName, toTrackData(data, key));
  return true;
}

export function leadSubmissionIdempotencyKey(
  email: string,
  sourcePage: string,
  inquiryType: string | undefined,
): string {
  const bucket = Math.floor(Date.now() / 300000);
  const hash = createHash('sha256')
    .update(`${email}|${sourcePage}|${inquiryType ?? ''}|${bucket}`)
    .digest('hex');
  return `nexaipla:lead:${hash}`;
}