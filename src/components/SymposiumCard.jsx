import { Link } from "react-router-dom";

function SymposiumCard({ symposium }) {
  return (
    <div className="card">
      <div className="card-banner" style={{ background: symposium.color }}>
        <h3>{symposium.department}</h3>
      </div>

      <span className="card-tag">{symposium.fee} Entry</span>
      <h3>{symposium.name}</h3>
      <p>{symposium.college}</p>
      <p className="card-desc">
        {symposium.date} • {symposium.city}
      </p>

      <Link to={`/symposium/${symposium.id}`} className="btn btn-sm">
        View Symposium
      </Link>
    </div>
  );
}

export default SymposiumCard;
