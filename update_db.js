const sqlite3 = require('sqlite3');
const db = new sqlite3.Database('./backend/database.sqlite');
db.run("UPDATE packages SET photos = '[\"/kumbhhmela.jpg\"]' WHERE id = 'p2'");
db.run("UPDATE packages SET photos = '[\"/nashik-to-shirdi.png\"]' WHERE id = 'p3'");
db.run("UPDATE packages SET photos = '[\"/trumbkeshwar.jpg\"]' WHERE id = 'p8'", () => {
    console.log("Database updated successfully");
});
