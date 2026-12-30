import { Link } from "react-router-dom";

export default function MyRegistrations({ registrations, onCancel }) {
  return (
    <main className="page">
      <h1>My Registrations</h1>
      <p>Events you have registered for.</p>

      {registrations.length === 0 ? (
        <div className="empty-state">
          <h3>No registrations yet</h3>
          <p>Go to events page to register.</p>
          <Link to="/events" className="btn btn-sm">
            Browse Events
          </Link>
        </div>
      ) : (
        <div className="section-spacer">
          {registrations.map((reg) => (
            <div className="registration-card" key={reg.id}>
              <div>
                <h3>{reg.eventName}</h3>
                <p>{reg.symposiumName} • {reg.date}</p>
                <p className="reg-meta">
                  {reg.name} ({reg.college}) • {reg.phone}
                </p>
              </div>

              <div className="reg-actions">
                <span className="status">Confirmed</span>
                <button
                  className="btn btn-outline btn-sm btn-danger"
                  onClick={() => onCancel(reg.id)}
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
