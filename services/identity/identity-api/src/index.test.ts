import { serve, type HttpBindings } from '@hono/node-server';
import { expect, test, vi } from 'vitest';
import './index';

vi.mock('@hono/node-server', () => ({
  serve: vi.fn(),
}));

test('serves identity health endpoints', async () => {
  const handler = vi.mocked(serve).mock.calls[0]![0].fetch;
  const request = (path: string) =>
    handler(new Request(`http://localhost${path}`), {} as HttpBindings) as Promise<Response>;

  const health = await request('/health');
  expect(health.status, 'GET /health should return HTTP 200').toBe(200);
  const healthBody = (await health.json()) as {
    status: string;
    service: string;
    timestamp: string;
  };
  expect(healthBody, 'GET /health should report healthy identity-api').toMatchObject({
    status: 'healthy',
    service: 'identity-api',
  });
  expect(
    Number.isNaN(Date.parse(healthBody.timestamp)),
    'GET /health should include a parseable timestamp',
  ).toBe(false);

  const live = await request('/health/live');
  expect(live.status, 'GET /health/live should return HTTP 200').toBe(200);
  expect(await live.json(), 'GET /health/live should report alive').toMatchObject({
    status: 'alive',
  });

  const ready = await request('/health/ready');
  expect(ready.status, 'GET /health/ready should return HTTP 200').toBe(200);
  expect(await ready.json(), 'GET /health/ready should report ready').toMatchObject({
    status: 'ready',
  });
});
