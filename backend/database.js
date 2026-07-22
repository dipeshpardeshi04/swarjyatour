const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    initDb();
  }
});

const DEFAULT_CARS = [
  { id:'c1', name:'Maruti Swift Dzire', sub:'Sedan • AC • 4+1 Seater', emoji:'🚗', gradient:'linear-gradient(135deg,#1a2a6c,#2e4482)', tags:JSON.stringify(['AC','4 Seater','Sedan','Fuel Efficient','GPS']), desc:'Ideal for families and couples. Comfortable sedan with AC, GPS and spacious boot.', pricing:JSON.stringify([['Local (4 hrs/40 km)','₹700'],['Full Day (8 hrs/80 km)','₹1,200'],['Nashik → Mumbai','₹2,800'],['Nashik → Shirdi','₹1,500'],['Nashik → Pune','₹3,000'],['Per KM (extra)','₹12/km']]), photos:'[]' },
  { id:'c2', name:'Toyota Innova Crysta', sub:'MUV • AC • 6+1 Seater', emoji:'🚙', gradient:'linear-gradient(135deg,#4a1942,#7b2d6e)', tags:JSON.stringify(['AC','6 Seater','MUV','Premium','Extra Luggage']), desc:'Best for groups. Premium MUV with extra legroom, luggage space and comfort.', pricing:JSON.stringify([['Local (4 hrs/40 km)','₹1,200'],['Full Day (8 hrs/80 km)','₹2,000'],['Nashik → Mumbai','₹4,500'],['Nashik → Shirdi','₹2,500'],['Nashik → Pune','₹4,200'],['Per KM (extra)','₹18/km']]), photos:'[]' }
];

const DEFAULT_PKGS = [
  { id:'p1', cat:'kumbh', name:'Kumbh Mela Pilgrim Welcome Package', emoji:'🔱', badge:'Kumbh Special', duration:'Full Day (10–12 hrs)', capacity:'Up to 6 people', price:'₹2,500', gradient:'linear-gradient(135deg,#7b0d1e,#d62828)', desc:'Airport/railway pickup, ghat darshan, Trimbakeshwar temple, return drop.', includes:'AC car,Experienced driver,All major ghats,Trimbakeshwar darshan', photos:'["/Kumbh Mela Pilgrim Welcome Package.png"]' },
  { id:'p2', cat:'kumbh', name:'Multi-Day Kumbh Mela Package', emoji:'🙏', badge:'Kumbh Special', duration:'2-3 Days', capacity:'Up to 6 people', price:'₹5,500', gradient:'linear-gradient(135deg,#922b21,#e74c3c)', desc:'Daily ghat visits, Trimbakeshwar puja, Nashik darshan, accommodation assistance.', includes:'Daily pickup/drop,All ghats,Accommodation help,Flexible timing', photos:'["/kumbhhmela.jpg"]' },
  { id:'p3', cat:'outdoor', name:'Nashik to Shirdi One-Day Tour', emoji:'🙏', badge:'Pilgrimage', duration:'10-12 hrs', capacity:'Up to 6 people', price:'₹3,000', gradient:'linear-gradient(135deg,#1a5276,#2e86c1)', desc:'Full day Shirdi darshan - Sai Baba temple, Dwarkamai, Chavadi, Shani Shingnapur optional.', includes:'AC car,Driver,Return trip,Shani Shingnapur add-on', photos:'["/nashik-to-shirdi.png"]' },
  { id:'p4', cat:'outdoor', name:'Saputara Hill Station Day Trip', emoji:'⛰️', badge:'Nature', duration:'10-12 hrs', capacity:'Up to 6 people', price:'₹3,500', gradient:'linear-gradient(135deg,#1e8449,#27ae60)', desc:'Saputara lake, sunrise point, garden, tribal museum.', includes:'AC car,Scenic mountain route,Flexible stops,Return', photos:'["/Saputara Hill Station Day Trip.png"]' },
  { id:'p5', cat:'outdoor', name:'Nashik Wine Country Tour', emoji:'🍷', badge:'Experience', duration:'Half or Full Day', capacity:'Up to 6 people', price:'₹1,800', gradient:'linear-gradient(135deg,#6c3483,#9b59b6)', desc:"Visit Sula Vineyards, York Winery, Fratelli Wines.", includes:'AC car,Multiple winery visits,Custom timing', photos:'["/Nashik Wine Country Tour.jpg"]' },
  { id:'p6', cat:'outdoor', name:'Waterfalls & Trekking Day Trip', emoji:'💧', badge:'Trekking', duration:'8–10 hrs', capacity:'Up to 6 people', price:'₹2,200', gradient:'linear-gradient(135deg,#0d7377,#14a085)', desc:'Dugarwadi waterfall, Anjaneri trek, Brahmagiri or Kalsubai.', includes:'AC car,Multiple spots,Local guide knowledge,Return', photos:'["/Waterfalls & Trekking Day Trip.jpg"]' },
  { id:'p7', cat:'indoor', name:'Nashik Heritage & Temple Tour', emoji:'🏛️', badge:'Local Tour', duration:'6–8 hrs', capacity:'Up to 6 people', price:'₹1,500', gradient:'linear-gradient(135deg,#7d6608,#d4ac0d)', desc:'Ramkund, Kalaram Temple, Coin Museum, Pandav Leni caves, Muktidham.', includes:'AC car,All key temples,Heritage sites,Flexible itinerary', photos:'["/Nashik Heritage & Temple Tour.jpg"]' },
  { id:'p8', cat:'indoor', name:'Trimbakeshwar Darshan', emoji:'🕉️', badge:'Pilgrimage', duration:'4-5 hrs', capacity:'Up to 6 people', price:'₹1,200', gradient:'linear-gradient(135deg,#784212,#ca6f1e)', desc:'Trimbakeshwar Jyotirlinga, Brahmagiri hill, Godavari source.', includes:'AC car,28 km from Nashik,Return included,Early morning available', photos:'["/trumbkeshwar.jpg"]' },
  { id:'p9', cat:'oneside', name:'Nashik → Mumbai Drop', emoji:'🚌', badge:'One-Way', duration:'~3 hrs', capacity:'', price:'₹2,800', gradient:'linear-gradient(135deg,#1a1a2e,#16213e)', desc:'AC cab Nashik to Mumbai (170 km). Door-to-door service.', includes:'AC car,Toll included,Luggage space,Any time pickup', photos:'["/Nashik to Mumbai One-Way Drop.jpg"]' },
  { id:'p10', cat:'oneside', name:'Nashik → Pune Drop', emoji:'🚗', badge:'One-Way', duration:'~3.5 hrs', capacity:'', price:'₹3,000', gradient:'linear-gradient(135deg,#154360,#1a5276)', desc:'Direct cab Nashik to Pune (210 km).', includes:'AC car,Express highway,Luggage,Flexible pickup', photos:'["/Nashik to Pune One-Way Drop.jpg"]' },
  { id:'p11', cat:'oneside', name:'Nashik → Shirdi Drop', emoji:'🕌', badge:'One-Way', duration:'~2 hrs', capacity:'', price:'₹1,500', gradient:'linear-gradient(135deg,#4a235a,#7d3c98)', desc:'Reliable cab Nashik to Shirdi (90 km).', includes:'AC car,On-time pickup,Any hour', photos:'["/Nashik to Shirdi One-Way Drop.png"]' },
  { id:'p12', cat:'oneside', name:'Nashik → Aurangabad Drop', emoji:'🏯', badge:'One-Way', duration:'~4 hrs', capacity:'', price:'₹3,500', gradient:'linear-gradient(135deg,#0e3b29,#117a65)', desc:'Cab to Aurangabad — Ajanta/Ellora gateway. 240 km.', includes:'AC car,Toll included,Door-to-door', photos:'["/Nashik to Aurangabad One-Way Drop.png"]' }
];

function initDb() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS cars (
      id TEXT PRIMARY KEY,
      name TEXT,
      sub TEXT,
      emoji TEXT,
      gradient TEXT,
      tags TEXT,
      pricing TEXT,
      desc TEXT,
      photos TEXT DEFAULT '[]'
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS packages (
      id TEXT PRIMARY KEY,
      cat TEXT,
      name TEXT,
      emoji TEXT,
      badge TEXT,
      duration TEXT,
      capacity TEXT,
      price TEXT,
      gradient TEXT,
      desc TEXT,
      includes TEXT,
      photos TEXT DEFAULT '[]'
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      phone TEXT,
      service TEXT,
      date TEXT,
      pax TEXT,
      pickup TEXT,
      dest TEXT,
      msg TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Add missing columns safely (ALTER TABLE IF NOT EXISTS is not supported in old SQLite)
    db.run(`ALTER TABLE cars ADD COLUMN desc TEXT`, () => {});
    db.run(`ALTER TABLE cars ADD COLUMN photos TEXT DEFAULT '[]'`, () => {});
    db.run(`ALTER TABLE packages ADD COLUMN photos TEXT DEFAULT '[]'`, () => {});

    // Seed Cars if empty
    db.get("SELECT COUNT(*) as count FROM cars", (err, row) => {
      if (!err && row.count === 0) {
        const stmt = db.prepare("INSERT INTO cars (id, name, sub, emoji, gradient, tags, pricing, desc, photos) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        DEFAULT_CARS.forEach(c => stmt.run(c.id, c.name, c.sub, c.emoji, c.gradient, c.tags, c.pricing, c.desc, c.photos));
        stmt.finalize();
        console.log('Cars seeded.');
      }
    });

    // Seed Packages if empty
    db.get("SELECT COUNT(*) as count FROM packages", (err, row) => {
      if (!err && row.count === 0) {
        const stmt = db.prepare("INSERT INTO packages (id, cat, name, emoji, badge, duration, capacity, price, gradient, desc, includes, photos) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        DEFAULT_PKGS.forEach(p => stmt.run(p.id, p.cat, p.name, p.emoji, p.badge, p.duration, p.capacity, p.price, p.gradient, p.desc, p.includes, p.photos));
        stmt.finalize();
        console.log('Packages seeded.');
      }
    });
  });
}

module.exports = db;
