const express = require('express');
const helmet = require('helmet');
const path = require('path');
const fs = require('fs/promises');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER || '2348082495002';
const ADMIN_API_TOKEN = process.env.ADMIN_API_TOKEN || '';
const DATA_DIR = path.join(__dirname, 'data');
const NEWSLETTER_FILE = path.join(DATA_DIR, 'newsletter.jsonl');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.jsonl');

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", 'https:', 'data:'],
      scriptSrc: ["'self'", 'https://cdn.tailwindcss.com', 'https://unpkg.com', "'unsafe-inline'"],
      styleSrc: ["'self'", 'https://fonts.googleapis.com', "'unsafe-inline'"],
      fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
      connectSrc: ["'self'", 'https:'],
      objectSrc: ["'none'"],
      frameAncestors: ["'none'"],
      baseUri: ["'self'"],
      formAction: ["'self'"]
    }
  },
  crossOriginEmbedderPolicy: false
}));

app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false }));

app.use(express.static(path.join(__dirname), {
  extensions: ['html'],
  index: 'index.html'
}));

const isValidEmail = (email) => /^[a-z0-9._%\-+]+@[a-z0-9.\-]+\.[a-z]{2,}$/i.test(email);
const sanitizeText = (value, maxLength = 120) => String(value || '').trim().replace(/\s+/g, ' ').slice(0, maxLength);
const formatCurrency = (amount) => `₦${Number(amount).toLocaleString('en-NG')}`;
const generateOrderId = () => `ORD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

const ensureDataDir = async () => {
  await fs.mkdir(DATA_DIR, { recursive: true });
};

const appendRecord = async (filePath, payload) => {
  await ensureDataDir();
  await fs.appendFile(filePath, `${JSON.stringify(payload)}\n`, 'utf8');
};

const readRecentRecords = async (filePath, limit = 20) => {
  try {
    const content = await fs.readFile(filePath, 'utf8');
    const parsed = content
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        try {
          return JSON.parse(line);
        } catch (error) {
          return null;
        }
      })
      .filter(Boolean);

    return parsed.slice(-limit).reverse();
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }

    throw error;
  }
};

const requireAdminToken = (req, res, next) => {
  if (!ADMIN_API_TOKEN) {
    return res.status(503).json({ ok: false, message: 'Admin API is not configured.' });
  }

  const bearer = req.get('authorization') || '';
  const bearerToken = bearer.startsWith('Bearer ') ? bearer.slice(7).trim() : '';
  const headerToken = sanitizeText(req.get('x-admin-token'), 200);
  const token = bearerToken || headerToken;

  if (!token || token !== ADMIN_API_TOKEN) {
    return res.status(401).json({ ok: false, message: 'Unauthorized.' });
  }

  return next();
};

app.post('/api/newsletter', async (req, res) => {
  const email = sanitizeText(req.body?.email, 120);

  if (!isValidEmail(email)) {
    return res.status(400).json({ ok: false, message: 'Invalid email address.' });
  }

  const record = {
    email,
    subscribedAt: new Date().toISOString(),
    ip: sanitizeText(req.ip, 64),
    userAgent: sanitizeText(req.get('user-agent'), 300)
  };

  try {
    await appendRecord(NEWSLETTER_FILE, record);
  } catch (error) {
    return res.status(500).json({ ok: false, message: 'Unable to save subscription right now.' });
  }

  return res.json({ ok: true, message: 'Subscription received successfully.' });
});

app.post('/api/checkout', async (req, res) => {
  const items = Array.isArray(req.body?.items) ? req.body.items : [];

  if (!items.length) {
    return res.status(400).json({ ok: false, message: 'Cart is empty.' });
  }

  const safeItems = items
    .map((item) => ({
      name: sanitizeText(item?.name, 80),
      price: Math.max(0, Number(item?.price) || 0),
      quantity: Math.max(1, Number(item?.quantity) || 1)
    }))
    .filter((item) => item.name.length > 0);

  if (!safeItems.length) {
    return res.status(400).json({ ok: false, message: 'No valid items in cart.' });
  }

  const total = safeItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const orderId = generateOrderId();

  const orderRecord = {
    orderId,
    createdAt: new Date().toISOString(),
    items: safeItems,
    total,
    ip: sanitizeText(req.ip, 64),
    userAgent: sanitizeText(req.get('user-agent'), 300)
  };

  try {
    await appendRecord(ORDERS_FILE, orderRecord);
  } catch (error) {
    return res.status(500).json({ ok: false, message: 'Unable to create checkout right now.' });
  }

  const lines = [
    'Hi Annie! I want to place an order:',
    `Order ID: ${orderId}`,
    '',
    ...safeItems.map((item, index) => `${index + 1}. ${item.name} x${item.quantity} - ${formatCurrency(item.price * item.quantity)}`),
    '',
    `Total: ${formatCurrency(total)}`,
    '',
    'Please confirm availability and delivery details. Thank you!'
  ];

  const checkoutUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  return res.json({ ok: true, orderId, checkoutUrl });
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, status: 'healthy' });
});

app.get('/api/admin/orders', requireAdminToken, async (req, res) => {
  const limit = Math.min(100, Math.max(1, Number(req.query?.limit) || 20));

  try {
    const orders = await readRecentRecords(ORDERS_FILE, limit);
    return res.json({ ok: true, count: orders.length, orders });
  } catch (error) {
    return res.status(500).json({ ok: false, message: 'Unable to read orders right now.' });
  }
});

app.get('/api/admin/newsletter', requireAdminToken, async (req, res) => {
  const limit = Math.min(100, Math.max(1, Number(req.query?.limit) || 20));

  try {
    const subscriptions = await readRecentRecords(NEWSLETTER_FILE, limit);
    return res.json({ ok: true, count: subscriptions.length, subscriptions });
  } catch (error) {
    return res.status(500).json({ ok: false, message: 'Unable to read newsletter records right now.' });
  }
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Shop with Annie server running on http://localhost:${PORT}`);
});
