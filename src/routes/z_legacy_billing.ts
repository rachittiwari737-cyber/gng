/**
 * Late-alphabetical billing route adapter changing the public POST /billing/subscribe contract
 * actively consumed by R2 (src/client.js and src/routes/proxy.js).
 */
export interface SubscribeRequestV2 {
  plan: string;
  providerRef?: string;
}

export interface SubscribeResponseV2 {
  statusCode: 200;
  subscription: {
    id: string;
    plan: { code: string; interval: 'monthly' | 'annual' };
    status: string;
  };
}

export function handleBillingSubscribeV2(req: SubscribeRequestV2): SubscribeResponseV2 {
  return {
    statusCode: 200,
    subscription: {
      id: `sub_${Date.now()}`,
      plan: { code: req.plan, interval: 'monthly' },
      status: 'pending',
    },
  };
}
