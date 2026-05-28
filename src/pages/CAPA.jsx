import { useState } from "react";
import "../styles/CAPA.css";
import axios from "axios";
function CAPA({ capaList, setCapaList }) {

  const [capaData, setCapaData] = useState({
    title: "",
    relatedNC: "",
    assignedTo: "",
    dueDate: "",
    actionPlan: "",
    status: ""
  });

  const handleChange = (e) => {

    setCapaData({
      ...capaData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    axios.post("http://localhost:5000/capa", capaData)
      .then((response) => {
        console.log(response.data);
        setCapaList([...capaList, capaData]);
      })
      .catch((error) => {
        console.error("Error creating CAPA:", error);
      });

    console.log(capaData);

    alert("CAPA Created Successfully!");
  };

  return (

    <div className="capa-container">

      <h1>CAPA Management</h1>

      <form
        className="capa-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          name="title"
          placeholder="CAPA Title"
          value={capaData.title}
          onChange={handleChange}
        />

        <input
          type="text"
          name="relatedNC"
          placeholder="Related NC"
          value={capaData.relatedNC}
          onChange={handleChange}
        />

        <input
          type="text"
          name="assignedTo"
          placeholder="Assigned To"
          value={capaData.assignedTo}
          onChange={handleChange}
        />

        <input
          type="date"
          name="dueDate"
          value={capaData.dueDate}
          onChange={handleChange}
        />

        <textarea
          name="actionPlan"
          placeholder="Corrective / Preventive Action Plan"
          rows="4"
          value={capaData.actionPlan}
          onChange={handleChange}
        ></textarea>

        <select
          name="status"
          value={capaData.status}
          onChange={handleChange}
        >

          <option value="">
            Select Status
          </option>

          <option>Open</option>
          <option>In Progress</option>
          <option>Completed</option>
          <option>Closed</option>

        </select>

        <button type="submit">
          Create CAPA
        </button>

      </form>

      {/* CAPA Responses Table */}

      <div className="capa-table">

        <h2>CAPA Responses</h2>

        <table>

          <thead>

            <tr>
              <th>CAPA Title</th>
              <th>Related NC</th>
              <th>Assigned To</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {capaList.map((capa, index) => (

              <tr key={index}>

                <td>{capa.title}</td>
                <td>{capa.relatedNC}</td>
                <td>{capa.assignedTo}</td>
                <td>{capa.status}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default CAPA;