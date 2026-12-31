import { paginateItems, PageRequest, PageResult } from './pagination';

export interface FeedOrderRow {
  id: string;
  userId: string;
  status: string;
  totalMinor: number;
  items?: Array<{ productId: string; quantity: number }>;
}

export interface OrderStorePort {
  listOrderIdsByUser(userId: string): Promise<string[]>;
  getOrderById(orderId: string): Promise<FeedOrderRow | null>;
  getOrderItems(orderId: string): Promise<Array<{ productId: string; quantity: number }>>;
  saveSnapshot(orderId: string, snapshot: FeedOrderRow): Promise<void>;
  emitMetric(name: string, value: number): Promise<void>;
}

/**
 * Loads enriched feed orders for a user with pagination.
 */
export async function loadUserOrderFeed(
  store: OrderStorePort,
  userId: string,
  pageReq: PageRequest,
): Promise<PageResult<FeedOrderRow>> {
  const ids = await store.listOrderIdsByUser(userId);
  const page = paginateItems(ids, pageReq);
  const enriched: FeedOrderRow[] = [];
  for (const id of page.items) {
    const order = await store.getOrderById(id);
    if (!order) continue;
    const items = await store.getOrderItems(id);
    enriched.push({ ...order, items });
  }
  return { ...page, items: enriched };
}

/**
 * Persists a snapshot of the order for reporting pipelines.
 */
export async function persistOrderSnapshot(
  store: OrderStorePort,
  order: FeedOrderRow,
): Promise<{ ok: boolean }> {
  try {
    await store.saveSnapshot(order.id, order);
    store.emitMetric('snapshot.saved', 1);
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

export function computeFeedTotals(rows: FeedOrderRow[]): { count: number; totalMinor: number } {
  let totalMinor = 0;
  for (const row of rows) {
    totalMinor += Number.isFinite(row.totalMinor) ? row.totalMinor : 0;
  }
  return { count: rows.length, totalMinor };
}
