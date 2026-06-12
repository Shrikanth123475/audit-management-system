import { useEffect, useState } from "react";
import axios from "axios";

function Assessments() {

  const [assessments, setAssessments] =
    useState([]);

  const [selectedAssessment, setSelectedAssessment] =
    useState(null);

  const [fields, setFields] =
    useState([]);

  const [responses, setResponses] =
    useState({});

  useEffect(() => {

    fetchAssessments();

  }, []);

  const fetchAssessments = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/assessments"
      );

      setAssessments(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  const openAssessment = async (id) => {

    try {

      const res = await axios.get(
        `http://localhost:5000/api/assessments/${id}/form`
      );

      setSelectedAssessment(
        res.data.assessment
      );

      setFields(
        res.data.fields
      );

      setResponses({});

    } catch (error) {

      console.log(error);

    }

  };

  const handleChange = (
    fieldId,
    value
  ) => {

    setResponses((prev) => ({
      ...prev,
      [fieldId]: value
    }));

  };

  const saveResponses = async () => {

    try {

      const formattedResponses =
        Object.entries(responses).map(
          ([fieldId, value]) => ({

            field_id:
              Number(fieldId),

            response_value:
              value,

            remarks:
              ""

          })
        );

      const payload = {

        assessment_id:
          selectedAssessment.id,

        responses:
          formattedResponses

      };

      const res = await axios.post(
        "http://localhost:5000/api/assessment-responses",
        payload
      );

      alert(
        res.data.message
      );

    } catch (error) {

      console.log(error);

      alert(
        "Error saving responses"
      );

    }

  };

  return (

    <div className="container mt-4">

      <h2>Assessments</h2>

      <table className="table table-bordered">

        <thead>

          <tr>

            <th>ID</th>

            <th>Assessment Name</th>

            <th>Template</th>

            <th>Status</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {assessments.map((item) => (

            <tr key={item.id}>

              <td>{item.id}</td>

              <td>{item.assessment_name}</td>

              <td>{item.template_name}</td>

              <td>{item.status}</td>

              <td>

                <button
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    openAssessment(item.id)
                  }
                >
                  Open
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {selectedAssessment && (

        <div className="mt-4">

          <h3>
            {selectedAssessment.assessment_name}
          </h3>

          {fields.map((field) => (

            <div
              key={field.id}
              className="mb-3"
            >

              <label
                className="form-label"
              >
                {field.field_label}
              </label>

              <input
                type="text"
                className="form-control"
                value={
                  responses[field.id] || ""
                }
                onChange={(e) =>
                  handleChange(
                    field.id,
                    e.target.value
                  )
                }
              />

            </div>

          ))}

          <pre className="mt-3">

            {JSON.stringify(
              responses,
              null,
              2
            )}

          </pre>

          <button
            className="btn btn-success mt-3"
            onClick={saveResponses}
          >
            Save Responses
          </button>

        </div>

      )}

    </div>

  );

}

export default Assessments;