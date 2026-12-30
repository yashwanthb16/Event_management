import { useState } from "react";
import SymposiumCard from "../components/SymposiumCard";

export default function Explore({ symposiums }) {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  // Filter symposiums by search text and department
  const filtered = symposiums.filter((item) => {
    const matchText =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.college.toLowerCase().includes(search.toLowerCase());
    const matchDept = department === "All" || item.department === department;
    return matchText && matchDept;
  });

  return (
    <main className="page">
      <h1>Explore Symposiums</h1>
      <p>Search college symposiums by name or department.</p>

      <div className="search-section">
        <input
          type="text"
          placeholder="Search symposium or college..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option value="All">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
        </select>
      </div>

      <div className="card-grid">
        {filtered.map((item) => (
          <SymposiumCard key={item.id} symposium={item} />
        ))}
      </div>

      {filtered.length === 0 && <p>No symposiums found.</p>}
    </main>
  );
}
