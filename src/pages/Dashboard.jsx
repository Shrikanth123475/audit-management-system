import "../styles/Dashboard.css";
import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
function Dashboard({ audits }) {

  const [pendingAudits, setPendingAudits] = useState(0);
  const [openNCs, setOpenNCs] = useState(0);
  const [closedCAPAs, setClosedCAPAs] = useState(0);
  const [showAuditMenu, setShowAuditMenu] =
  useState(false);

  const [showMasterData, setShowMasterData] =
  useState(false);
  const [showChecklistMenu, setShowChecklistMenu] =
  useState(false);
  const [showSafetyMenu, setShowSafetyMenu] =
  useState(false);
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
<li
  onClick={() =>
    setShowAuditMenu(!showAuditMenu)
  }
>
  {showAuditMenu ? "▼" : "▶"} Audit & Assessment
</li>

{
  showAuditMenu && (
    <>
      <li style={{ paddingLeft: "25px" }}>
        <Link to="/audit-programme">
          Audit Programme
        </Link>
      </li>

      <li style={{ paddingLeft: "25px" }}>
        <Link to="/audit-plan">
          Audit Plan
        </Link>
      </li>
  <li style={{ paddingLeft: "25px" }}>
        <Link to="/audit-plan">
    Assessments
        </Link>
      </li>
      <li style={{ paddingLeft: "25px" }}>
        <Link to="/audit-report">
          Audit Reports
        </Link>
      </li>

      <li style={{ paddingLeft: "25px" }}>
        <Link to="/nc">
          NC / Observation List
        </Link>
      </li>

      <li style={{ paddingLeft: "25px" }}>
        <Link to="/capa">
          CAPA
        </Link>
      </li>

      <li style={{ paddingLeft: "25px" }}>
        <Link to="/closure">
          Closure
        </Link>
      </li>
    </>
  )
}

<li>
  <Link to="/competency-skill-matrix">
    Competency & Skill Matrix
  </Link>
</li>

<li>
  <Link to="/risk-management">
    Risk Management
  </Link>
</li>

<li>
  <Link to="/internal-external-issues">
    Internal & External Issues
  </Link>
</li>

<li
  onClick={() =>
    setShowSafetyMenu(!showSafetyMenu)
  }
  style={{
    cursor: "pointer"
  }}
>{showSafetyMenu ? "▼" : "▶"} Safety Walk & Talk
</li>

{
  showSafetyMenu && (
    <>
      <li style={{ paddingLeft: "25px" }}>
        <Link to="/safety-plan">
          Safety Plan
        </Link>
      </li>

      <li style={{ paddingLeft: "25px" }}>
        <Link to="/safety-report">
          Safety Report
        </Link>
      </li>

      <li style={{ paddingLeft: "25px" }}>
        <Link to="/safety-preview">
          Safety Preview
        </Link>
      </li>
<li style={{ paddingLeft: "25px" }}>
  <Link to="/safety-assessment">
    Safety Assessment
  </Link>
</li>
      <li style={{ paddingLeft: "25px" }}>
        <Link to="/safety-status">
          Safety Status
        </Link>
      </li>

      <li style={{ paddingLeft: "25px" }}>
        <Link to="/safety-statistics">
          Safety Walk & Talk Statistics
        </Link>
      </li>
    </>
  )
}
  <li
  onClick={() =>
    setShowMasterData(!showMasterData)
  }
>
  {showMasterData ? "▼" : "▶"} Master Data
</li>

{
  showMasterData && (
    <>
      <li style={{ paddingLeft: "25px" }}>
        <Link to="/departments">
          Departments & Team
        </Link>
      </li>

      <li style={{ paddingLeft: "25px" }}>
        <Link to="/auditors">
          Auditor List
        </Link>
      </li>
<li style={{ paddingLeft: "25px" }}>
  <Link to="/template-master">
    Template Master
  </Link>
</li>
<li style={{ paddingLeft: "25px" }}>
  <Link to="/template-upload">
    Template Upload
  </Link>
</li>
<li style={{ paddingLeft: "25px" }}>
  <Link to="/template-fields">
    Template Fields
  </Link>
</li>
<li style={{ paddingLeft: "25px" }}>
  <Link to="/template-preview">
    Template Preview
  </Link>
</li>

<li style={{ paddingLeft: "25px" }}>
  <Link to="/checklist-library">
    Checklist Library
  </Link>
</li>

      <li
  style={{
    paddingLeft: "25px",
    cursor: "pointer"
  }}
  onClick={() =>
    setShowChecklistMenu(
      !showChecklistMenu
    )
  }
>
  {showChecklistMenu ? "▼" : "▶"} Checklists
</li>

{
  showChecklistMenu && (
    <>
      <li style={{ paddingLeft: "50spx" }}>
        ISO 9001
      </li>

      <li style={{ paddingLeft: "50px" }}>
        ISO 14001
      </li>

      <li style={{ paddingLeft: "50px" }}>
        ISO 45001
      </li>

      <li style={{ paddingLeft: "50px" }}>
        ISO 27001
      </li>

      <li style={{ paddingLeft: "50px" }}>
        ISO 22163
      </li>

      <li style={{ paddingLeft: "50px" }}>
        VDA 6.3
      </li>

      <li style={{ paddingLeft: "50px" }}>
        IMS
      </li>
    </>
  )
}

    </>
  )
}

<li>
  <Link to="/reports">
    Reports & Analytics
  </Link>
</li>
   </ul>
      </div> 
      {/* Main Content */}

      <div className="main-content">

        {/* Navbar */}

<div className="navbar">

  <h1 className="ims-title">
    Integrated Management System (IMS)
  </h1>

</div>
</div>


        </div>



  );
}

export default Dashboard;