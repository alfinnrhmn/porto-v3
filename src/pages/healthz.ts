import type { APIRoute } from 'astro';

// Runs on the Node server (not prerendered): proves the hybrid setup works.
export const prerender = false;

export const GET: APIRoute = () =>
  new Response(JSON.stringify({ status: 'ok' }), {
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
