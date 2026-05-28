import { useState } from "react";
import "../styles/Checklist.css";
import axios from "axios";
function Checklist() {

  const checklistQuestions = [
    "Are documents maintained properly?",
    "Is SOP followed correctly?",
    "Are records updated regularly?",
    "Is safety equipment available?",
    "Are employees trained?"
  ];

  const [responses, setResponses] = useState({});

  const handleResponse = (question, answer) => {

    setResponses({
      ...responses,
      [question]: answer,
    });
  };

const handleSubmit = () => {

  const checklistArray = Object.entries(responses);

  checklistArray.forEach(([question, answer]) => {

    axios.post(
      "http://localhost:5000/checklist",
      {
        question: question,
        response: answer,
        remarks: "No Remarks"
      }
    )

    .then((res) => {

      console.log(res.data);

    })

    .catch((err) => {

      console.log(err);

    });

  });

  alert("Checklist Sent To Database Successfully!");

};

  return (

    <div className="checklist-container">

      <h1>Audit Checklist</h1>

      <div className="checklist-box">

        {checklistQuestions.map((question, index) => (

          <div
            className="question-card"
            key={index}
          >

            <h3>{question}</h3>

            <div className="options">

              <label>

                <input
                  type="radio"
                  name={`question-${index}`}
                  onChange={() =>
                    handleResponse(question, "Yes")
                  }
                />

                Yes

              </label>

              <label>

                <input
                  type="radio"
                  name={`question-${index}`}
                  onChange={() =>
                    handleResponse(question, "No")
                  }
                />

                No

              </label>

            </div>

            <textarea
              placeholder="Remarks"
              rows="3"
            ></textarea>

          </div>

        ))}

        <button onClick={handleSubmit}>
          Submit Checklist
        </button>

      </div>

      {/* Checklist Response Table */}

      <div className="response-table">

        <h2>Checklist Responses</h2>

        <table>

          <thead>

            <tr>
              <th>Question</th>
              <th>Response</th>
            </tr>

          </thead>

          <tbody>

            {Object.entries(responses).map(
              ([question, answer], index) => (

                <tr key={index}>

                  <td>{question}</td>

                  <td>{answer}</td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default Checklist;