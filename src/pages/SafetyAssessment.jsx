import { useEffect, useState } from "react";
import axios from "axios";

function SafetyAssessment() {

  const [templateData, setTemplateData] =
    useState([]);

  useEffect(() => {

    axios

      .get(
        "http://localhost:5000/uploaded-files"
      )

      .then((res) => {

        const latestFile =
          res.data[0];

        if (
          latestFile &&
          latestFile.uploaded_data
        ) {

          setTemplateData(
            latestFile.uploaded_data
          );

        }

      })

      .catch((err) => {

        console.log(err);

      });

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h1>
        Safety Assessment
      </h1>

      {

        templateData.map(

          (row, index) => (

            <div
              key={index}
              style={{
                border: "1px solid gray",
                padding: "15px",
                marginBottom: "15px"
              }}
            >

              <h3>

                Question {index + 1}

              </h3>

              <p>

                {

                  row.Question ||

                  row.question ||

                  JSON.stringify(row)

                }

              </p>

              <label>

                Response

              </label>

              <br />

              <select>

                <option>
                  Yes
                </option>

                <option>
                  No
                </option>

              </select>

              <br />
              <br />

              <label>

                Remarks

              </label>

              <br />

              <textarea
                rows="3"
                cols="50"
              />

            </div>

          )

        )

      }

      <button>

        Submit Assessment

      </button>

    </div>

  );

}

export default SafetyAssessment;