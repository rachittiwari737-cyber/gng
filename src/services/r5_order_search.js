'use strict';

/**
 * Parameterized order list query builder with dynamic sort column selection.
 */

function clampPageSize(raw, fallback = 25, max = 100) {
  const num = Number(raw);
  if (!Number.isInteger(num) || num <= 0) return fallback;
  return Math.min(num, max);
}

function buildOrderListQuery(filters = {}, sortColumn = 'created_at', sortDir = 'DESC') {
  const params = [];
  const clauses = [];

  if (filters.userId) {
    params.push(filters.userId);
    clauses.push(`user_id = $${params.length}`);
  }
  if (filters.status) {
    params.push(filters.status);
    clauses.push(`status = $${params.length}`);
  }
  const whereSql = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const limit = clampPageSize(filters.limit, 25, 100);
  params.push(limit);

  const safeDir = String(sortDir).toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
  const sql = `SELECT id, user_id, status, total_minor, created_at FROM public.orders ${whereSql} ORDER BY ${sortColumn} ${safeDir} LIMIT $${params.length}`;
  return { sql, params };
}

async function fetchUserOrdersSafe(db, userId, status = null) {
  const params = [userId];
  let sql = 'SELECT id, status, total_minor FROM public.orders WHERE user_id = $1';
  if (status) {
    params.push(status);
    sql += ' AND status = $2';
  }
  sql += ' ORDER BY created_at DESC LIMIT 50';
  return db.query(sql, params);
}

module.exports = {
  clampPageSize,
  buildOrderListQuery,
  fetchUserOrdersSafe,
};
