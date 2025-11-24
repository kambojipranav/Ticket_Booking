import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import EventCard from "../components/EventCard";

function EventsList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    api.get("/events")
      .then(res => setEvents(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="title">Upcoming Events</h1>
      <div className="events-grid">
        {events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}

export default EventsList;
