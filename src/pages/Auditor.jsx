import { useEffect, useState } from "react";
import axios from "axios";

function Auditor() {

  const [auditorName, setAuditorName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [department, setDepartment] =
    useState("");

  const [qualification, setQualification] =
    useState("");

  const [auditors, setAuditors] =
    useState([]);

  const [departments, setDepartments] =
    useState([]);

  const fetchAuditors = () => {

    axios

      .get("http://localhost:5000/auditors")

      .then((res) => {

        setAuditors(res.data);

      })

      .catch((err) => {

        console.log(err);

      });

  };

  const fetchDepartments = () => {

    axios

      .get("http://localhost:5000/departments")

      .then((res) => {

        setDepartments(res.data);

      })

      .catch((err) => {

        console.log(err);

      });

  };

  useEffect(() => {

    fetchAuditors();

    fetchDepartments();

  }, []);

  const addAuditor = () => {

    axios

      .post(
        "http://localhost:5000/auditors",
        {

          auditor_name:
            auditorName,

          email,

          department,

          qualification

        }
      )

      .then(() => {

        alert(
          "Auditor Added Successfully"
        );

        setAuditorName("");

        setEmail("");

        setDepartment("");

        setQualification("");

        fetchAuditors();

      })

      .catch((err) => {

        console.log(err);

      });

  };

  const deleteAuditor = (id) => {

    axios

      .delete(
        `http://localhost:5000/auditors/${id}`
      )

      .then(() => {

        fetchAuditors();

      })

      .catch((err) => {

        console.log(err);

      });

  };

  return (

    <div style={{ padding: "40px" }}>

      <h1>
        Auditor Master
      </h1>

      <input

        type="text"

        placeholder="Auditor Name"

        value={auditorName}

        onChange={(e) =>
          setAuditorName(
            e.target.value
          )
        }

      />

      <br /><br />

      <input

        type="email"

        placeholder="Email"

        value={email}

        onChange={(e) =>
          setEmail(
            e.target.value
          )
        }

      />

      <br /><br />

      <select

        value={department}

        onChange={(e) =>
          setDepartment(
            e.target.value
          )
        }

      >

        <option value="">
          Select Department
        </option>

        {

          departments.map(
            (dept) => (

              <option

                key={dept.id}

                value={
                  dept.department_name
                }

              >

                {
                  dept.department_name
                }

              </option>

            )
          )

        }

      </select>

      <br /><br />

      <input

        type="text"

        placeholder="Qualification"

        value={qualification}

        onChange={(e) =>
          setQualification(
            e.target.value
          )
        }

      />

      <br /><br />

      <button
        onClick={addAuditor}
      >

        Add Auditor

      </button>

      <hr />

      <h2>
        Auditor List
      </h2>

      <table border="1">

        <thead>

          <tr>

            <th>ID</th>

            <th>Name</th>

            <th>Email</th>

            <th>Department</th>

            <th>Qualification</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {

            auditors.map(
              (auditor) => (

                <tr key={auditor.id}>

                  <td>
                    {auditor.id}
                  </td>

                  <td>
                    {auditor.auditor_name}
                  </td>

                  <td>
                    {auditor.email}
                  </td>

                  <td>
                    {auditor.department}
                  </td>

                  <td>
                    {auditor.qualification}
                  </td>

                  <td>

                    <button

                      onClick={() =>
                        deleteAuditor(
                          auditor.id
                        )
                      }

                    >

                      Delete

                    </button>

                  </td>

                </tr>

              )
            )

          }

        </tbody>

      </table>

    </div>

  );

}

export default Auditor;