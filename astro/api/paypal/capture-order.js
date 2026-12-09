import {
  calculateSamplePricing,
  getPayPalAccessToken,
  getPayPalApiBase,
  getPayPalEnv,
  notifySampleOrder,
  parseJsonBody,
  sanitizeText,
} from './_helpers.js';

function formatPayPalAddress(shipping) {
  const addr = shipping?.address;
  if (!addr) return '';
  return [
    addr.address_line_1,
    addr.address_line_2,
    addr.admin_area_2,
    addr.admin_area_1,
    addr.postal_code,
    addr.country_code,
  ]
    .filter(Boolean)
    .join(', ');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = await parseJsonBody(req);
    const orderId = sanitizeText(body.orderId, 64);
    if (!orderId || !/^[A-Z0-9-]+$/i.test(orderId)) {
      return res.status(400).json({ error: 'Invalid PayPal order ID.' });
    }

    const slug = sanitizeText(body.slug, 200);
    const variantId = sanitizeText(body.variantId, 40);
    const pricing = calculateSamplePricing(slug, variantId, body.quantity);

    const accessToken = await getPayPalAccessToken();
    const response = await fetch(
      `${getPayPalApiBase()}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const detail =
        data?.details?.[0]?.description ||
        data?.message ||
        'PayPal could not capture the payment.';
      return res.status(response.status || 502).json({ error: detail });
    }

    const unit = data?.purchase_units?.[0];
    const capture = unit?.payments?.captures?.[0];
    const captureStatus = capture?.status || data?.status;
    if (captureStatus !== 'COMPLETED') {
      return res.status(402).json({
        error: `Payment status is ${captureStatus || 'UNCONFIRMED'}. Please try another funding source.`,
      });
    }

    const payerName = [data?.payer?.name?.given_name, data?.payer?.name?.surname]
      .filter(Boolean)
      .join(' ');
    const payerEmail = sanitizeText(data?.payer?.email_address, 160);
    const shippingName = sanitizeText(unit?.shipping?.name?.full_name, 160);
    const shippingAddress = formatPayPalAddress(unit?.shipping);

    const summary = {
      env: getPayPalEnv(),
      orderId: data.id || orderId,
      captureId: capture?.id || '',
      sku: pricing.sku,
      productName: pricing.productName,
      variantLabel: pricing.variantLabel,
      quantity: pricing.quantity,
      currency: capture?.amount?.currency_code || pricing.currency,
      itemTotal: pricing.itemTotal,
      shipping: pricing.shipping,
      total: capture?.amount?.value || pricing.total,
      buyerName: sanitizeText(body.buyerName, 120) || payerName,
      buyerEmail: sanitizeText(body.buyerEmail, 160) || payerEmail,
      company: sanitizeText(body.company, 160),
      phone: sanitizeText(body.phone, 60),
      notes: sanitizeText(body.notes, 500),
      payerName,
      payerEmail,
      shippingName,
      shippingAddress,
    };

    const notified = await notifySampleOrder(summary);

    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({
      status: 'COMPLETED',
      orderId: summary.orderId,
      captureId: summary.captureId,
      currency: summary.currency,
      total: summary.total,
      payerEmail: summary.payerEmail || summary.buyerEmail,
      shippingName: summary.shippingName,
      shippingAddress: summary.shippingAddress,
      notified,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to capture PayPal order.';
    return res.status(500).json({ error: message });
  }
}
