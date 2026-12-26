import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type { Plugin } from 'vite';
import type { IncomingMessage, ServerResponse } from 'node:http';

function localApiContactPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'local-api-contact',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req: IncomingMessage, res: ServerResponse) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        try {
          // Read raw JSON body from IncomingMessage
          const chunks: Uint8Array[] = [];
          for await (const chunk of req) {
            chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
          }
          const rawBody = Buffer.concat(chunks).toString('utf-8');

          // Ensure local .env values are available for api/contact.ts
          if (env.RESEND_API_KEY && !process.env.RESEND_API_KEY) {
            process.env.RESEND_API_KEY = env.RESEND_API_KEY;
          }
          if (env.CONTACT_TO_EMAIL && !process.env.CONTACT_TO_EMAIL) {
            process.env.CONTACT_TO_EMAIL = env.CONTACT_TO_EMAIL;
          }
          if (env.RESEND_FROM_EMAIL && !process.env.RESEND_FROM_EMAIL) {
            process.env.RESEND_FROM_EMAIL = env.RESEND_FROM_EMAIL;
          }

          // Load the exact same Vercel handler used in production
          const mod = await server.ssrLoadModule('/api/contact.ts');
          const webReq = new Request('http://localhost/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: rawBody,
          });
          const webRes: Response = await mod.POST(webReq);

          res.statusCode = webRes.status;
          res.setHeader('Content-Type', 'application/json');
          res.end(await webRes.text());
        } catch (err) {
          console.error('Local /api/contact error:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Local API handler error.' }));
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), tailwindcss(), localApiContactPlugin(env)],
  };
});
