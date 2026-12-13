import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

export default function Dashboard({ onNavigate }) {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div>
         <Link
          to="/"
          style={{ color: "inherit", textDecoration: "none" }}
      >
         　<h2>WORKS DIGITAL</h2>
      </Link>
      <p>CALENDAR OS</p>
     </div>

<nav>
  <p data-magnet onClick={() => onNavigate("dashboard")}>
    01 DASHBOARD
  </p>
  <p data-magnet onClick={() => onNavigate("calendar")}>
    02 CALENDAR
  </p>
  <p data-magnet onClick={() => onNavigate("capacity")}>
    03 CAPACITY
  </p>
  <p data-magnet onClick={() => onNavigate("settings")}>
    04 SETTINGS
  </p>
</nav>

        <div className="profile">
          <p>TETTA ITO</p>
          <p>ADMIN</p>
        </div>
      </aside>

      <main className="content">
        <div className="topbar">
          <p>SUN, 07 JUN 2026</p>
          <p>09:41</p>
        </div>

        <section className="hero">
          <div>
            <h1>
              WORKS
              <br />
              DIGITAL
            </h1>
            <p>CALENDAR OS</p>
          </div>

          <div className="today">
            <p>TODAY</p>
            <p>NO EVENTS</p>
          </div>
        </section>

        <section className="bottom">
          <div>
            <p>SUNDAY</p>
            <h2>07</h2>
            <p>JUNE 2026</p>
          </div>

          <div className="capacity">
            <p>CAPACITY</p>
            <h3>18H</h3>
            <p>AVAILABLE</p>
          </div>
        </section>
      </main>
    </div>
  );
}