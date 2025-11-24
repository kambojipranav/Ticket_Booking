function SeatGrid({ seats, selectedSeatIds, onToggleSeat }) {
  const rows = seats.reduce((acc, seat) => {
    acc[seat.seat_row] = acc[seat.seat_row] || [];
    acc[seat.seat_row].push(seat);
    return acc;
  }, {});

  return (
    <div className="seat-grid">
      {Object.keys(rows).sort().map((row) => (
        <div key={row} className="seat-row">
          <span className="row-label">{row}</span>
          <div className="seat-row-box">
            {rows[row].map((seat) => {
              const selected = selectedSeatIds.includes(seat.id);
              const booked = seat.status === "BOOKED";

              return (
                <button
                  key={seat.id}
                  disabled={booked}
                  onClick={() => onToggleSeat(seat.id)}
                  className={
                    booked ? "seat booked"
                    : selected ? "seat selected"
                    : "seat available"
                  }
                >
                  {seat.seat_number}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <p className="screen-note">Screen This Side ↑</p>
    </div>
  );
}

export default SeatGrid;
