import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register({ events, onRegister }) {
  const navigate = useNavigate();

  const [eventId, setEventId] = useState(events[0]?.id || "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [college, setCollege] = useState("");
  const [phone, setPhone] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const selected = events.find((item) => item.id === eventId);

    const newReg = {
      id: Date.now(),
      eventName: selected.title,
      symposiumName: selected.symposiumName,
      date: selected.date,
      name: name,
      email: email,
      college: college,
      phone: phone,
    };

    onRegister(newReg);
    navigate("/my-registrations");
  }

  return (
    <main className="page">
      <div className="form-container">
        <h2>Register for Event</h2>
        <p>Fill in your details below.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Event</label>
            <select value={eventId} onChange={(e) => setEventId(e.target.value)}>
              {events.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.title} ({event.symposiumName})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>College Name</label>
            <input
              type="text"
              placeholder="Enter your college"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="text"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn">
            Submit Registration
          </button>
        </form>
      </div>
    </main>
  );
}
