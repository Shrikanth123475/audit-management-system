import "../styles/Dashboard.css";
import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
function Dashboard({ audits }) {

  const [pendingAudits, setPendingAudits] = useState(0);
  const [openNCs, setOpenNCs] = useState(0);
  const [closedCAPAs, setClosedCAPAs] = useState(0);

 useEffect(() => {

  axios.get("http://localhost:5000/pending-audits")

    .then((res) => {

      setPendingAudits(
        res.data[0].pendingAudits
      );

    });

  axios.get("http://localhost:5000/open-ncs")

    .then((res) => {

      setOpenNCs(
        res.data[0].openNCs
      );

    });

  axios.get("http://localhost:5000/closed-capas")

    .then((res) => {

      setClosedCAPAs(
        res.data[0].closedCAPA
      );

    });

}, []);

  return (

    <div className="dashboard-container">

      {/* Sidebar */}

      <div className="sidebar">

        <h2>Audit Tool</h2>

        <ul>

          <li>
            <Link to="/">
              Dashboard
            </Link>
          </li>

          <li>
            <Link to="/audit-form">
              Create Audit
            </Link>
          </li>

          <li>
            <Link to="/checklist">
              Checklist
            </Link>
          </li>

          <li>
            <Link to="/nc">
              NC
            </Link>
          </li>

  <li>
  <Link to="/capa">
    CAPA
  </Link>
</li>
          <li>
            <Link to="/reports">
              Reports
            </Link>
          </li>

          <li><Link to="/upload-file">
  Upload File
</Link>
</li>
        </ul>

      </div>

      {/* Main Content */}

      <div className="main-content">

        {/* Navbar */}

        <div className="navbar">

          <h1>Dashboard</h1>

        </div>

        {/* Dashboard Cards */}

        <div className="cards">

          <div className="card">

            <h3>Total Audits</h3>

            <p>{audits.length}</p>

          </div>

          <div className="card">

            <h3>Pending Audits</h3>

            <p>{pendingAudits}</p>
          </div>

          <div className="card">

            <h3>Open NCs</h3>

            <p>{openNCs}</p>

          </div>

          <div className="card">

            <h3>CAPA Closed</h3>

            <p>{closedCAPAs}</p>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;