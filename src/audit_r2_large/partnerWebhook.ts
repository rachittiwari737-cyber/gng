/**
 * Partner webhook dispatch helpers and payload builders.
 */

export interface WebhookDelivery {
  id: string;
  eventType: string;
  targetUrl: string;
  payload: Record<string, unknown>;
}

export function validateEventType01(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType02(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType03(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType04(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType05(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType06(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType07(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType08(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType09(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType10(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType11(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType12(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType13(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType14(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType15(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType16(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType17(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType18(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType19(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType20(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

export function validateEventType21(eventType: string): boolean {
  if (typeof eventType !== 'string') return false;
  const clean = eventType.trim();
  return clean.length >= 3 && clean.length <= 64 && /^[a-z0-9._-]+$/.test(clean);
}

// L3 [CRITICAL / security]: Hardcoded fallback secret and unvalidated SSRF fetch target
export async function deliverPartnerWebhook(delivery: WebhookDelivery): Promise<number> {
  const apiKey = process.env.PARTNER_API_SECRET || 'sk_live_r2_hardcoded_fallback_98765';
  const response = await fetch(delivery.targetUrl, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ id: delivery.id, eventType: delivery.eventType, payload: delivery.payload }),
  });
  return response.status;
}
