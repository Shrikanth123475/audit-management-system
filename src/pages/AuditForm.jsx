import "../styles/AuditForm.css";
import { useState } from "react";
import axios from "axios";
function AuditForm({ audits, setAudits }) {

  const [auditData, setAuditData] = useState({
    title: "",
    type: "",
    department: "",
    auditor: "",
    date: "",
    status: "",
    description: ""
  });

  const handleChange = (e) => {

    setAuditData({
      ...auditData,
      [e.target.name]: e.target.value,
    });
  };
const handleSubmit = (e) => {

  e.preventDefault();

  setAudits([...audits, auditData]);

  axios.post(
    "http://localhost:5000/audit",
    auditData
  )

  .then((res) => {

    console.log(res.data);

    alert("Audit Sent To Backend Successfully!");

  })

  .catch((err) => {

    console.log(err);

  });

};

  return (

    <div className="audit-container">

      <h1>Create Audit</h1>

      <form
        className="audit-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          name="title"
          placeholder="Audit Title"
          value={auditData.title}
          onChange={handleChange}
        />

        <select
          name="type"
          value={auditData.type}
          onChange={handleChange}
        >

          <option value="">
            Select Audit Type
          </option>

          <option>Internal Audit</option>
          <option>QMS Audit</option>
          <option>EHS Audit</option>
          <option>ISMS Audit</option>
          <option>Supplier Assessment</option>

        </select>

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={auditData.department}
          onChange={handleChange}
        />

        <input
          type="text"
          name="auditor"
          placeholder="Auditor Name"
          value={auditData.auditor}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          value={auditData.date}
          onChange={handleChange}
        />

        <select
          name="status"
          value={auditData.status}
          onChange={handleChange}
        >

          <option value="">
            Status
          </option>

          <option>Open</option>
          <option>In Progress</option>
          <option>Completed</option>
          <option>Closed</option>

        </select>

        <textarea
          name="description"
          placeholder="Audit Description"
          rows="5"
          value={auditData.description}
          onChange={handleChange}
        ></textarea>

        <button type="submit">
          Create Audit
        </button>

      </form>

      {/* Audit Responses Table */}

      <div className="audit-table">

        <h2>Audit Responses</h2>

        <table>

          <thead>

            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Department</th>
              <th>Auditor</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {audits.map((audit, index) => (

              <tr key={index}>

                <td>{audit.title}</td>
                <td>{audit.type}</td>
                <td>{audit.department}</td>
                <td>{audit.auditor}</td>
                <td>{audit.status}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default AuditForm;