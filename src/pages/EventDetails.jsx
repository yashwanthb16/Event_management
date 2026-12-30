import { Link, useParams } from "react-router-dom";

export default function EventDetails({ events }) {
  const { id } = useParams();
  const event = events.find((item) => item.id === id);

  if (!event) {
    return (
      <main className="page">
        <h1>Event Not Found</h1>
        <Link to="/events" className="btn">Back to Events</Link>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="details-header">
        <span className="card-tag">{event.category}</span>
        <h1>{event.title}</h1>
        <p>{event.symposiumName} • {event.college}</p>
      </div>

      <div className="details-layout">
        <div className="details-box">
          <h2>Description</h2>
          <p>{event.description}</p>

          <h2 className="subheading">Rules</h2>
          <p style={{ whiteSpace: "pre-line" }}>{event.rules}</p>

          <h2 className="subheading">Coordinator</h2>
          <p>{event.coordinator}</p>
        </div>

        <div className="details-box">
          <h2>Event Info</h2>
          <div className="details-item">
            <span>Date</span>
            <span>{event.date}</span>
          </div>
          <div className="details-item">
            <span>Time</span>
            <span>{event.time}</span>
          </div>
          <div className="details-item">
            <span>Venue</span>
            <span>{event.venue}</span>
          </div>
          <div className="details-item">
            <span>Prize</span>
            <span>{event.prize}</span>
          </div>
          <div className="details-item">
            <span>Fee</span>
            <span>{event.fee}</span>
          </div>

          <Link to="/register" className="btn full-btn details-cta">
            Register Now
          </Link>
        </div>
      </div>
    </main>
  );
}
