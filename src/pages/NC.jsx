import { useState } from "react";
import "../styles/NC.css";
import axios from "axios";
function NC({ ncList, setNcList }) {

  const [ncData, setNcData] = useState({
    title: "",
    type: "",
    department: "",
    rootCause: "",
    status: "",
    action: ""
  });

  const handleChange = (e) => {

    setNcData({
      ...ncData,
      [e.target.name]: e.target.value
    });
  };

const handleSubmit = (e) => {

  e.preventDefault();

  axios.post(
    "http://localhost:5000/nc",
    ncData
  )

  .then((res) => {

    console.log(res.data);

    alert("NC Stored In Database Successfully!");

  })

  .catch((err) => {

    console.log(err);

  });

};
  return (

    <div className="nc-container">

      <h1>NC Management</h1>

      <form
        className="nc-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          name="title"
          placeholder="NC Title"
          value={ncData.title}
          onChange={handleChange}
        />

        <select
          name="type"
          value={ncData.type}
          onChange={handleChange}
        >
          <option value="">Select NC Type</option>
          <option>Major NC</option>
          <option>Minor NC</option>
          <option>OFI</option>
        </select>

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={ncData.department}
          onChange={handleChange}
        />

        <textarea
          name="rootCause"
          placeholder="Root Cause Analysis"
          rows="4"
          value={ncData.rootCause}
          onChange={handleChange}
        ></textarea>

        <select
          name="status"
          value={ncData.status}
          onChange={handleChange}
        >
          <option value="">Select Status</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Closed</option>
        </select>

        <textarea
          name="action"
          placeholder="Corrective Action"
          rows="4"
          value={ncData.action}
          onChange={handleChange}
        ></textarea>

        <button type="submit">
          Create NC
        </button>

      </form>
<div className="nc-table">

  <h2>NC Responses</h2>

  <table>

    <thead>

      <tr>
        <th>NC Title</th>
        <th>Type</th>
        <th>Department</th>
        <th>Status</th>
      </tr>

    </thead>

    <tbody>

      {ncList.map((nc, index) => (

        <tr key={index}>

          <td>{nc.title}</td>
          <td>{nc.type}</td>
          <td>{nc.department}</td>
          <td>{nc.status}</td>

        </tr>

      ))}

    </tbody>

  </table>

</div>
    </div>

  );
}

export default NC;