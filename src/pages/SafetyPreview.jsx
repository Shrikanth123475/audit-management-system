import { useEffect, useState } from "react";
import axios from "axios";

function SafetyPreview() {

  const [templateData, setTemplateData] =
    useState([]);

  const [fileName, setFileName] =
    useState("");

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

          setFileName(
            latestFile.file_name
          );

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

    <div
      style={{
        padding: "20px"
      }}
    >

      <h1>
        Safety Preview
      </h1>

      <p>

        <strong>
          Uploaded Template:
        </strong>

        {" "}

        {fileName || "No Template"}

      </p>

      {

        templateData.length > 0 ? (

          <table
            border="1"
            cellPadding="8"
            style={{
              borderCollapse: "collapse",
              width: "100%",
              marginTop: "20px"
            }}
          >

            <thead>

              <tr>

                {

                  Object.keys(
                    templateData[0]
                  ).map(

                    (column) => (

                      <th
                        key={column}
                      >

                        {column}

                      </th>

                    )

                  )

                }

              </tr>

            </thead>

            <tbody>

              {

                templateData.map(

                  (
                    row,
                    index
                  ) => (

                    <tr
                      key={index}
                    >

                      {

                        Object.values(
                          row
                        ).map(

                          (
                            value,
                            i
                          ) => (

                            <td
                              key={i}
                            >

                              {
                                String(
                                  value
                                )
                              }

                            </td>

                          )

                        )

                      }

                    </tr>

                  )

                )

              }

            </tbody>

          </table>

        ) : (

          <p>

            No Template Uploaded

          </p>

        )

      }

    </div>

  );

}

export default SafetyPreview;