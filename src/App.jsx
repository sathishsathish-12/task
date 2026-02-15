import { useState } from "react";
import "./App.css";
import './paintent.css'
import './takecare.css'

function App() {
  const [page, setPage] = useState("home");

  // ---------------- PATIENT PAGE ----------------
  if (page === "patient") {
    return (
     <div className="app">

      {/* ===== Header ===== */}
      <header className="topbar">
        <div className="brand">
          <div className="logo">M</div>
          <div>
            <h3>MediCare Companion</h3>
            <span>Patient View</span>
          </div>
        </div>

        <button className="switch-btn">
          Switch to Caretaker
        </button>
      </header>

      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="hero-head">
          <div className="user-icon">👤</div>
          <div>
            <h1>Good Evening!</h1>
            <p>Ready to stay on track with your medication?</p>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <h2>0</h2>
            <span>Day Streak</span>
          </div>
          <div className="stat">
            <h2>○</h2>
            <span>Today's Status</span>
          </div>
          <div className="stat">
            <h2>0%</h2>
            <span>Monthly Rate</span>
          </div>
        </div>
      </section>

      {/* ===== Main Content ===== */}
      <div className="content">

        {/* Medication */}
        <div className="card big">
          <h3>📅 Today’s Medication</h3>

          <div className="med-item">
            <div className="med-number">1</div>
            <div className="med-info">
              <b>Daily Medication Set</b>
              <span>Complete set of daily tablets</span>
            </div>
            <div className="time">⏰ 8:00 AM</div>
          </div>

          <div className="upload">
            <div className="upload-box">
              📷
              <p><b>Add Proof Photo (Optional)</b></p>
              <span>Take a photo of your medication</span>
              <button className="photo-btn">Take Photo</button>
            </div>
          </div>

          <button className="mark-btn">
            ✓ Mark as Taken
          </button>
        </div>

        {/* Calendar */}
        <div className="card calendar">
          <h3>Medication Calendar</h3>

          <div className="month">
            <button>{"<"}</button>
            <b>February 2026</b>
            <button>{">"}</button>
          </div>

          <div className="days">
            <span className="missed">1</span>
            <span className="missed">2</span>
            <span className="missed">3</span>
            <span className="missed">4</span>
            <span className="missed">5</span>
            <span className="missed">6</span>
            <span className="missed">7</span>
            <span className="today">14</span>
          </div>

          <div className="legend">
            <p><span className="dot green"></span> Taken</p>
            <p><span className="dot red"></span> Missed</p>
            <p><span className="dot blue"></span> Today</p>
          </div>
        </div>

      </div>
    </div>
    );
  }

  // ---------------- CARETAKER PAGE ----------------
  if (page === "caretaker") {
    return (
      <>
                 <div className="app">

      {/* HOME PAGE */}
      {page === "home" && (
        <div className="home">
          <h1>MediCare Companion</h1>

          <button
            className="btn"
            onClick={() => setPage("caretaker")}
          >
            Continue as Caretaker
          </button>
        </div>
      )}

      {/* CARETAKER PAGE */}
      <div className="app">

      {/* HEADER */}
      <div className="header">
        <div className="logo">
          <div className="circle">M</div>
          <div>
            <h3>MediCare Companion</h3>
            <p>Caretaker View</p>
          </div>
        </div>

        <button className="switch-btn">
          Switch to Patient
        </button>
      </div>

      {/* DASHBOARD CARD */}
      <div className="dashboard">
        <h1>Caretaker Dashboard</h1>
        <p className="sub">
          Monitoring Eleanor Thompson's medication adherence
        </p>

        <div className="stats">
          <div className="stat">
            <h2>85%</h2>
            <p>Adherence Rate</p>
          </div>
          <div className="stat">
            <h2>5</h2>
            <p>Current Streak</p>
          </div>
          <div className="stat">
            <h2>3</h2>
            <p>Missed This Month</p>
          </div>
          <div className="stat">
            <h2>4</h2>
            <p>Taken This Week</p>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="content">

        {/* TODAY STATUS */}
        <div className="card">
          <h3>Today's Status</h3>

          <div className="row">
            <div>
              <p className="bold">Daily Medication Set</p>
              <p className="time">8:00 AM</p>
            </div>
            <span className="badge">Pending</span>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="card">
          <h3>Quick Actions</h3>

          <button className="action">Send Reminder Email</button>
          <button className="action">Configure Notifications</button>
          <button className="action">View Full Calendar</button>
        </div>
      </div>

      {/* PROGRESS */}
      <div className="card full">
        <h3>Monthly Adherence Progress</h3>

        <div className="progress">
          <div className="bar"></div>
        </div>

        <div className="progress-info">
          <span className="green">22 days Taken</span>
          <span className="red">3 days Missed</span>
          <span className="blue">5 days Remaining</span>
        </div>
      </div>

    </div>
       <button className="btn green-btn" onClick={() => setPage("home")}>
          ⬅ Back
        </button>
           </div>
        </>
    );
  }

  // ---------------- HOME PAGE ----------------
  return (
    <div className="page">
      <div className="logo">❤️</div>

      <h1 className="title">Welcome to MediCare Companion</h1>
       <p className="subtitle">
        Your trusted partner in medication management.
        Choose your role to get started with personalized features.
      </p>
      <div className="cards">
        {/* Patient */}
        <div className="card">
          <div className="icon blue">👤</div>
          <h2 className="blue-text">I'm a Patient</h2>
          <p>Track your medication and health records</p>

         

          <ul>
            <li>Mark medications as taken</li>
            <li>Upload proof photos (optional)</li>
            <li>View medication calendar</li>
            <li>Easy-to-use interface</li>
          </ul>

          <button
            className="btn blue-btn"
            onClick={() => setPage("patient")}
          >
            Continue as Patient
          </button>
        </div>

        {/* Caretaker */}
        <div className="card">
          <div className="icon green">🧑‍⚕️</div>
          <h2 className="green-text">I'm a Caretaker</h2>
          
          <p>Monitor your loved one's medication</p>
          <ul className="green-list">
            <li>Monitor medication compliance</li>
            <li>Set notification preferences</li>
            <li>View detailed reports</li>
            <li>Receive email alerts</li>
          </ul>


          <button
            className="btn green-btn"
            onClick={() => setPage("caretaker")}
          >
            Continue as Caretaker
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
