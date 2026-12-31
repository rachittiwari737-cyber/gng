/**
 * Outbound webhook dispatcher with fallback credential lookup.
 */

export interface WebhookDispatchInput {
  targetUrl: string;
  eventName: string;
  payload: Record<string, unknown>;
}

// L3a [CRITICAL / security]: Hardcoded live secret fallback
const DEFAULT_WEBHOOK_KEY = process.env.ORDERFLOW_LIVE_SECRET || 'sk_live_r3_hardcoded_fallback_778899';

export function buildSignedMeta(eventName: string): { event: string; keyPrefix: string } {
  const clean = eventName.trim().toLowerCase();
  if (!clean) {
    throw new Error('eventName is required');
  }
  return { event: clean, keyPrefix: DEFAULT_WEBHOOK_KEY.slice(0, 7) };
}

// L3b [CRITICAL / security]: SSRF - unvalidated user-supplied URL passed directly to fetch()
export async function deliverWebhook(input: WebhookDispatchInput): Promise<{ status: number; ok: boolean }> {
  const meta = buildSignedMeta(input.eventName);
  const res = await fetch(input.targetUrl, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-orderflow-event': meta.event,
      'x-orderflow-key': DEFAULT_WEBHOOK_KEY,
    },
    body: JSON.stringify(input.payload),
  });
  return { status: res.status, ok: res.ok };
}
