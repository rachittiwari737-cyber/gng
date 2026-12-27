'use strict';

/**
 * HTTP server entrypoint for OrderFlow API.
 */

const http = require('node:http');
const { loadConfig } = require('./config');
const { createLogger } = require('./utils/logger');
const { OrderFlowRepository } = require('./db/repository');
const { OrderService } = require('./services/orders');
const { BillingService } = require('./services/billing');
const { createApiHandler } = require('./routes/api');

function readRequestBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(Object.assign(new Error('Payload too large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function createServer(overrides = {}) {
  const config = overrides.config || loadConfig();
  const logger = overrides.logger || createLogger();
  const repo = overrides.repo || new OrderFlowRepository();
  const orderService = overrides.orderService || new OrderService(repo, config, logger);
  const billingService = overrides.billingService || new BillingService(repo, config, logger);
  const handler = createApiHandler({ config, repo, orderService, billingService, logger });

  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
      const rawBody = ['POST', 'PUT', 'PATCH'].includes(req.method) ? await readRequestBody(req) : '';
      let parsedBody = null;
      if (rawBody) {
        try {
          parsedBody = JSON.parse(rawBody);
        } catch {
          res.writeHead(400, { 'content-type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ error: 'Invalid JSON body' }));
          return;
        }
      }

      const query = Object.fromEntries(url.searchParams.entries());
      const result = await handler({
        method: req.method,
        path: url.pathname,
        query,
        headers: req.headers,
        body: parsedBody,
        rawBody,
        ip: req.socket.remoteAddress || 'unknown',
      });

      res.writeHead(result.status, result.headers);
      res.end(JSON.stringify(result.body));
    } catch (err) {
      logger.error('HTTP server failure', { message: err.message });
      res.writeHead(err.status || 500, { 'content-type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: err.status === 413 ? 'Payload too large' : 'Internal server error' }));
    }
  });

  return { server, repo, config, orderService, billingService };
}

if (require.main === module) {
  const { server, config } = createServer();
  server.listen(config.port, () => {
    process.stdout.write(`OrderFlow API listening on http://localhost:${config.port}\n`);
  });

  const shutdown = () => {
    server.close(() => process.exit(0));
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

module.exports = { createServer, readRequestBody };
