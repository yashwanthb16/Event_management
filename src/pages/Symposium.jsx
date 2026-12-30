import { Link, useParams } from "react-router-dom";
import EventCard from "../components/EventCard";

export default function Symposium({ symposiums, events }) {
  const { id } = useParams();

  // Find the symposium using the id from URL
  const symposium = symposiums.find((item) => item.id === id);

  if (!symposium) {
    return (
      <main className="page">
        <h1>Symposium Not Found</h1>
        <Link to="/explore" className="btn">Back to Explore</Link>
      </main>
    );
  }

  // Get only the events that belong to this symposium
  const symposiumEvents = events.filter((e) => e.symposiumId === id);

  return (
    <main className="page">
      <div className="symposium-banner" style={{ background: symposium.color }}>
        <div>
          <span className="card-tag banner-tag">{symposium.department}</span>
          <h1>{symposium.name}</h1>
          <p className="banner-college">{symposium.college}</p>
          <p className="banner-meta">
            {symposium.date} • {symposium.city} • Entry: {symposium.fee}
          </p>
        </div>
      </div>

      <div className="details-box details-spacing">
        <h2>About</h2>
        <p>{symposium.description}</p>
      </div>

      <h2 className="section-title">Events</h2>
      <div className="card-grid">
        {symposiumEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </main>
  );
}
