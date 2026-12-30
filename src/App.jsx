import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { symposiums, initialEvents } from "./data/data";

import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Symposium from "./pages/Symposium";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Register from "./pages/Register";
import MyRegistrations from "./pages/MyRegistrations";
import Organizer from "./pages/Organizer";
import Contact from "./pages/Contact";

import "./App.css";

function App() {
  // Simple state for events, registrations, and logged-in user
  const [events, setEvents] = useState(initialEvents);
  const [registrations, setRegistrations] = useState([]);
  const [user, setUser] = useState(null);

  function addEvent(newEvent) {
    setEvents([newEvent, ...events]);
  }

  function addRegistration(newReg) {
    setRegistrations([newReg, ...registrations]);
  }

  function cancelRegistration(id) {
    setRegistrations(registrations.filter((reg) => reg.id !== id));
  }

  return (
    <>
      <Navbar user={user} setUser={setUser} />

      <Routes>
        <Route
          path="/"
          element={<Home symposiums={symposiums} events={events} />}
        />
        <Route
          path="/explore"
          element={<Explore symposiums={symposiums} />}
        />
        <Route
          path="/symposium/:id"
          element={<Symposium symposiums={symposiums} events={events} />}
        />
        <Route
          path="/events"
          element={<Events events={events} />}
        />
        <Route
          path="/event/:id"
          element={<EventDetails events={events} />}
        />
        <Route
          path="/register"
          element={<Register events={events} onRegister={addRegistration} />}
        />
        <Route
          path="/my-registrations"
          element={
            <MyRegistrations
              registrations={registrations}
              onCancel={cancelRegistration}
            />
          }
        />
        <Route
          path="/organizer"
          element={<Organizer symposiums={symposiums} onAddEvent={addEvent} />}
        />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<Signup setUser={setUser} />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
