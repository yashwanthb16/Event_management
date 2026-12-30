import { Link } from "react-router-dom";
import SymposiumCard from "../components/SymposiumCard";
import EventCard from "../components/EventCard";

export default function Home({ symposiums, events }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <h1>
            Discover <span className="gradient-text">College Symposiums</span>
          </h1>
          <p>
            Find upcoming college symposiums, technical events, and workshops in one simple place.
          </p>
          <div className="hero-buttons">
            <Link to="/explore" className="btn">
              Explore Symposiums
            </Link>
            <Link to="/events" className="btn btn-outline">
              Browse Events
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Featured Symposiums</h2>
        <p className="section-description">Top college symposiums happening soon.</p>

        <div className="card-grid">
          {symposiums.map((item) => (
            <SymposiumCard key={item.id} symposium={item} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Popular Events</h2>
        <p className="section-description">Join exciting events and win prizes.</p>

        <div className="card-grid">
          {events.slice(0, 3).map((item) => (
            <EventCard key={item.id} event={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
