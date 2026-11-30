export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Webhook Verification (GET) - works for both Facebook and WhatsApp
    if (request.method === 'GET') {
      const mode = url.searchParams.get('hub.mode');
      const token = url.searchParams.get('hub.verify_token');
      const challenge = url.searchParams.get('hub.challenge');

      if (mode === 'subscribe' && token === env.VERIFY_TOKEN) {
        console.log('Webhook verified successfully!');
        return new Response(challenge, { status: 200 });
      }
      return new Response('Forbidden', { status: 403 });
    }

    // Incoming Webhook Event (POST)
    if (request.method === 'POST') {
      try {
        const payload = await request.json();

        // Log payload or process as needed
        console.log('Received webhook payload:', JSON.stringify(payload));

        // Optional: Cache in Cloudflare KV if configured
        if (env.WHATSAPP_DATA) {
          const timestamp = Date.now().toString();
          ctx.waitUntil(env.WHATSAPP_DATA.put(`event_${timestamp}`, JSON.stringify(payload)));
        }

        // Forward to Mission Control service if configured
        if (env.MISSION_CONTROL_WEBHOOK_URL) {
          ctx.waitUntil(
            fetch(env.MISSION_CONTROL_WEBHOOK_URL, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload)
            }).catch(err => console.error('Failed to forward payload:', err))
          );
        }

        // Platform requires a fast 200 OK response
        return new Response('EVENT_RECEIVED', { status: 200 });
      } catch (err) {
        console.error('Webhook processing error:', err);
        return new Response('Bad Request', { status: 400 });
      }
    }

    return new Response('Method Not Allowed', { status: 405 });
  }
};