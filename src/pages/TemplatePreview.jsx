import { useEffect, useState } from "react";
import axios from "axios";

function TemplatePreview() {

  const [files, setFiles] =
    useState([]);

  const [selectedFile, setSelectedFile] =
    useState(null);

  const [selectedRow, setSelectedRow] =
    useState(null);

  const [remarks, setRemarks] =
  useState("");
  const [rating, setRating] =
  useState("");

const [observation, setObservation] =
  useState("");
  const viewFile = async (id) => {

    try {

      const res =
        await axios.get(
          `http://localhost:5000/uploaded-files/${id}`
        );

      setSelectedFile(
        res.data
      );

      setSelectedRow(
        null
      );

    }

    catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    axios

      .get(
        "http://localhost:5000/uploaded-files"
      )

      .then((res) => {

        setFiles(
          res.data
        );

      })

      .catch((err) => {

        console.log(err);

      });

  }, []);

  const totalRecords =

    selectedFile?.uploaded_data

      ? selectedFile.uploaded_data.length

      : 0;

  const uniqueCategories =

    selectedFile?.uploaded_data

      ? new Set(

          selectedFile.uploaded_data.map(

            item => item.Category

          )

        ).size

      : 0;

  const uniqueSuppliers =

    selectedFile?.uploaded_data

      ? new Set(

          selectedFile.uploaded_data

            .map(

              item =>
                item["Approved Supplier"]

            )

            .filter(Boolean)

        ).size

      : 0;

  const uniqueBuyers =

    selectedFile?.uploaded_data

      ? new Set(

          selectedFile.uploaded_data.map(

            item =>
              item["Responsible Buyer"]

          )

        ).size

      : 0;

  if (files.length === 0) {

    return (

      <div style={{ padding: "30px" }}>

        <h1>
          Uploaded Files
        </h1>

        <p>
          No Uploaded Files Found
        </p>

      </div>

    );

  }

  return (

    <div style={{ padding: "30px" }}>

      <h1>
        Uploaded Files
      </h1>

      <h3>

        Selected File:

        {

          selectedFile

            ? selectedFile.file_name

            : "None"

        }

      </h3>

      <br />

      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          width: "100%"
        }}
      >

        <thead>

          <tr>

            <th>ID</th>

            <th>File Name</th>

            <th>Category</th>

            <th>Uploaded At</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {

            files.map((file) => (

              <tr key={file.id}>

                <td>
                  {file.id}
                </td>

                <td>
                  {file.file_name}
                </td>

                <td>
                  {file.file_category}
                </td>

                <td>

                  {

                    new Date(
                      file.uploaded_at
                    ).toLocaleString()

                  }

                </td>

                <td>

                  <button
                    onClick={() =>
                      viewFile(file.id)
                    }
                  >

                    View

                  </button>

                </td>

              </tr>

            ))

          }

        </tbody>

      </table>

      {

        selectedFile && (

          <div
            style={{
              marginTop: "30px",
              border: "1px solid black",
              padding: "20px"
            }}
          >

            <h2>
              Dataset Analytics
            </h2>

            <div
              style={{
                display: "flex",
                gap: "20px",
                marginTop: "20px",
                marginBottom: "20px"
              }}
            >

              <div
                style={{
                  border: "1px solid gray",
                  padding: "15px",
                  minWidth: "150px"
                }}
              >

                <h4>
                  Total Records
                </h4>

                <h2>
                  {totalRecords}
                </h2>

              </div>

              <div
                style={{
                  border: "1px solid gray",
                  padding: "15px",
                  minWidth: "150px"
                }}
              >

                <h4>
                  Categories
                </h4>

                <h2>
                  {uniqueCategories}
                </h2>

              </div>

              <div
                style={{
                  border: "1px solid gray",
                  padding: "15px",
                  minWidth: "150px"
                }}
              >

                <h4>
                  Suppliers
                </h4>

                <h2>
                  {uniqueSuppliers}
                </h2>

              </div>

              <div
                style={{
                  border: "1px solid gray",
                  padding: "15px",
                  minWidth: "150px"
                }}
              >

                <h4>
                  Buyers
                </h4>

                <h2>
                  {uniqueBuyers}
                </h2>

              </div>

            </div>

            <h2>
              File Preview
            </h2>

            <p>

              <strong>
                File Name:
              </strong>

              {" "}

              {selectedFile.file_name}

            </p>

            <p>

              <strong>
                Category:
              </strong>

              {" "}

              {selectedFile.file_category}

            </p>

            {

              selectedFile.uploaded_data &&
              selectedFile.uploaded_data.length > 0 && (

                <>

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

                            selectedFile
                              .uploaded_data[0]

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

                        selectedFile
                          .uploaded_data

                          .map(

                            (
                              row,
                              index
                            ) => (

                             <tr
  key={index}
  onClick={() => {

    setSelectedRow(
      row
    );

  }}
  style={{
    cursor: "pointer"
  }}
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
<input
  type="text"
  value={value}
  readOnly
  style={{
    width: "300px"
  }}
/>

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

                  

  {

  selectedRow && (

    <div
      style={{
        marginTop: "30px",
        border: "1px solid gray",
        padding: "20px"
      }}
    >

      <h2>
        Safety Assessment
      </h2>

      <p>

        <strong>

          Topic

        </strong>

      </p>

      <p>

        {

          selectedRow["__EMPTY_2"]

            || "N/A"

        }

      </p>

      <hr />

      <p>

        <strong>

          Guidance

        </strong>

      </p>

      <p>

        {

          selectedRow["__EMPTY_3"]

            || "N/A"

        }

      </p>

      <hr />

      <h3>

        Assessment Result

      </h3>

      <select

        value={rating}

        onChange={(e) =>

          setRating(
            e.target.value
          )

        }

      >

        <option value="">
          Select One
        </option>

        <option>
          Needs Significant Improvement
        </option>

        <option>
          Opportunity For Improvement
        </option>

        <option>
          Well Done
        </option>

      </select>

      <hr />

      <h3>

        Observation

      </h3>

      <textarea

        rows="5"

        cols="70"

        value={observation}

        onChange={(e) =>

          setObservation(
            e.target.value
          )

        }

      />

      <hr />

      <h3>

        Remarks

      </h3>

      <textarea

        rows="4"

        cols="70"

        value={remarks}

        onChange={(e) =>

          setRemarks(
            e.target.value
          )

        }

      />

      <br />
      <br />

      <button

  onClick={() => {

    axios.post(

      "http://localhost:5000/save-assessment",

      {

        topic:
          selectedRow["__EMPTY_2"],

        guidance:
          selectedRow["__EMPTY_3"],

        rating,

        observation,

        remarks

      }

    )

    .then(() => {

      alert(
        "Assessment Saved Successfully"
      );

    })

    .catch((err) => {

      console.log(err);

      alert(
        "Failed To Save Assessment"
      );

    });

  }}

>

  Save Assessment

</button>
    </div>

    )

}

</>

)

}

</div>

)

}

</div>

);

}

export default TemplatePreview;

