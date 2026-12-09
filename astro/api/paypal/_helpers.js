import fs from 'node:fs';

const CATALOG_URL = new URL('../../src/data/sample-catalog.json', import.meta.url);
const DEFAULT_FORMSPREE_URL = 'https://formspree.io/f/xnpqwpzg';

let cachedCatalog = null;

export function getSampleCatalog() {
  if (!cachedCatalog) {
    const raw = fs.readFileSync(CATALOG_URL, 'utf8');
    cachedCatalog = JSON.parse(raw);
  }
  return cachedCatalog;
}

export function getPayPalEnv() {
  return (process.env.PAYPAL_ENV || 'sandbox').trim().toLowerCase() === 'live'
    ? 'live'
    : 'sandbox';
}

export function getPayPalApiBase() {
  return getPayPalEnv() === 'live'
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com';
}

export function formatCents(cents) {
  return (cents / 100).toFixed(2);
}

export function calculateSamplePricing(slug, variantId, rawQuantity) {
  const catalog = getSampleCatalog();
  const product = catalog?.products?.[slug];
  if (!product) {
    throw new Error('Sample checkout is not enabled for this product.');
  }

  const variant = product.variants.find((item) => item.id === variantId);
  if (!variant) {
    throw new Error('Invalid product variant selected.');
  }

  const quantity = Number(rawQuantity);
  const minQty = Number(product.minQty ?? 1);
  const maxQty = Number(product.maxQty ?? 50);
  if (!Number.isInteger(quantity) || quantity < minQty || quantity > maxQty) {
    throw new Error(`Sample quantity must be an integer between ${minQty} and ${maxQty}.`);
  }

  const unitPriceCents = Math.round(Number(variant.unitPrice) * 100);
  const baseShippingCents = Math.round(Number(product.baseShipping) * 100);
  const extraShippingCents = Math.round(Number(product.additionalPieceShipping) * 100);

  const itemTotalCents = unitPriceCents * quantity;
  const shippingCents = baseShippingCents + Math.max(0, quantity - 1) * extraShippingCents;
  const totalCents = itemTotalCents + shippingCents;

  return {
    currency: product.currency || catalog.currency || 'USD',
    sku: product.sku,
    productName: product.name,
    variantId: variant.id,
    variantLabel: variant.label,
    quantity,
    unitPrice: formatCents(unitPriceCents),
    itemTotal: formatCents(itemTotalCents),
    shipping: formatCents(shippingCents),
    total: formatCents(totalCents),
  };
}

export async function getPayPalAccessToken() {
  const clientId = (process.env.PAYPAL_CLIENT_ID || '').trim();
  const clientSecret = (process.env.PAYPAL_CLIENT_SECRET || '').trim();
  if (!clientId || !clientSecret) {
    throw new Error('PayPal credentials are not configured on the server.');
  }

  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const response = await fetch(`${getPayPalApiBase()}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.access_token) {
    throw new Error(data.error_description || data.error || 'Failed to authenticate with PayPal.');
  }

  return data.access_token;
}

export async function parseJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string' && req.body.trim()) {
    return JSON.parse(req.body);
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

export function sanitizeText(value, maxLen = 200) {
  return String(value || '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export async function notifySampleOrder(orderSummary) {
  const endpoint = (process.env.ORDER_FORMSPREE_URL || DEFAULT_FORMSPREE_URL).trim();
  if (!endpoint) return false;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `[PayPal Sample Paid] ${orderSummary.productName} (${orderSummary.variantLabel} x ${orderSummary.quantity}) - $${orderSummary.total} ${orderSummary.currency}`,
        source: 'paypal-sample-checkout',
        paypal_env: orderSummary.env,
        paypal_order_id: orderSummary.orderId,
        paypal_capture_id: orderSummary.captureId,
        sku: orderSummary.sku,
        product: orderSummary.productName,
        variant: orderSummary.variantLabel,
        quantity: orderSummary.quantity,
        item_subtotal: `${orderSummary.currency} ${orderSummary.itemTotal}`,
        shipping_fee: `${orderSummary.currency} ${orderSummary.shipping}`,
        total_paid: `${orderSummary.currency} ${orderSummary.total}`,
        buyer_name: orderSummary.buyerName,
        buyer_email: orderSummary.buyerEmail,
        company: orderSummary.company,
        phone: orderSummary.phone,
        notes: orderSummary.notes,
        paypal_payer_name: orderSummary.payerName,
        paypal_payer_email: orderSummary.payerEmail,
        shipping_recipient: orderSummary.shippingName,
        shipping_address: orderSummary.shippingAddress,
      }),
    });
    return response.ok;
  } catch (err) {
    console.error('Failed to send sample order notification:', err);
    return false;
  }
}
