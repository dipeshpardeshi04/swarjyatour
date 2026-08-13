const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { Car, Package, Enquiry } = require('./database');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// ========================
// CARS API
// ========================
app.get('/api/cars', async (req, res) => {
  try {
    const cars = await Car.find({});
    res.json(cars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/cars', async (req, res) => {
  try {
    const { name, sub, emoji, gradient, tags, pricing, desc, photos } = req.body;
    const id = 'c_' + Date.now();
    await Car.create({
      id, name, sub, emoji, gradient, tags: tags || [], pricing: pricing || [], desc, photos: photos || []
    });
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/cars/:id', async (req, res) => {
  try {
    const { name, sub, emoji, gradient, tags, pricing, desc, photos } = req.body;
    await Car.findOneAndUpdate({ id: req.params.id }, {
      name, sub, emoji, gradient, tags: tags || [], pricing: pricing || [], desc, photos: photos || []
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/cars/:id', async (req, res) => {
  try {
    await Car.deleteOne({ id: req.params.id });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================
// PACKAGES API
// ========================
app.get('/api/packages', async (req, res) => {
  try {
    const packages = await Package.find({});
    res.json(packages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/packages', async (req, res) => {
  try {
    const { cat, name, emoji, badge, duration, capacity, price, gradient, desc, includes, photos } = req.body;
    const id = 'p_' + Date.now();
    await Package.create({
      id, cat, name, emoji, badge, duration, capacity, price, gradient, desc, includes, photos: photos || []
    });
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/packages/:id', async (req, res) => {
  try {
    const { cat, name, emoji, badge, duration, capacity, price, gradient, desc, includes, photos } = req.body;
    await Package.findOneAndUpdate({ id: req.params.id }, {
      cat, name, emoji, badge, duration, capacity, price, gradient, desc, includes, photos: photos || []
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/packages/:id', async (req, res) => {
  try {
    await Package.deleteOne({ id: req.params.id });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================
// ENQUIRIES API
// ========================
app.get('/api/enquiries', async (req, res) => {
  try {
    const enquiries = await Enquiry.find({}).sort({ created_at: -1 });
    res.json(enquiries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/enquiries', async (req, res) => {
  try {
    const { name, phone, service, date, pax, pickup, dest, msg } = req.body;
    const newEnq = await Enquiry.create({
      name, phone, service, date, pax, pickup, dest, msg
    });
    res.json({ success: true, id: newEnq._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/enquiries/:id', async (req, res) => {
  try {
    await Enquiry.deleteOne({ _id: req.params.id });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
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

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
  });
}

module.exports = app;
