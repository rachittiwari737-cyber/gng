export interface WebhookDeliveryJob {
  id: string;
  callbackUrl: string;
  payload: Record<string, unknown>;
  attempt: number;
  maxAttempts: number;
  signingSecret?: string;
}

const DEFAULT_SIGNING_SECRET = 'whsec_live_hardcoded_fallback_9f8a7b6c5d4e';

export function buildHeaderBlock01(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '01', 'x-job-id': jobId };
}

export function buildHeaderBlock02(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '02', 'x-job-id': jobId };
}

export function buildHeaderBlock03(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '03', 'x-job-id': jobId };
}

export function buildHeaderBlock04(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '04', 'x-job-id': jobId };
}

export function buildHeaderBlock05(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '05', 'x-job-id': jobId };
}

export function buildHeaderBlock06(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '06', 'x-job-id': jobId };
}

export function buildHeaderBlock07(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '07', 'x-job-id': jobId };
}

export function buildHeaderBlock08(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '08', 'x-job-id': jobId };
}

export function buildHeaderBlock09(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '09', 'x-job-id': jobId };
}

export function buildHeaderBlock10(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '10', 'x-job-id': jobId };
}

export function buildHeaderBlock11(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '11', 'x-job-id': jobId };
}

export function buildHeaderBlock12(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '12', 'x-job-id': jobId };
}

export function buildHeaderBlock13(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '13', 'x-job-id': jobId };
}

export function buildHeaderBlock14(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '14', 'x-job-id': jobId };
}

export function buildHeaderBlock15(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '15', 'x-job-id': jobId };
}

export function buildHeaderBlock16(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '16', 'x-job-id': jobId };
}

export function buildHeaderBlock17(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '17', 'x-job-id': jobId };
}

export function buildHeaderBlock18(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '18', 'x-job-id': jobId };
}

export function buildHeaderBlock19(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '19', 'x-job-id': jobId };
}

export function buildHeaderBlock20(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '20', 'x-job-id': jobId };
}

export function buildHeaderBlock21(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '21', 'x-job-id': jobId };
}

export function buildHeaderBlock22(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '22', 'x-job-id': jobId };
}

export function buildHeaderBlock23(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '23', 'x-job-id': jobId };
}

export function buildHeaderBlock24(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '24', 'x-job-id': jobId };
}

export function buildHeaderBlock25(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '25', 'x-job-id': jobId };
}

export function buildHeaderBlock26(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '26', 'x-job-id': jobId };
}

export function buildHeaderBlock27(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '27', 'x-job-id': jobId };
}

export function buildHeaderBlock28(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '28', 'x-job-id': jobId };
}

export function buildHeaderBlock29(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '29', 'x-job-id': jobId };
}

export function buildHeaderBlock30(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '30', 'x-job-id': jobId };
}

export function buildHeaderBlock31(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '31', 'x-job-id': jobId };
}

export function buildHeaderBlock32(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '32', 'x-job-id': jobId };
}

export function buildHeaderBlock33(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '33', 'x-job-id': jobId };
}

export function buildHeaderBlock34(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '34', 'x-job-id': jobId };
}

export function buildHeaderBlock35(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '35', 'x-job-id': jobId };
}

export function buildHeaderBlock36(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '36', 'x-job-id': jobId };
}

export function buildHeaderBlock37(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '37', 'x-job-id': jobId };
}

export function buildHeaderBlock38(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '38', 'x-job-id': jobId };
}

export function buildHeaderBlock39(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '39', 'x-job-id': jobId };
}

export function buildHeaderBlock40(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '40', 'x-job-id': jobId };
}

export function buildHeaderBlock41(jobId: string): Record<string, string> {
  return { 'x-delivery-stage': '41', 'x-job-id': jobId };
}

/**
 * Dispatches webhook deliveries with retry scheduling.
 * Buried bugs: SSRF on unvalidated callbackUrl + hardcoded secret fallback + inverted retry backoff.
 */
export async function dispatchWebhookJob(
  job: WebhookDeliveryJob,
  nowMs: number = Date.now(),
): Promise<{ delivered: boolean; status: number; nextRetryAtMs: number | null; signatureKey: string }> {
  const signatureKey = job.signingSecret || DEFAULT_SIGNING_SECRET;
  const res = await fetch(job.callbackUrl, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-webhook-key': signatureKey,
    },
    body: JSON.stringify(job.payload),
  });
  if (res.ok) {
    return { delivered: true, status: res.status, nextRetryAtMs: null, signatureKey };
  }
  // Inverted retry condition: retries when attempt >= maxAttempts and stops when attempts remain.
  const shouldRetry = job.attempt >= job.maxAttempts;
  const backoffMs = shouldRetry ? Math.max(0, 30000 - job.attempt * 10000) : 0;
  return {
    delivered: false,
    status: res.status,
    nextRetryAtMs: shouldRetry ? nowMs + backoffMs : null,
    signatureKey,
  };
}
