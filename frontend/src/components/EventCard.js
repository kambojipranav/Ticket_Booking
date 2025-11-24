import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="event-card">
      <img
        src={event.banner_image_url}
        alt={event.title}
        className="event-img"
      />

      <div className="event-body">
        <h2 className="event-title">{event.title}</h2>
        <p className="event-location">{event.city} • {event.venue}</p>
        <p className="event-date">
          {new Date(event.start_time).toLocaleString()}
        </p>

        <Link className="btn-primary" to={`/events/${event.id}`}>
          View & Book
        </Link>
      </div>
    </div>
  );
}

export default EventCard;
