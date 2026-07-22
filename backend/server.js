const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// ========================
// CARS API
// ========================
app.get('/api/cars', (req, res) => {
  db.all("SELECT * FROM cars", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    rows = rows.map(r => ({
      ...r,
      pricing: tryParse(r.pricing, []),
      tags: tryParse(r.tags, []),
      photos: tryParse(r.photos, [])
    }));
    res.json(rows);
  });
});

app.post('/api/cars', (req, res) => {
  const { name, sub, emoji, gradient, tags, pricing, desc, photos } = req.body;
  const id = 'c_' + Date.now();
  db.run(`INSERT INTO cars (id, name, sub, emoji, gradient, tags, pricing, desc, photos) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, name, sub, emoji, gradient, JSON.stringify(tags || []), JSON.stringify(pricing || []), desc, JSON.stringify(photos || [])],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, id });
    });
});

app.put('/api/cars/:id', (req, res) => {
  const { name, sub, emoji, gradient, tags, pricing, desc, photos } = req.body;
  db.run(`UPDATE cars SET name=?, sub=?, emoji=?, gradient=?, tags=?, pricing=?, desc=?, photos=? WHERE id=?`,
    [name, sub, emoji, gradient, JSON.stringify(tags || []), JSON.stringify(pricing || []), desc, JSON.stringify(photos || []), req.params.id],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    });
});

app.delete('/api/cars/:id', (req, res) => {
  db.run("DELETE FROM cars WHERE id=?", [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// ========================
// PACKAGES API
// ========================
app.get('/api/packages', (req, res) => {
  db.all("SELECT * FROM packages", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    rows = rows.map(r => ({
      ...r,
      photos: tryParse(r.photos, [])
    }));
    res.json(rows);
  });
});

app.post('/api/packages', (req, res) => {
  const { cat, name, emoji, badge, duration, capacity, price, gradient, desc, includes, photos } = req.body;
  const id = 'p_' + Date.now();
  db.run(`INSERT INTO packages (id, cat, name, emoji, badge, duration, capacity, price, gradient, desc, includes, photos) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, cat, name, emoji, badge, duration, capacity, price, gradient, desc, includes, JSON.stringify(photos || [])],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, id });
    });
});

app.put('/api/packages/:id', (req, res) => {
  const { cat, name, emoji, badge, duration, capacity, price, gradient, desc, includes, photos } = req.body;
  db.run(`UPDATE packages SET cat=?, name=?, emoji=?, badge=?, duration=?, capacity=?, price=?, gradient=?, desc=?, includes=?, photos=? WHERE id=?`,
    [cat, name, emoji, badge, duration, capacity, price, gradient, desc, includes, JSON.stringify(photos || []), req.params.id],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    });
});

app.delete('/api/packages/:id', (req, res) => {
  db.run("DELETE FROM packages WHERE id=?", [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// ========================
// ENQUIRIES API
// ========================
app.get('/api/enquiries', (req, res) => {
  db.all("SELECT * FROM enquiries ORDER BY created_at DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/enquiries', (req, res) => {
  const { name, phone, service, date, pax, pickup, dest, msg } = req.body;
  db.run(`INSERT INTO enquiries (name, phone, service, date, pax, pickup, dest, msg) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, phone, service, date, pax, pickup, dest, msg],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, id: this.lastID });
    });
});

app.delete('/api/enquiries/:id', (req, res) => {
  db.run("DELETE FROM enquiries WHERE id=?", [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// ========================
// ADMIN AUTH
// ========================
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  if (password === 'swarajya2025') {
    res.json({ success: true, token: 'fake-jwt-token-123' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid password' });
  }
});

// ========================
// HELPERS
// ========================
function tryParse(val, fallback) {
  try { return JSON.parse(val); } catch { return fallback; }
}

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
