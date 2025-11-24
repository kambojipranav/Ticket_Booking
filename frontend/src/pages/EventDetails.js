import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosClient";
import SeatGrid from "../components/SeatGrid";
import { useAuth } from "../context/AuthContext";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [seats, setSeats] = useState([]);
  const [selectedSeatIds, setSelectedSeatIds] = useState([]);
  const [total, setTotal] = useState(0);

  // Fetch event & seats on load
  useEffect(() => {
    api.get(`/events/${id}`)
      .then(res => setEvent(res.data))
      .catch(err => console.error(err));

    api.get(`/events/${id}/seats`)
      .then(res => setSeats(res.data))
      .catch(err => console.error(err));
  }, [id]);

  // Recalculate total price whenever selected seats change
  useEffect(() => {
    const selectedSeats = seats.filter((s) => selectedSeatIds.includes(s.id));
    const sum = selectedSeats.reduce((acc, seat) => acc + Number(seat.price), 0);
    setTotal(sum);
  }, [selectedSeatIds, seats]);

  const handleToggleSeat = (seatId) => {
    setSelectedSeatIds((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId]
    );
  };

  // Booking handler
  const handleBook = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (selectedSeatIds.length === 0) {
      alert("Select at least 1 seat");
      return;
    }

    try {
      const res = await api.post("/bookings", {
        eventId: Number(id),
        seatIds: selectedSeatIds,
      });

      alert(`Booking confirmed! Booking ID: ${res.data.bookingId}`);
      navigate("/my-bookings");
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  if (!event) return <p>Loading event...</p>;

  return (
  <div className="event-details">
    <div className="event-header">
      <h1>{event.title}</h1>
      <p className="details-sub">{event.city} • {event.venue}</p>
      <p className="details-sub">
        {new Date(event.start_time).toLocaleString()} -
        {new Date(event.end_time).toLocaleString()}
      </p>
      <p className="desc">{event.description}</p>
    </div>

    <div className="seats-section">
      <h2>Select Seats</h2>

      <SeatGrid
        seats={seats}
        selectedSeatIds={selectedSeatIds}
        onToggleSeat={handleToggleSeat}
      />

      <div className="booking-summary">
        <span>Selected: {selectedSeatIds.length} seat(s)</span>
        <span className="total-amt">Total: ₹{total}</span>
      </div>

      <button
        onClick={handleBook}
        className="btn-primary full"
        disabled={selectedSeatIds.length === 0}
      >
        Book Now
      </button>
    </div>
  </div>
);

}

export default EventDetails;
