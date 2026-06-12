import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { useState, useEffect } from "react";

import axios from "axios";
import Department from "./pages/Department";
import Dashboard from "./pages/Dashboard";
import AuditForm from "./pages/AuditForm";
import Checklist from "./pages/Checklist";
import NC from "./pages/NC";
import CAPA from "./pages/CAPA";
import Reports from "./pages/Reports";
import UploadFile from "./pages/UploadFile";
import AuditProgramme from "./pages/AuditProgramme";
import AuditPlan from "./pages/AuditPlan";
import AuditReport from "./pages/AuditReport";
import Closure from "./pages/Closure";
import CompetencySkillMatrix from "./pages/CompetencySkillMatrix";
import RiskManagement from "./pages/RiskManagement";
import InternalExternalIssues from "./pages/InternalExternalIssues";
import SafetyPlan from "./pages/SafetyPlan";
import SafetyReport from "./pages/SafetyReport";
import SafetyStatus from "./pages/SafetyStatus";
import SafetyStatistics from "./pages/SafetyStatistics";
import SafetyWalkTalk from "./pages/SafetyWalkTalk";
import TemplateMaster from "./pages/TemplateMaster";
import ChecklistLibrary from "./pages/ChecklistLibrary";
import TemplateFields from "./pages/TemplateFields";
import TemplateUpload from "./pages/TemplateUpload";
import TemplatePreview from "./pages/TemplatePreview";
import Assessments from "./pages/Assessments";
import SafetyPreview from "./pages/SafetyPreview";
import SafetyAssessment from "./pages/SafetyAssessment";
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
<Route
  path="/departments"
  element={<Department />}
/>
<Route
  path="/audit-programme"
  element={<AuditProgramme />}
/>

<Route
  path="/audit-plan"
  element={<AuditPlan />}
/>
<Route
  path="/assessments"
  element={<Assessments />}
/>
<Route
  path="/audit-report"
  element={<AuditReport />}
/>

<Route
  path="/closure"
  element={<Closure />}
/>
<Route
  path="/competency-skill-matrix"
  element={<CompetencySkillMatrix />}
/>

<Route
  path="/risk-management"
  element={<RiskManagement />}
/>

<Route
  path="/internal-external-issues"
  element={<InternalExternalIssues />}
/>


<Route path="/safety-plan" element={<SafetyPlan />} />

<Route path="/safety-report" element={<SafetyReport />} />
<Route
  path="/safety-preview"
  element={<SafetyPreview />}
/>
<Route path="/safety-status" element={<SafetyStatus />} />

<Route path="/safety-statistics" element={<SafetyStatistics />} />
<Route
  path="/safety-walk-talk"
  element={<SafetyWalkTalk />}
/>
  <Route
  path="/template-master"
  element={<TemplateMaster />}
/>

<Route
  path="/checklist-library"
  element={<ChecklistLibrary />}
/>
<Route
  path="/template-fields/:templateId"
  element={<TemplateFields />}
/>
<Route
  path="/template-upload"
  element={<TemplateUpload />}
/>
<Route
  path="/template-preview"
  element={<TemplatePreview />}
/>
<Route
  path="/safety-assessment"
  element={<SafetyAssessment />}
/>
      </Routes>

    </BrowserRouter>

  );

}

export default App;