import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="card">
      <span className="card-tag">{event.category}</span>
      <h3>{event.title}</h3>
      <p className="card-subtitle">{event.symposiumName}</p>
      <p className="card-desc">
        {event.date} • {event.time} • {event.fee}
      </p>

      <div className="card-footer">
        <Link to={`/event/${event.id}`} className="btn btn-outline btn-sm">
          Details
        </Link>
        <Link to="/register" className="btn btn-sm">
          Register
        </Link>
      </div>
    </div>
  );
}

export default EventCard;
