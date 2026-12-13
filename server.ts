import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { INITIAL_MENU_ITEMS } from './src/data/menuData.js';
import { OrderSession, Order } from './src/types.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// Simple in-memory / file-persisted data store
const DATA_FILE = path.join(process.cwd(), 'snack_orders.json');

interface LocalDB {
  sessions: OrderSession[];
  orders: Order[];
}

let db: LocalDB = {
  sessions: [
    {
      id: 'default-session',
      title: '8월 정기 회의 다과 주문',
      description: '부서 회의 및 티타임을 위한 다과 주문 수합입니다.',
      organizer: '총무팀 홍길동',
      targetDate: new Date().toISOString().split('T')[0],
      budgetPerPerson: 15000,
      isActive: true,
      createdAt: new Date().toISOString()
    }
  ],
  orders: []
};

// Load initial data if exists
try {
  if (fs.existsSync(DATA_FILE)) {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed.sessions && parsed.orders) {
      db = parsed;
    }
  } else {
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2));
  }
} catch (e) {
  console.error('Failed to load local DB:', e);
}

function saveData() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2));
  } catch (e) {
    console.error('Failed to save local DB:', e);
  }
}

// ================= API ENDPOINTS =================

// Get Menu Items
app.get('/api/menu', (req, res) => {
  res.json({ success: true, data: INITIAL_MENU_ITEMS });
});

// Get All Sessions
app.get('/api/sessions', (req, res) => {
  res.json({ success: true, data: db.sessions });
});

// Create New Session
app.post('/api/sessions', (req, res) => {
  const { title, description, organizer, targetDate, budgetPerPerson } = req.body;
  if (!title) {
    return res.status(400).json({ success: false, message: '모임 제목을 입력해주세요.' });
  }

  const newSession: OrderSession = {
    id: 'session-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
    title,
    description: description || '',
    organizer: organizer || '관리자',
    targetDate: targetDate || new Date().toISOString().split('T')[0],
    budgetPerPerson: budgetPerPerson ? Number(budgetPerPerson) : 0,
    isActive: true,
    createdAt: new Date().toISOString()
  };

  db.sessions.unshift(newSession);
  saveData();

  res.json({ success: true, data: newSession });
});

// Update Session
app.put('/api/sessions/:id', (req, res) => {
  const { id } = req.params;
  const sessionIndex = db.sessions.findIndex(s => s.id === id);
  if (sessionIndex === -1) {
    return res.status(404).json({ success: false, message: '세션을 찾을 수 없습니다.' });
  }

  db.sessions[sessionIndex] = {
    ...db.sessions[sessionIndex],
    ...req.body
  };
  saveData();

  res.json({ success: true, data: db.sessions[sessionIndex] });
});

// Delete Session
app.delete('/api/sessions/:id', (req, res) => {
  const { id } = req.params;
  db.sessions = db.sessions.filter(s => s.id !== id);
  db.orders = db.orders.filter(o => o.sessionId !== id);
  saveData();

  res.json({ success: true });
});

// Get Orders for a Session
app.get('/api/sessions/:id/orders', (req, res) => {
  const { id } = req.params;
  const sessionOrders = db.orders.filter(o => o.sessionId === id);
  res.json({ success: true, data: sessionOrders });
});

// Submit/Update Order
app.post('/api/sessions/:id/orders', (req, res) => {
  const { id: sessionId } = req.params;
  const { userName, department, items, note, orderId } = req.body;

  if (!userName || !userName.trim()) {
    return res.status(400).json({ success: false, message: '주문자 이름을 입력해주세요.' });
  }

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ success: false, message: '최소 하나 이상의 메뉴를 선택해주세요.' });
  }

  const totalPrice = items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);

  // Check if updating existing or creating new
  let existingIndex = -1;
  if (orderId) {
    existingIndex = db.orders.findIndex(o => o.id === orderId);
  } else {
    // Check if same user already ordered in this session
    existingIndex = db.orders.findIndex(o => o.sessionId === sessionId && o.userName.trim() === userName.trim());
  }

  const orderData: Order = {
    id: existingIndex >= 0 ? db.orders[existingIndex].id : 'order-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
    sessionId,
    userName: userName.trim(),
    department: department ? department.trim() : '',
    items,
    totalPrice,
    note: note || '',
    createdAt: new Date().toISOString(),
    status: 'pending'
  };

  if (existingIndex >= 0) {
    db.orders[existingIndex] = orderData;
  } else {
    db.orders.push(orderData);
  }

  saveData();
  res.json({ success: true, data: orderData });
});

// Delete Order
app.delete('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  db.orders = db.orders.filter(o => o.id !== id);
  saveData();

  res.json({ success: true });
});

// Reset Orders for Session
app.post('/api/sessions/:id/reset', (req, res) => {
  const { id } = req.params;
  db.orders = db.orders.filter(o => o.sessionId !== id);
  saveData();

  res.json({ success: true });
});


// ================= VITE / STATIC SERVING =================
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
