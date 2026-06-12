import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
function TemplateMaster() {

  const [templates, setTemplates] =
    useState([]);

  const [formData, setFormData] =
    useState({

      template_name: "",

      template_type: "",

      version: "",

      description: "",

      status: "Active"

    });

  const fetchTemplates = () => {

    axios

      .get(
        "http://localhost:5000/template-master"
      )

      .then((res) => {

        setTemplates(
          res.data
        );

      });

  };

  useEffect(() => {

    fetchTemplates();

  }, []);

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value

    });

  };

  const handleSubmit = () => {

    axios

      .post(

        "http://localhost:5000/template-master",

        formData

      )

      .then(() => {

        fetchTemplates();

        setFormData({

          template_name: "",

          template_type: "",

          version: "",

          description: "",

          status: "Active"

        });

      });

  };

  const deleteTemplate = (id) => {

    axios

      .delete(

        `http://localhost:5000/template-master/${id}`

      )

      .then(() => {

        fetchTemplates();

      });

  };

  return (

    <div style={{ padding: "20px" }}>

      <h1>
        Template Master
      </h1>

      <input
        type="text"
        name="template_name"
        placeholder="Template Name"
        value={formData.template_name}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="template_type"
        placeholder="Template Type"
        value={formData.template_type}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="version"
        placeholder="Version"
        value={formData.version}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />

      <br /><br />

      <button
        onClick={handleSubmit}
      >
        Add Template
      </button>

      <hr />

      <table
        border="1"
        cellPadding="10"
      >

        <thead>

          <tr>

            <th>ID</th>

            <th>Name</th>

            <th>Type</th>

            <th>Version</th>

            <th>Status</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {

            templates.map(

              (template) => (

                <tr key={template.id}>

                  <td>
                    {template.id}
                  </td>

                  <td>
                    {template.template_name}
                  </td>

                  <td>
                    {template.template_type}
                  </td>

                  <td>
                    {template.version}
                  </td>

                  <td>
                    {template.status}
                  </td>

                  <td>

  <Link
    to={`/template-fields/${template.id}`}
  >
    Manage Fields
  </Link>

  <br />
  <br />

  <button

    onClick={() =>
      deleteTemplate(
        template.id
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

export default TemplateMaster;