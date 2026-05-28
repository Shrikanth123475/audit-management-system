import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { useState, useEffect } from "react";

import axios from "axios";

import Dashboard from "./pages/Dashboard";
import AuditForm from "./pages/AuditForm";
import Checklist from "./pages/Checklist";
import NC from "./pages/NC";
import CAPA from "./pages/CAPA";
import Reports from "./pages/Reports";
import UploadFile from "./pages/UploadFile";

function App() {

  const [audits, setAudits] =
    useState([]);

  const [ncList, setNcList] =
    useState([]);

  const [capaList, setCapaList] =
    useState([]);

  useEffect(() => {

    axios

      .get(
        "http://localhost:5000/audits"
      )

      .then((res) => {

        setAudits(res.data);

      })

      .catch((err) => {

        console.log(err);

      });

  }, []);

  return (

    <BrowserRouter>

      <Routes>

        <Route

          path="/"

          element={
            <Dashboard
              audits={audits}
            />
          }

        />

        <Route

          path="/audit-form"

          element={

            <AuditForm

              audits={audits}

              setAudits={setAudits}

            />

          }

        />

        <Route

          path="/upload-file"

          element={<UploadFile />}

        />

        <Route

          path="/checklist"

          element={<Checklist />}

        />

        <Route

          path="/nc"

          element={

            <NC

              ncList={ncList}

              setNcList={setNcList}

            />

          }

        />

        <Route

          path="/capa"

          element={

            <CAPA

              capaList={capaList}

              setCapaList={setCapaList}

            />

          }

        />

        <Route

          path="/reports"

          element={<Reports />}

        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;