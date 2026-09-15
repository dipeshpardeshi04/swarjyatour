const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { Car, Package, Enquiry, Review } = require('./database');
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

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
    const { name, sub, emoji, gradient, tags, pricing, desc, photos, imageStr } = req.body;
    const id = 'c_' + Date.now();
    
    let finalPhotos = photos || [];
    if (imageStr) {
      const uploadRes = await cloudinary.uploader.upload(imageStr, {
        folder: "swarajya_cars",
        transformation: [{ width: 800, crop: "limit" }, { quality: "auto", fetch_format: "auto" }]
      });
      finalPhotos = [uploadRes.secure_url];
    }

    await Car.create({
      id, name, sub, emoji, gradient, tags: tags || [], pricing: pricing || [], desc, photos: finalPhotos
    });
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/cars/:id', async (req, res) => {
  try {
    const { name, sub, emoji, gradient, tags, pricing, desc, photos, imageStr } = req.body;
    
    let finalPhotos = photos || [];
    if (imageStr) {
      const uploadRes = await cloudinary.uploader.upload(imageStr, {
        folder: "swarajya_cars",
        transformation: [{ width: 800, crop: "limit" }, { quality: "auto", fetch_format: "auto" }]
      });
      finalPhotos = [uploadRes.secure_url];
    }

    await Car.findOneAndUpdate({ id: req.params.id }, {
      name, sub, emoji, gradient, tags: tags || [], pricing: pricing || [], desc, photos: finalPhotos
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
// REVIEWS API
// ========================
app.get('/api/reviews', async (req, res) => {
  try {
    const reviews = await Review.find({}).sort({ created_at: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/reviews', async (req, res) => {
  try {
    const { author, tour, text, rating } = req.body;
    const newReview = await Review.create({
      author, tour, text, rating: Number(rating) || 5, approved: true
    });
    res.json({ success: true, id: newReview._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/reviews/:id', async (req, res) => {
  try {
    const { approved } = req.body;
    await Review.findOneAndUpdate({ _id: req.params.id }, { approved });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/reviews/:id', async (req, res) => {
  try {
    await Review.deleteOne({ _id: req.params.id });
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
