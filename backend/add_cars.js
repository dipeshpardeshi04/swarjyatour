const mongoose = require('mongoose');
const { Car } = require('./database');

const cars = [
  // SEDAN
  { name: 'Maruti Dzire', sub: 'Sedan (4+1)', emoji: '🚗', tags: ['AC', '4 Seater', 'Sedan'], pricing: [['AC Rate', '₹12/km']], desc: 'Comfortable Sedan with AC' },
  { name: 'Tata Tigor', sub: 'Sedan (4+1)', emoji: '🚗', tags: ['AC', '4 Seater', 'Sedan'], pricing: [['AC Rate', '₹12/km']], desc: 'Comfortable Sedan with AC' },
  { name: 'Hyundai Aura', sub: 'Sedan (4+1)', emoji: '🚗', tags: ['AC', '4 Seater', 'Sedan'], pricing: [['AC Rate', '₹12/km']], desc: 'Comfortable Sedan with AC' },
  
  // MUV
  { name: 'Maruti Ertiga', sub: 'MUV (6+1)', emoji: '🚙', tags: ['AC', '6 Seater', 'MUV'], pricing: [['AC Rate', '₹15/km']], desc: 'Spacious MUV with AC' },
  { name: 'Toyota Rumion', sub: 'MUV (6+1)', emoji: '🚙', tags: ['AC', '6 Seater', 'MUV'], pricing: [['AC Rate', '₹15/km']], desc: 'Spacious MUV with AC' },
  { name: 'Kia Carens', sub: 'MUV (6+1)', emoji: '🚙', tags: ['AC', '6 Seater', 'MUV'], pricing: [['AC Rate', '₹17/km']], desc: 'Premium MUV with AC' },

  // SUV
  { name: 'Regular Innova', sub: 'SUV (6+1 / 7+1)', emoji: '🚙', tags: ['AC', '7 Seater', 'SUV'], pricing: [['AC Rate', '₹18/km']], desc: 'Comfortable SUV with AC' },
  { name: 'Innova Crysta', sub: 'SUV (6+1 / 7+1)', emoji: '🚙', tags: ['AC', '7 Seater', 'SUV'], pricing: [['AC Rate', '₹21/km']], desc: 'Premium SUV with AC' },
  { name: 'Innova Hycross', sub: 'SUV (6+1 / 7+1)', emoji: '🚙', tags: ['AC', '7 Seater', 'SUV'], pricing: [['AC Rate', '₹24/km']], desc: 'Luxury SUV with AC' },

  // Tempo Travel
  { name: '14 Seater Tempo Traveller', sub: 'Tempo Travel', emoji: '🚐', tags: ['14 Seater', 'Tempo Traveller'], pricing: [['AC Rate', '₹28/km'], ['Non-AC Rate', '₹22/km']], desc: 'Ideal for medium groups' },
  { name: '17 Seater Tempo Traveller', sub: 'Tempo Travel', emoji: '🚐', tags: ['17 Seater', 'Tempo Traveller'], pricing: [['AC Rate', '₹30/km'], ['Non-AC Rate', '₹24/km']], desc: 'Ideal for large groups' },
  { name: '20 Seater Tempo Traveller', sub: 'Tempo Travel', emoji: '🚐', tags: ['20 Seater', 'Tempo Traveller'], pricing: [['AC Rate', '₹35/km'], ['Non-AC Rate', '₹28/km']], desc: 'Ideal for large groups' },
  { name: '26 Seater Tempo Traveller', sub: 'Tempo Travel', emoji: '🚐', tags: ['26 Seater', 'Tempo Traveller'], pricing: [['AC Rate', '₹45/km'], ['Non-AC Rate', '₹38/km']], desc: 'Ideal for very large groups' },
  { name: 'Force Urbania', sub: 'Tempo Travel (11 to 16 Seater)', emoji: '🚐', tags: ['AC', 'Urbania'], pricing: [['AC Rate', '₹45/km']], desc: 'Premium Tempo Travel' },

  // Bus / Mini
  { name: 'Bus / Mini Bus (30 to 50 Seater)', sub: 'Bus', emoji: '🚌', tags: ['Bus', '30-50 Seater'], pricing: [['AC / Non-AC', 'Contact for Price']], desc: 'Available in all types (AC/Non-AC)' }
];

setTimeout(async () => {
    try {
        for (let i = 0; i < cars.length; i++) {
            const id = 'c_' + Date.now() + i;
            await Car.create({ id, ...cars[i] });
            console.log('Added', cars[i].name);
        }
        console.log('Done!');
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}, 3000);
