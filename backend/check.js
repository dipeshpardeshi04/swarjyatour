const sqlite3 = require('sqlite3');
const db = new sqlite3.Database('./database.sqlite');
db.get("SELECT photos FROM packages WHERE id='p2'", (err, row) => console.log('p2:', row.photos));
db.get("SELECT photos FROM packages WHERE id='p3'", (err, row) => console.log('p3:', row.photos));
db.get("SELECT photos FROM packages WHERE id='p8'", (err, row) => console.log('p8:', row.photos));
