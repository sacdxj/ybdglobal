import {
  calculateSamplePricing,
  getPayPalAccessToken,
  getPayPalApiBase,
  parseJsonBody,
  sanitizeText,
} from './_helpers.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = await parseJsonBody(req);
    const slug = sanitizeText(body.slug, 200);
    const variantId = sanitizeText(body.variantId, 40);
    const pricing = calculateSamplePricing(slug, variantId, body.quantity);

    const accessToken = await getPayPalAccessToken();
    const itemName = `${pricing.productName} (${pricing.variantLabel} Sample)`.slice(0, 127);

    const payload = {
      intent: 'CAPTURE',
      purchase_units: [
        {
          reference_id: `${pricing.sku}-${pricing.variantId}`.slice(0, 256),
          custom_id: `${pricing.sku}|${pricing.variantId}|${pricing.quantity}`.slice(0, 127),
          description: `${pricing.productName} - ${pricing.variantLabel} x ${pricing.quantity} (Sample Order)`.slice(0, 127),
          amount: {
            currency_code: pricing.currency,
            value: pricing.total,
            breakdown: {
              item_total: {
                currency_code: pricing.currency,
                value: pricing.itemTotal,
              },
              shipping: {
                currency_code: pricing.currency,
                value: pricing.shipping,
              },
            },
          },
          items: [
            {
              name: itemName,
              sku: `${pricing.sku}-${pricing.variantId}`.slice(0, 127),
              unit_amount: {
                currency_code: pricing.currency,
                value: pricing.unitPrice,
              },
              quantity: String(pricing.quantity),
              category: 'PHYSICAL_GOODS',
            },
          ],
        },
      ],
      application_context: {
        brand_name: 'YBD Global',
        shipping_preference: 'GET_FROM_FILE',
        user_action: 'PAY_NOW',
      },
    };

    const response = await fetch(`${getPayPalApiBase()}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const order = await response.json().catch(() => ({}));
    if (!response.ok || !order.id) {
      const detail =
        order?.details?.[0]?.description ||
        order?.message ||
        'PayPal could not create the sample order.';
      return res.status(response.status || 502).json({ error: detail });
    }

    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({
      id: order.id,
      pricing,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to create PayPal order.';
    const status = message.includes('not configured') ? 503 : 400;
    return res.status(status).json({ error: message });
  }
}
