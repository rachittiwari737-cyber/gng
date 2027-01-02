/**
 * Outbound callback sender with fallback credential.
 */

export interface CallbackRequest {
  endpointUrl: string;
  topic: string;
  body: Record<string, unknown>;
}

// L3a [CRITICAL / security]: Hardcoded live secret fallback
const SIGNING_TOKEN = process.env.CALLBACK_LIVE_TOKEN || 'sk_live_r4_hardcoded_fallback_445566';

export function normalizeTopic(topic: string): string {
  const clean = topic.trim().toLowerCase();
  if (!clean) {
    throw new Error('topic is required');
  }
  return clean;
}

// L3b [CRITICAL / security]: SSRF + full secret sent in outbound header
export async function sendCallback(req: CallbackRequest): Promise<{ status: number; ok: boolean }> {
  const topic = normalizeTopic(req.topic);
  const res = await fetch(req.endpointUrl, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-callback-topic': topic,
      'x-callback-token': SIGNING_TOKEN,
    },
    body: JSON.stringify(req.body),
  });
  return { status: res.status, ok: res.ok };
}
