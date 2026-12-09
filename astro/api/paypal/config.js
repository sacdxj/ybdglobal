import { getPayPalEnv, getSampleCatalog } from './_helpers.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const clientId = (process.env.PAYPAL_CLIENT_ID || '').trim();
  const hasSecret = Boolean((process.env.PAYPAL_CLIENT_SECRET || '').trim());
  const catalog = getSampleCatalog();

  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({
    configured: Boolean(clientId && hasSecret),
    clientId: clientId && hasSecret ? clientId : '',
    env: getPayPalEnv(),
    currency: catalog.currency || 'USD',
  });
}
