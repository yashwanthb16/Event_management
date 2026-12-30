import { useState } from "react";

export default function Organizer({ symposiums, onAddEvent }) {
  const [title, setTitle] = useState("");
  const [symposiumId, setSymposiumId] = useState(symposiums[0]?.id || "");
  const [category, setCategory] = useState("Technical");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00 AM");
  const [venue, setVenue] = useState("");
  const [fee, setFee] = useState("₹150");
  const [description, setDescription] = useState("");
  const [added, setAdded] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    const symp = symposiums.find((s) => s.id === symposiumId);

    const newEvent = {
      id: "event-" + Date.now(),
      symposiumId: symposiumId,
      symposiumName: symp.name,
      college: symp.college,
      title: title,
      category: category,
      date: date,
      time: time,
      venue: venue,
      fee: fee,
      prize: "₹5,000",
      description: description,
      rules: "Bring your college ID card.",
      coordinator: "Event Coordinator",
    };

    onAddEvent(newEvent);
    setAdded(true);
    setTitle("");
    setDate("");
    setVenue("");
    setDescription("");
  }

  return (
    <main className="page">
      <div className="form-container">
        <h2>Add New Event</h2>
        <p>Add an event to show it on the Events page.</p>

        {added && (
          <div className="alert-success">
            Event added! Check the Events page.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Event Title</label>
            <input
              type="text"
              placeholder="e.g. Web Design Contest"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Symposium</label>
            <select value={symposiumId} onChange={(e) => setSymposiumId(e.target.value)}>
              {symposiums.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Technical">Technical</option>
              <option value="Non-Technical">Non-Technical</option>
              <option value="Workshop">Workshop</option>
              <option value="Paper Presentation">Paper Presentation</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="text"
              placeholder="e.g. April 20, 2026"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Time</label>
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Venue</label>
            <input
              type="text"
              placeholder="e.g. Seminar Hall"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Fee</label>
            <input
              type="text"
              value={fee}
              onChange={(e) => setFee(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              placeholder="Write a short description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn">
            Add Event
          </button>
        </form>
      </div>
    </main>
  );
}
