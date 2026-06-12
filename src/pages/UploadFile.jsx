import { useState } from "react";

import axios from "axios";

function UploadFile() {

  const [file, setFile] =
    useState(null);

  const [message, setMessage] =
    useState("");

  const handleFileChange = (e) => {

    setFile(e.target.files[0]);

  };

  const handleUpload = () => {

    if (!file) {

      alert("Please Select File");

      return;

    }

    const formData =
      new FormData();

    formData.append(
      "file",
      file
    );

    axios.post(

      "http://localhost:5000/upload-file",

      formData,

      {

        headers: {

          "Content-Type":
            "multipart/form-data"

        }

      }

    )

    .then((res) => {

      setMessage(res.data);

      alert(
        "File Uploaded Successfully 🚀"
      );

    })

    .catch((err) => {

      console.log(err);

      alert(
        "File Upload Failed"
      );

    });

  };

  return (

    <div style={{ padding: "40px" }}>

      <h1>
        Upload Audit File
      </h1>

      <input

        type="file"

        accept="

          .xlsx,
          .xls,
          .pdf,
          .docx,
          .csv

        "

        onChange={handleFileChange}

      />

      <br />
      <br />

      <button
        onClick={handleUpload}
      >

        Upload File

      </button>

      <br />
      <br />

      <h3>
        {message}
      </h3>

    </div>

  );

}
// test

export default UploadFile;