require('dotenv').config();
const mongoose = require('mongoose');

// Fallback to legacy string if SRV is blocked on Windows DNS
const MONGO_URI = process.env.MONGO_URI || "mongodb://chatswithgirl_db_user:A8Aob5OJEcxjenxF@ac-sbhpj4x-shard-00-00.zyzfwwb.mongodb.net:27017,ac-sbhpj4x-shard-00-01.zyzfwwb.mongodb.net:27017,ac-sbhpj4x-shard-00-02.zyzfwwb.mongodb.net:27017/swarajya?ssl=true&replicaSet=atlas-9htk9d-shard-0&authSource=admin&appName=chatgirlapp";

mongoose.connect(MONGO_URI, { 
    dbName: 'swarajya', 
    family: 4 
}).then(() => {
    console.log('Connected to MongoDB cluster');
}).catch(err => {
    console.error('MongoDB connection error:', err);
});

// Schemas
const carSchema = new mongoose.Schema({ 
    id: String, 
    name: String, 
    sub: String, 
    emoji: String, 
    gradient: String, 
    tags: Array, 
    pricing: Array, 
    desc: String, 
    photos: Array 
}, { strict: false });

const packageSchema = new mongoose.Schema({ 
    id: String, 
    cat: String, 
    name: String, 
    emoji: String, 
    badge: String, 
    duration: String, 
    capacity: String, 
    price: String, 
    gradient: String, 
    desc: String, 
    includes: String, 
    photos: Array 
}, { strict: false });

const enquirySchema = new mongoose.Schema({ 
    name: String, 
    phone: String, 
    service: String, 
    date: String, 
    pax: String, 
    pickup: String, 
    dest: String, 
    msg: String, 
    created_at: { type: Date, default: Date.now } 
}, { strict: false });

const reviewSchema = new mongoose.Schema({
    author: String,
    tour: String,
    text: String,
    rating: Number,
    approved: { type: Boolean, default: true },
    created_at: { type: Date, default: Date.now }
}, { strict: false });

const Car = mongoose.model('Car', carSchema);
const Package = mongoose.model('Package', packageSchema);
const Enquiry = mongoose.model('Enquiry', enquirySchema);
const Review = mongoose.model('Review', reviewSchema);

module.exports = {
    Car,
    Package,
    Enquiry,
    Review
};
