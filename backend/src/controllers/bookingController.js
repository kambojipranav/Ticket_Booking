const pool = require('../config/db');

exports.createBooking = async (req, res) => {
  const userId = req.user.id;
  const { eventId, seatIds } = req.body;

  if (!eventId || !Array.isArray(seatIds) || seatIds.length === 0) {
    return res.status(400).json({ message: 'eventId and seatIds required' });
  }

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const [seats] = await connection.query(
      `SELECT id, price, status FROM event_seats 
       WHERE id IN (?) AND event_id = ? FOR UPDATE`,
      [seatIds, eventId]
    );

    if (seats.length !== seatIds.length) {
      await connection.rollback();
      return res.status(400).json({ message: 'Some seats do not exist' });
    }

    const unavailable = seats.filter(s => s.status !== 'AVAILABLE');
    if (unavailable.length > 0) {
      await connection.rollback();
      return res.status(409).json({ message: 'Some seats already booked' });
    }

    const totalAmount = seats.reduce((sum, s) => sum + Number(s.price), 0);

    const [bookingResult] = await connection.query(
      `INSERT INTO bookings (user_id, event_id, total_amount, status)
       VALUES (?, ?, ?, 'CONFIRMED')`,
      [userId, eventId, totalAmount]
    );

    const bookingId = bookingResult.insertId;

    const bookingSeatValues = seats.map(s => [bookingId, s.id, s.price]);

    await connection.query(
      `INSERT INTO booking_seats (booking_id, seat_id, price)
       VALUES ?`,
      [bookingSeatValues]
    );

    await connection.query(
      `UPDATE event_seats SET status = 'BOOKED' WHERE id IN (?)`,
      [seatIds]
    );

    await connection.commit();

    res.status(201).json({
      bookingId,
      totalAmount,
      seatCount: seatIds.length
    });

  } catch (err) {
    console.error(err);
    await connection.rollback();
    res.status(500).json({ message: 'Server error' });
  } finally {
    connection.release();
  }
};

exports.getUserBookings = async (req, res) => {
  const userId = req.user.id;

  try {
    const [rows] = await pool.query(
      `SELECT b.id, b.total_amount, b.status, b.created_at,
              e.title, e.venue, e.city, e.start_time
       FROM bookings b
       JOIN events e ON b.event_id = e.id
       WHERE b.user_id = ?
       ORDER BY b.created_at DESC`,
      [userId]
    );

    res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
