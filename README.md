# EventEase — College Symposium Display Website

EventEase is a **simple React frontend project** built to display college symposiums and their events. Students can browse symposiums, filter events, register, and view their registrations. Organizers can add new events directly from the UI.

> **No backend or database is used** — everything runs on sample data and React `useState` so the code stays very simple and easy to understand.

---

## How to Run

```bash
cd event_management
npm install
npm run dev
```

---

## Folder Structure

```text
src/
├── main.jsx                   # Starts the React app with BrowserRouter
├── App.jsx                    # Holds all state and page routes
├── App.css                    # All layout and component styles
├── index.css                  # Colors and base font styles
├── data/
│   └── data.js                # Sample symposiums and events arrays
├── components/
│   ├── Navbar.jsx             # Top navigation bar (mobile menu + Login/Logout)
│   ├── Footer.jsx             # Bottom footer
│   ├── SymposiumCard.jsx      # Reusable card for a college symposium
│   └── EventCard.jsx          # Reusable card for a single event
└── pages/
    ├── Home.jsx               # Hero banner, featured symposiums, popular events
    ├── Explore.jsx            # Search and filter symposiums by department
    ├── Symposium.jsx          # Details for one symposium + its events
    ├── Events.jsx             # Search and filter events by category
    ├── EventDetails.jsx       # Full details, rules, and coordinator info
    ├── Register.jsx           # Simple registration form
    ├── MyRegistrations.jsx    # List of registered events with Cancel button
    ├── Organizer.jsx          # Form to add a new event to the list
    ├── Login.jsx              # Simple demo login form
    ├── Signup.jsx             # Simple demo signup form
    └── Contact.jsx            # Simple contact form
```

---

## How the App Works (Easy Explanation for Your Mentor)

1. **`data.js`** stores two plain JavaScript arrays: `symposiums` (3 colleges) and `initialEvents` (6 events).
2. **`App.jsx`** keeps 3 simple `useState` values:
   - `events` — list of all events (starts with `initialEvents`)
   - `registrations` — events the user has registered for
   - `user` — logged-in user's name (or `null`)
3. **`App.jsx`** defines 3 small functions:
   - `addEvent(newEvent)` — adds a new event from the Organizer page
   - `addRegistration(newReg)` — saves a registration from the Register page
   - `cancelRegistration(id)` — removes a registration by `id`
4. These values and functions are passed to the pages using **props**.
5. **React Router** (`Routes` and `Route`) switches pages without reloading the browser.

---

## React Concepts Used

- **Components & Props** — `SymposiumCard`, `EventCard`, `Navbar`, `Footer`
- **`useState` Hook** — Managing search text, filters, form inputs, events, registrations, and user state
- **`.map()` and `.filter()`** — Rendering cards and filtering by search/category
- **React Router (`Link`, `Routes`, `Route`, `useParams`, `useNavigate`)** — Navigation and dynamic pages like `/symposium/:id` and `/event/:id`
