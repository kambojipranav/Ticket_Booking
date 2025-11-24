const pool = require('../config/db');

exports.getAllEvents = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, title, category, venue, city, start_time, end_time, banner_image_url 
       FROM events 
       WHERE status = 'PUBLISHED'
       ORDER BY start_time ASC`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getEventById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query('SELECT * FROM events WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Event not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getSeatsForEvent = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query(
      `SELECT id, seat_row, seat_number, seat_type, price, status 
       FROM event_seats 
       WHERE event_id = ?
       ORDER BY seat_row, seat_number`,
      [id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Organizer-only: create event (simplified)
exports.createEvent = async (req, res) => {
  const { title, description, category, venue, city, start_time, end_time, banner_image_url, total_seats } = req.body;
  const organizerId = req.user.id;

  try {
    const [result] = await pool.query(
      `INSERT INTO events (organizer_id, title, description, category, venue, city, start_time, end_time, banner_image_url, total_seats, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PUBLISHED')`,
      [organizerId, title, description, category, venue, city, start_time, end_time, banner_image_url, total_seats]
    );

    res.status(201).json({ id: result.insertId });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
