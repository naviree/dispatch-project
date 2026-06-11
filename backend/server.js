
const express = require("express");
const sqlite3 = require("sqlite3");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
const PORT = 5001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})

const dbPath = path.join(__dirname, "dispatch.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error(err.message);
  }
  console.log("Connected to the database.");
});

// create the table and gather initial data for the services
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS service_tickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customerName TEXT,
      address TEXT,
      tireSize TEXT,
      status TEXT,
      distanceMiles REAL,
      durationText TEXT
    )
  `);
  // i created hardcoded customers here but will implement 
  // google maps route api to get realtime distance and duration.
  db.get("SELECT COUNT(*) as count FROM service_tickets", [], (err, row) => {
    if (row.count === 0) {
      db.run(`INSERT INTO service_tickets (customerName, address, tireSize, status, distanceMiles, durationText)
        VALUES('Alex Mercer', '123 Main St, Portland', '225/45R17', 'Queued', 4.8, '12 mins'),
                ('Sarah Connor', '789 Broadway, Portland', '265/70R17', 'En Route', 12.4, '25 mins'),
                ('Bruce Wayne', '100 Manor Dr, Portland', '315/30R21', 'Completed', 0.0, 'Finished')`
      )
    }
  }
  );
});


// API EndPoints


// this is to get all of the tickets from the DB
app.get('/api/tickets', (req, res) => {
  db.all("SELECT * FROM service_tickets", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// this is an endpoint to simulate the dispatching of a van 
app.patch('/api/tickets/:id', (req, res) => {
  const { status } = req.body;
  db.run(`UPDATE service_tickets SET status = ? WHERE id = ?`, [status, req.params.id], function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: "Status updated successfully!" });
  });
});

// add the ability to create a service ticket 
app.post('/api/tickets', (req, res) => {
  const { customerName, address, tireSize } = req.body;
  // Set default values for the new ticket
  const status = 'Queued';
  const distanceMiles = 0.0;
  const durationText = 'Pending';

  db.run(
    `INSERT INTO service_tickets (customerName, address, tireSize, status, distanceMiles, durationText) VALUES (?, ?, ?, ?, ?, ?)`,
    [customerName, address, tireSize, status, distanceMiles, durationText],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ message: "Ticket created successfully!", id: this.lastID });
    }
  );
});

// edit ticket 
app.put('/api/tickets/:id', (req, res) => {
  const { customerName, address, tireSize, status } = req.body;
  db.run(`UPDATE service_tickets SET customerName = ?, address = ?, tireSize = ?, status = ? WHERE id = ?`, [customerName, address, tireSize, status, req.params.id], function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: "Ticket updated successfully!" });
  });
});

// delete the ticket from DB
app.delete('/api/tickets/:id', (req, res) => {
  db.run(`DELETE FROM service_tickets WHERE id = ?`, [req.params.id], function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: "Ticket deleted successfully!" });
  });

});