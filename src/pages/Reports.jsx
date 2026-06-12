import { useEffect, useState } from "react";

import axios from "axios";
import jsPDF from "jspdf";

import html2canvas from "html2canvas";
import {

  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  LineChart,
  Line,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  FunnelChart,
  Funnel,
  LabelList,
  Treemap

} from "recharts";

function Reports() {
const downloadPDF = () => {

  const input =

    document.getElementById(
      "report-section"
    );

  html2canvas(

    input,

    {
      scale: 2
    }

  ).then((canvas) => {

    const imgData =

      canvas.toDataURL(
        "image/png"
      );

    const pdf =

      new jsPDF(
        "p",
        "mm",
        "a4"
      );

    const pdfWidth =

      210;

    const pdfHeight =

      297;

    const imgWidth =
      pdfWidth;

    const imgHeight =

      (
        canvas.height *
        imgWidth
      ) / canvas.width;

    let heightLeft =
      imgHeight;

    let position = 0;

    pdf.addImage(

      imgData,

      "PNG",

      0,

      position,

      imgWidth,

      imgHeight

    );

    heightLeft -=
      pdfHeight;

    while (
      heightLeft > 0
    ) {

      position =

        heightLeft -
        imgHeight;

      pdf.addPage();

      pdf.addImage(

        imgData,

        "PNG",

        0,

        position,

        imgWidth,

        imgHeight

      );

      heightLeft -=
        pdfHeight;

    }

    pdf.save(
      "Audit_Report.pdf"
    );

  });

};
  const [files, setFiles] =
    useState([]);

  const COLORS = [

    "#2563eb",
    "#dc2626",
    "#16a34a",
    "#f59e0b",
    "#7c3aed"

  ];

  useEffect(() => {

    axios
      .get(
        "http://localhost:5000/uploaded-files"
      )

      .then((res) => {

        setFiles(res.data);

      })

      .catch((err) => {

        console.log(err);

      });

  }, []);

return (

  <div>


    <div

      id="report-section"

      style={{ padding: "40px" }}

    >

      <h1>
        Reports & Analytics
      </h1>

      {

  files
  .slice(0, 1)
  .map((file, index) => {

          if (!file.uploaded_data) {

            return null;

          }

          const parsedData =
            file.uploaded_data;

          const isArrayData =
            Array.isArray(parsedData);

          const firstRow =

            isArrayData

              ? parsedData[0] || {}

              : {};

          const columns =
            Object.keys(firstRow);

          /* =========================
             CHECKLIST ANALYTICS
          ========================= */

          const totalQuestions =
            parsedData.length;

          const yesCount =

            JSON.stringify(parsedData)

              .toLowerCase()

              .match(/yes/g)?.length || 0;

          const noCount =

            JSON.stringify(parsedData)

              .toLowerCase()

              .match(/no/g)?.length || 0;

          const naCount =

            JSON.stringify(parsedData)

              .toLowerCase()

              .match(/n\/a/g)?.length || 0;

          const checklistChartData = [

            {
              name: "Yes",
              value: yesCount
            },

            {
              name: "No",
              value: noCount
            },

            {
              name: "N/A",
              value: naCount
            }

          ];

          /* =========================
             SMART TEXT ANALYTICS
          ========================= */

          const rawText =

            parsedData.pdfText ||

            parsedData.docText ||

            "";

          const lowerText =
            rawText.toLowerCase();

          const highRiskMatches =

            lowerText.match(
              /high risk/g
            ) || [];

          const openMatches =

            lowerText.match(
              /open/g
            ) || [];

          const capaMatches =

            lowerText.match(
              /capa/g
            ) || [];

          const smartTextAnalytics = {

            highRiskCount:
              highRiskMatches.length,

            openCount:
              openMatches.length,

            capaCount:
              capaMatches.length

          };

          /* =========================
             STATUS ANALYTICS
          ========================= */

          const statusColumn =
            columns.find(

              (col) =>

                col
                  .toLowerCase()
                  .includes("status")

            );

          let chartData = [];

          if (
            statusColumn &&
            isArrayData
          ) {

            const counts = {};

            parsedData.forEach((row) => {

              const value =
                row[statusColumn];

              counts[value] =
                (counts[value] || 0) + 1;

            });

            chartData =

              Object.keys(counts).map(
                (key) => ({

                  name: key,

                  value:
                    counts[key]

                })
              );

          }

          /* =========================
             DEPARTMENT ANALYTICS
          ========================= */

          const departmentColumn =
            columns.find(

              (col) =>

                col
                  .toLowerCase()
                  .includes("department")

            );

          let departmentChartData = [];

          if (
            departmentColumn &&
            isArrayData
          ) {

            const departmentCounts = {};

            parsedData.forEach((row) => {

              const value =
                row[departmentColumn];

              departmentCounts[value] =

                (departmentCounts[value] || 0) + 1;

            });

            departmentChartData =

              Object.keys(
                departmentCounts
              ).map((key) => ({

                name: key,

                value:
                  departmentCounts[key]

              }));

          }
/* =========================
   SEVERITY ANALYTICS
========================= */

const severityColumn =
  columns.find(

    (col) =>

      col
        .toLowerCase()
        .includes("severity")

  );

let severityData = [];

if (
  severityColumn &&
  isArrayData
) {

  const severityCounts = {};

  parsedData.forEach((row) => {

    const value =
      row[severityColumn];

    severityCounts[value] =

      (severityCounts[value] || 0) + 1;

  });

  severityData =

    Object.keys(
      severityCounts
    ).map((key) => ({

      name: key,

      value:
        severityCounts[key]

    }));

}
          /* =========================
             DYNAMIC DATA
          ========================= */

       const dynamicDepartmentData =

  departmentChartData.map(
    (item) => {

      const deptRows =

        parsedData.filter(
          (row) =>

            row[
              departmentColumn
            ] === item.name
        );

      const statusField =

  Object.keys(
    deptRows[0] || {}
  ).find(

    (key) =>

      key
        .toLowerCase()
        .includes("status")

  );

const openCount =

  deptRows.filter(
    (row) => {

      const value =

        String(
          row[statusField] || ""
        ).toLowerCase();

      return (

        value === "no"

      );

    }
  ).length;

const closedCount =

  deptRows.filter(
    (row) => {

      const value =

        String(
          row[statusField] || ""
        ).toLowerCase();

      return (

        value === "yes"

      );

    }
  ).length;

      const totalDeptRows =
        deptRows.length;

      const complianceScore =

        totalDeptRows > 0

          ? Math.round(

              (
                closedCount /

                totalDeptRows
              ) * 100

            )

          : 0;

      return {

        department:
          item.name,

        open:
          openCount,

        closed:
          closedCount,

        risk:
          100 -
          complianceScore,

        score:
          complianceScore,

        size:
          totalDeptRows

      };

    }
  );   
          /* =========================
             COMPLIANCE SCORE
          ========================= */

          let complianceScore = 0;

          if (totalQuestions > 0) {

            complianceScore = (

              (
                yesCount /
                totalQuestions
              ) * 100

            ).toFixed(1);

          }

          /* =========================
             TREND DATA
          ========================= */

          const trendData =

  departmentChartData.map(
    (dept) => {

      const deptRows =

        parsedData.filter(
          (row) =>

            row[departmentColumn] ===
            dept.name
        );

      const yesCount =

        deptRows.filter(
          (row) =>

            String(
              row.Status || ""
            ).toLowerCase() === "yes"
        ).length;

      const compliance =

        deptRows.length > 0

          ? Math.round(

              (
                yesCount /
                deptRows.length
              ) * 100

            )

          : 0;

      return {

        month:
          dept.name,

        compliance

      };

    }
  );
          /* =========================
             GAUGE DATA
          ========================= */

          const gaugeData = [

            {
              name: "Compliance",
              value:
                Number(
                  complianceScore
                )
            },

            {
              name: "Remaining",
              value:
                100 -
                Number(
                  complianceScore
                )
            }

          ];

          /* =========================
             HEATMAP DATA
          ========================= */

          const heatmapData =
            dynamicDepartmentData;
/* =========================
   OVERDUE CAPA ANALYTICS
========================= */

const today = new Date();

const overdueCAPAs =

  parsedData.filter((row) => {

    const dueDate =
      row["Due Date"];

    const capaRequired =

      String(
        row["CAPA Required"] || ""
      ).toLowerCase();

    const status =

      String(
        row["Status"] || ""
      ).toLowerCase();

    if (
      !dueDate ||
      capaRequired !== "yes"
    ) {

      return false;

    }

    return (

      new Date(dueDate) <
        today &&

      status !== "yes"

    );

  });

const overdueCAPACount =
  overdueCAPAs.length;
  const completedCAPAs =

  parsedData.filter((row) => {

    const capaRequired =

      String(
        row["CAPA Required"] || ""
      ).toLowerCase();

    const status =

      String(
        row["Status"] || ""
      ).toLowerCase();

    return (

      capaRequired === "yes" &&

      status === "yes"

    );

  }).length;

const openCAPAs =

  parsedData.filter((row) => {

    const capaRequired =

      String(
        row["CAPA Required"] || ""
      ).toLowerCase();

    const status =

      String(
        row["Status"] || ""
      ).toLowerCase();

    return (

      capaRequired === "yes" &&

      status !== "yes"

    );

  }).length;

const capaStatusData = [

  {
    name: "Completed",
    value: completedCAPAs
  },

  {
    name: "Open",
    value: openCAPAs
  },

  {
    name: "Overdue",
    value: overdueCAPACount
  }

];
          /* =========================
             GANTT DATA
          ========================= */

          const ganttData =

  parsedData

    .filter(
      (row) =>

        String(
          row["CAPA Required"] || ""
        ).toLowerCase() === "yes"
    )

    .map((row) => ({

      task:
        row.Question ||

        "CAPA Action",

      progress:

        String(
          row.Status || ""
        ).toLowerCase() === "yes"

          ? 100

          : 50

    }));
          /* =========================
             RADAR DATA
          ========================= */

          const radarData =

            dynamicDepartmentData.map(
              (item) => ({

                department:
                  item.department,

                score:
                  item.score

              })
            );

          /* =========================
             STACKED BAR DATA
          ========================= */

          const stackedBarData =

            dynamicDepartmentData.map(
              (item) => ({

                department:
                  item.department,

                open:
                  item.open,

                closed:
                  item.closed

              })
            );
console.log(
  "Department Chart Data",
  departmentChartData
);

console.log(
  "Dynamic Department Data",
  dynamicDepartmentData
);

console.log(
  "Radar Data",
  radarData
);

console.log(
  "Stacked Data",
  stackedBarData
);
          /* =========================
             FUNNEL DATA
          ========================= */
const totalRecords =
  parsedData.length;

const capaRequiredCount =

  parsedData.filter(
    (row) =>

      String(
        row["CAPA Required"] || ""
      ).toLowerCase() === "yes"
  ).length;

const closedFindings =

  parsedData.filter(
    (row) =>

      String(
        row["Status"] || ""
      ).toLowerCase() === "yes"
  ).length;

const openFindings =

  parsedData.filter(
    (row) =>

      String(
        row["Status"] || ""
      ).toLowerCase() === "no"
  ).length;

const funnelData = [

  {
    stage: "Total Audits",
    value: totalRecords
  },

  {
    stage: "CAPA Required",
    value: capaRequiredCount
  },

  {
    stage: "Open Findings",
    value: openFindings
  },

  {
    stage: "Closed Findings",
    value: closedFindings
  }

];
         

          /* =========================
             TREEMAP DATA
          ========================= */

          const treemapData =

            dynamicDepartmentData.map(
              (item) => ({

                name:
                  item.department,

                size:
                  item.size

              })
            );

          /* =========================
             AI SUMMARY
          ========================= */

          let aiSummary = "";

          if (
            Number(complianceScore) >= 80
          ) {

            aiSummary =

              "Overall compliance performance is strong with most audit controls operating effectively.";

          }

          else if (
            Number(complianceScore) >= 50
          ) {

            aiSummary =

              "Compliance performance is moderate. Some corrective actions require attention.";

          }

          else {

            aiSummary =

              "Critical compliance gaps detected. Immediate management attention required.";

          }

          let smartRecommendation = "";

          if (
            Number(complianceScore) < 50
          ) {

            smartRecommendation =

              "Recommended Action: Conduct immediate CAPA review and initiate high-risk mitigation.";

          }

          else if (
            Number(complianceScore) < 80
          ) {

            smartRecommendation =

              "Recommended Action: Improve departmental compliance tracking and close pending findings.";

          }

          else {

            smartRecommendation =

              "Recommended Action: Maintain current compliance controls and continue periodic monitoring.";

          }

          const totalFindings =

            isArrayData

              ? parsedData.length

              : 1;

          return (

            <div

              key={index}

              style={{

                backgroundColor: "#fff",

                padding: "20px",

                marginBottom: "30px",

                borderRadius: "10px",

                border:
                  "1px solid #ddd"

              }}

            >

              <h2>
                {file.file_name}
              </h2>

              <p>

                Uploaded At:
                {" "}

                {

                  new Date(
                    file.uploaded_at
                  ).toLocaleString()

                }

              </p>

              {/* CHECKLIST ANALYTICS */}

              <div
                style={{
                  marginTop: "20px"
                }}
              >

                <h3>
                  Checklist Analytics
                </h3>

                <PieChart
                  width={400}
                  height={300}
                >

                  <Pie

                    data={
                      checklistChartData
                    }

                    dataKey="value"

                    cx="50%"

                    cy="50%"

                    outerRadius={100}

                    label

                  >

                    {

                      checklistChartData.map(
                        (
                          entry,
                          chartIndex
                        ) => (

                          <Cell

                            key={chartIndex}

                            fill={
                              COLORS[
                                chartIndex %
                                COLORS.length
                              ]
                            }

                          />

                        )
                      )

                    }

                  </Pie>

                  <Tooltip />

                  <Legend />

                </PieChart>

              </div>

              {/* STATUS ANALYTICS */}

              {

                chartData.length > 0 && (

                  <div>

                    <h3>
                      Status Analytics
                    </h3>

                    <PieChart
                      width={400}
                      height={300}
                    >

                      <Pie

                        data={chartData}

                        dataKey="value"

                        cx="50%"

                        cy="50%"

                        outerRadius={100}

                        label

                      >

                        {

                          chartData.map(
                            (
                              entry,
                              chartIndex
                            ) => (

                              <Cell

                                key={chartIndex}

                                fill={
                                  COLORS[
                                    chartIndex %
                                    COLORS.length
                                  ]
                                }

                              />

                            )
                          )

                        }

                      </Pie>

                      <Tooltip />

                      <Legend />

                    </PieChart>

                  </div>

                )

              }

              {/* DEPARTMENT ANALYTICS */}

              {

                departmentChartData.length > 0 && (

                  <div>

                    <h3>
                      Department Analytics
                    </h3>

                    <BarChart
                      width={500}
                      height={300}
                      data={
                        departmentChartData
                      }
                    >

                      <XAxis
                        dataKey="name"
                      />

                      <YAxis />

                      <Tooltip />

                      <Bar

                        dataKey="value"

                        fill="#2563eb"

                      />

                    </BarChart>

                  </div>

                )

              }
{

  severityData.length > 0 && (

    <div

      style={{

        marginTop: "20px"

      }}

    >

      <h3>
        Severity Distribution
      </h3>

      <PieChart

        width={450}

        height={300}

      >

        <Pie

          data={severityData}

          dataKey="value"

          cx="50%"

          cy="50%"

          outerRadius={100}

          label

        >

          {

            severityData.map(
              (
                entry,
                index
              ) => (

                <Cell

                  key={index}

                  fill={
                    COLORS[
                      index %
                      COLORS.length
                    ]
                  }

                />

              )
            )

          }

        </Pie>

        <Tooltip />

        <Legend />

      </PieChart>

    </div>

  )

}
              {/* LINE CHART */}

              <div
                style={{
                  marginTop: "20px"
                }}
              >

                <h3>
                  Compliance Trend Analysis
                </h3>

                <LineChart
                  width={600}
                  height={300}
                  data={trendData}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                  />

                  <XAxis
                    dataKey="month"
                  />

                  <YAxis />

                  <Tooltip />

                  <Legend />

                  <Line

                    type="monotone"

                    dataKey="compliance"

                    stroke="#2563eb"

                    strokeWidth={3}

                  />

                </LineChart>

              </div>

              {/* COMPLIANCE SCORE */}

              <div

                style={{

                  marginTop: "20px",

                  padding: "20px",

                  backgroundColor:
                    "#e0f2fe",

                  borderRadius: "10px"

                }}

              >

                <h3>
                  Compliance Score
                </h3>

                <PieChart
                  width={250}
                  height={250}
                >

                  <Pie

                    data={gaugeData}

                    dataKey="value"

                    cx="50%"

                    cy="50%"

                    innerRadius={70}

                    outerRadius={100}

                    startAngle={180}

                    endAngle={0}

                  >

                    <Cell fill="#16a34a" />

                    <Cell fill="#d1d5db" />

                  </Pie>

                </PieChart>

                <h1>
                  {complianceScore}%
                </h1>

              </div>
<div

  style={{

    marginTop: "20px",

    padding: "20px",

    backgroundColor:
      "#fee2e2",

    borderRadius: "10px",

    border:
      "1px solid #dc2626"

  }}

>

  <h3>
    Overdue CAPA Tracker
  </h3>
<div

  style={{

    marginTop: "20px",

    padding: "20px",

    border: "1px solid #ddd",

    borderRadius: "10px"

  }}

>

  <h3>
    CAPA Status Dashboard
  </h3>

  <PieChart
    width={450}
    height={300}
  >

    <Pie

      data={capaStatusData}

      dataKey="value"

      cx="50%"

      cy="50%"

      outerRadius={100}

      label

    >

      <Cell fill="#16a34a" />

      <Cell fill="#f59e0b" />

      <Cell fill="#dc2626" />

    </Pie>

    <Tooltip />

    <Legend />

  </PieChart>

  <p>

    ✅ Completed:
    {" "}
    <strong>
      {completedCAPAs}
    </strong>

  </p>

  <p>

    🟡 Open:
    {" "}
    <strong>
      {openCAPAs}
    </strong>

  </p>

  <p>

    🔴 Overdue:
    {" "}
    <strong>
      {overdueCAPACount}
    </strong>

  </p>

</div>
  <h1
    style={{
      color: "#dc2626"
    }}
  >

    {overdueCAPACount}

  </h1>

  <p>
    Overdue Corrective Actions
  </p>

</div>
              {/* HEATMAP */}

              <div

                style={{

                  marginTop: "20px",

                  padding: "20px",

                  border:
                    "1px solid #ddd",

                  borderRadius: "10px"

                }}

              >

                <h3>
                  Risk Heatmap
                </h3>

                {

                  heatmapData.map(
                    (
                      item,
                      heatIndex
                    ) => (

                      <div
                        key={heatIndex}
                      >

                        <p>

                          <strong>

                            {
                              item.department
                            }

                          </strong>

                        </p>

                        <div

                          style={{

                            width: "100%",

                            height: "25px",

                            backgroundColor:
                              "#e5e7eb"

                          }}

                        >

                          <div

                            style={{

                              width:
                                `${item.risk}%`,

                              height: "100%",

                              backgroundColor:

                                item.risk > 80

                                  ? "#dc2626"

                                  : item.risk > 60

                                  ? "#f59e0b"

                                  : "#16a34a"

                            }}

                          />

                        </div>

                      </div>

                    )
                  )

                }

              </div>

              {/* GANTT */}

              <div

                style={{

                  marginTop: "20px",

                  padding: "20px",

                  border:
                    "1px solid #ddd",

                  borderRadius: "10px"

                }}

              >

                <h3>
                  CAPA Timeline Tracker
                </h3>

                {

                  ganttData.map(
                    (
                      item,
                      gantIndex
                    ) => (

                      <div
                        key={gantIndex}
                      >

                        <p>

                          <strong>
                            {item.task}
                          </strong>

                        </p>

                        <div

                          style={{

                            width: "100%",

                            height: "30px",

                            backgroundColor:
                              "#e5e7eb"

                          }}

                        >

                          <div

                            style={{

                              width:
                                `${item.progress}%`,

                              height: "100%",

                              backgroundColor:
                                "#2563eb",

                              color: "#fff",

                              textAlign:
                                "center"

                            }}

                          >

                            {
                              item.progress
                            }%

                          </div>

                        </div>

                      </div>

                    )
                  )

                }

              </div>

              {/* RADAR */}

              <div

                style={{

                  marginTop: "20px",

                  padding: "20px",

                  border:
                    "1px solid #ddd",

                  borderRadius: "10px"

                }}

              >

                <h3>
                  Department Risk Radar
                </h3>

                <RadarChart
                  outerRadius={120}
                  width={500}
                  height={350}
                  data={radarData}
                >

                  <PolarGrid />

                  <PolarAngleAxis
                    dataKey="department"
                  />

                  <PolarRadiusAxis />

                  <Radar

                    dataKey="score"

                    stroke="#2563eb"

                    fill="#2563eb"

                    fillOpacity={0.6}

                  />

                </RadarChart>

              </div>

              {/* STACKED BAR */}

              <div

                style={{

                  marginTop: "20px",

                  padding: "20px",

                  border:
                    "1px solid #ddd",

                  borderRadius: "10px"

                }}

              >

                <h3>
                  Department Status Tracker
                </h3>

                <BarChart
                  width={600}
                  height={350}
                  data={stackedBarData}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                  />

                  <XAxis
                    dataKey="department"
                  />

                  <YAxis />

                  <Tooltip />

                  <Legend />

                  <Bar

                    dataKey="open"

                    stackId="a"

                    fill="#dc2626"

                  />

                  <Bar

                    dataKey="closed"

                    stackId="a"

                    fill="#16a34a"

                  />

                </BarChart>

              </div>

              {/* FUNNEL */}

              <div

                style={{

                  marginTop: "20px",

                  padding: "20px",

                  border:
                    "1px solid #ddd",

                  borderRadius: "10px"

                }}

              >

                <h3>
                  Audit Workflow Funnel
                </h3>

                <FunnelChart
                  width={500}
                  height={350}
                >

                  <Tooltip />

                  <Funnel

                    dataKey="value"

                    data={funnelData}

                  >

                    <LabelList
                      position="right"
                      dataKey="stage"
                    />

                  </Funnel>

                </FunnelChart>

              </div>

              {/* TREEMAP */}

              <div

                style={{

                  marginTop: "20px",

                  padding: "20px",

                  border:
                    "1px solid #ddd",

                  borderRadius: "10px"

                }}

              >

                <h3>
                  Department Risk Distribution
                </h3>

                <Treemap

                  width={700}

                  height={350}

                  data={treemapData}

                  dataKey="size"

                  stroke="#fff"

                  fill="#2563eb"

                />

              </div>

              {/* AI SUMMARY */}

              <div

                style={{

                  marginTop: "20px",

                  padding: "25px",

                  backgroundColor:
                    "#ecfeff",

                  borderRadius: "10px",

                  border:
                    "1px solid #06b6d4"

                }}

              >

                <h2>
                  AI Executive Summary
                </h2>

                <p>
                  {aiSummary}
                </p>

                <h3>
                  Smart Recommendation
                </h3>

                <p>
                  {smartRecommendation}
                </p>

              </div>

              {/* EXECUTIVE SUMMARY */}

              <div

                style={{

                  marginTop: "20px",

                  padding: "20px",

                  backgroundColor:
                    "#fef9c3",

                  borderRadius: "10px"

                }}

              >

                <h3>
                  Executive Summary
                </h3>

                <p>

                  • Total Findings:
                  {" "}

                  <strong>
                    {totalFindings}
                  </strong>

                </p>

                <p>

                  • Compliance Score:
                  {" "}

                  <strong>
                    {complianceScore}%
                  </strong>

                </p>

              </div>

              {/* SMART TEXT */}

              <div

  style={{

    marginTop: "20px",

    padding: "20px",

    backgroundColor: "#ede9fe",

    borderRadius: "10px"

  }}

>

  <h3>
    Smart Text Analytics
  </h3>

  <p>
    High Risk Mentions:
    {" "}
    <strong>
      {smartTextAnalytics.highRiskCount}
    </strong>
  </p>

  <p>
    Open Findings:
    {" "}
    <strong>
      {smartTextAnalytics.openCount}
    </strong>
  </p>

  <p>
    CAPA Mentions:
    {" "}
    <strong>
      {smartTextAnalytics.capaCount}
    </strong>
  </p>

</div>

            </div>

          );

      
          

        })
      }

    </div>

    <div

      style={{

        textAlign: "center",

        marginTop: "30px",

        marginBottom: "30px"

      }}

    >

      <button

        onClick={downloadPDF}

        style={{

          padding: "14px 25px",

          backgroundColor: "#2563eb",

          color: "#fff",

          border: "none",

          borderRadius: "10px",

          cursor: "pointer",

          fontWeight: "bold"

        }}

      >

        Download PDF Report

      </button>

    </div>

  </div>

);

}
      
export default Reports;