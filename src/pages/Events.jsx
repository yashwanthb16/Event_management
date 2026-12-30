import { useState } from "react";
import EventCard from "../components/EventCard";

export default function Events({ events }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Technical", "Non-Technical", "Workshop", "Paper Presentation"];

  // Filter events by search text and selected category
  const filtered = events.filter((event) => {
    const matchText = event.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || event.category === category;
    return matchText && matchCategory;
  });

  return (
    <main className="page">
      <h1>All Events</h1>
      <p>Pick an event and register today.</p>

      <div className="search-section">
        <input
          type="text"
          placeholder="Search event name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-chips">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-chip ${category === cat ? "active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {filtered.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {filtered.length === 0 && <p>No events found.</p>}
    </main>
  );
}
