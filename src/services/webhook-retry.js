'use strict';

const crypto = require('node:crypto');

/**
 * Webhook retry signature check and outbound delivery forwarder.
 */

function verifyRetrySignature(rawBody, signature, secret) {
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  return expected === signature;
}

async function forwardWebhookEvent(targetUrl, payload, secret) {
  const body = JSON.stringify(payload);
  const signature = crypto.createHmac('sha256', secret).update(body).digest('hex');
  const res = await fetch(targetUrl, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-orderflow-signature': signature,
    },
    body,
  });
  return { ok: res.ok, status: res.status };
}

module.exports = {
  verifyRetrySignature,
  forwardWebhookEvent,
};
