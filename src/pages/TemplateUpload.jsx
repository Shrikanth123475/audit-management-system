import { useState, useEffect } from "react";
import axios from "axios";

function TemplateUpload() {

  const [templates, setTemplates] =
    useState([]);

  const [selectedTemplate, setSelectedTemplate] =
    useState("");

  const [file, setFile] =
    useState(null);

  useEffect(() => {

    axios

      .get(
        "http://localhost:5000/template-master"
      )

      .then((res) => {

        console.log(
          "Templates Loaded:",
          res.data
        );

        setTemplates(
          res.data
        );
console.log(
  "Template Count:",
  res.data.length
);
      })

      .catch((err) => {

        console.log(
          "Template Load Error:",
          err
        );

      });

  }, []);

  const handleUpload = async () => {

    if (!selectedTemplate) {

      alert(
        "Please Select Template"
      );

      return;

    }

    if (!file) {

      alert(
        "Please Select File"
      );

      return;

    }

    try {

      const formData =
        new FormData();

      formData.append(
        "file",
        file
      );

      const res =
        await axios.post(

          "http://localhost:5000/upload-file",

          formData,

          {

            headers: {

              "Content-Type":
                "multipart/form-data"

            }

          }

        );

   console.log(
  "Upload Response:",
  res.data
);

alert(
  res.data.message
);

    } catch (error) {

      console.log(error);

      alert(
        "Upload Failed"
      );

    }

  };

  return (

    <div style={{ padding: "30px" }}>

      <h1>
        Template Upload
      </h1>

      <h3>
        Templates Count:
        {templates.length}
      </h3>

      <br />

      <label>
        Select Template
      </label>

      <br />

      <select

        style={{
          width: "300px",
          padding: "8px"
        }}

        value={selectedTemplate}

        onChange={(e) =>
          setSelectedTemplate(
            e.target.value
          )
        }

      >

        <option value="">
          Select Template
        </option>

        {

          templates.map(

            (template) => (

              <option
                key={template.id}
                value={template.id}
              >

                {
                  template.template_name
                }

              </option>

            )

          )

        }

      </select>

      <br />
      <br />

      <input

        type="file"

        accept="
          .xlsx,
          .xls,
          .pdf,
          .docx,
          .csv
        "

        onChange={(e) =>
          setFile(
            e.target.files[0]
          )
        }

      />

      <br />
      <br />

      <button
        onClick={handleUpload}
      >
        Upload Template
      </button>

    </div>

  );

}

export default TemplateUpload;