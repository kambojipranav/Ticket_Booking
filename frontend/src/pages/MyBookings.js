import { useEffect, useState } from "react";
import api from "../api/axiosClient";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get("/bookings/me")
      .then(res => setBookings(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="title">My Bookings</h1>
      <div className="bookings-container">
        {bookings.map((b) => (
          <div key={b.id} className="booking-card">
            <div className="booking-details">
              <h2>{b.title}</h2>
              <p>{b.city} • {b.venue}</p>
              <p>{new Date(b.start_time).toLocaleString()}</p>
            </div>
            <div className="booking-meta">
              <p>Total: ₹{b.total_amount}</p>
              <p>Status: {b.status}</p>
              <p className="timestamp">
                {new Date(b.created_at).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
        {bookings.length === 0 && (
          <p className="text-center text-muted">No bookings yet</p>
        )}
      </div>
    </div>
  );
}

export default MyBookings;
