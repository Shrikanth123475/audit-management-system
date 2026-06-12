import { useEffect, useState } from "react";
import axios from "axios";

function Department() {

  const [departmentName, setDepartmentName] =
    useState("");

  const [departmentHead, setDepartmentHead] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [departments, setDepartments] =
    useState([]);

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

    fetchDepartments();

  }, []);

  const addDepartment = () => {

    axios

      .post(
        "http://localhost:5000/departments",
        {

          department_name:
            departmentName,

          department_head:
            departmentHead,

          description

        }
      )

      .then(() => {

        alert(
          "Department Added Successfully"
        );

        setDepartmentName("");

        setDepartmentHead("");

        setDescription("");

        fetchDepartments();

      })

      .catch((err) => {

        console.log(err);

      });

  };

  const deleteDepartment = (id) => {

    axios

      .delete(
        `http://localhost:5000/departments/${id}`
      )

      .then(() => {

        fetchDepartments();

      })

      .catch((err) => {

        console.log(err);

      });

  };

  return (

    <div style={{ padding: "40px" }}>

      <h1>
        Department Master
      </h1>

      <input

        type="text"

        placeholder="Department Name"

        value={departmentName}

        onChange={(e) =>
          setDepartmentName(
            e.target.value
          )
        }

      />

      <br />
      <br />

      <input

        type="text"

        placeholder="Department Head"

        value={departmentHead}

        onChange={(e) =>
          setDepartmentHead(
            e.target.value
          )
        }

      />

      <br />
      <br />

      <textarea

        placeholder="Description"

        value={description}

        onChange={(e) =>
          setDescription(
            e.target.value
          )
        }

      />

      <br />
      <br />

      <button
        onClick={addDepartment}
      >
        Add Department
      </button>

      <hr />

      <h2>
        Department List
      </h2>

      <table border="1">

        <thead>

          <tr>

            <th>ID</th>

            <th>Name</th>

            <th>Head</th>

            <th>Description</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {

            departments.map(
              (dept) => (

                <tr key={dept.id}>

                  <td>
                    {dept.id}
                  </td>

                  <td>
                    {dept.department_name}
                  </td>

                  <td>
                    {dept.department_head}
                  </td>

                  <td>
                    {dept.description}
                  </td>

                  <td>

                    <button

                      onClick={() =>
                        deleteDepartment(
                          dept.id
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

export default Department;