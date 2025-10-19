import React, { useEffect, useState } from "react";
// import { getReport } from "../services/files.js";
import { getReport } from "../../services/files.js";

import { useParams } from "react-router-dom";

export default function ViewReport(){
  const { id } = useParams();
  const [report, setReport] = useState(null);

  useEffect(()=> {
    if (!id) return;
    getReport(id).then(res => setReport(res.report)).catch(console.error);
  }, [id]);

  if (!report) return <div className="container mt-4">Loading...</div>;

  const fileUrl = `http://localhost:4000/uploads/${report.filename}`; // serve static files

  return (
    <div className="container mt-4">
      <h3>Report: {report.originalName || report.filename}</h3>
      <div className="row mt-3">
        <div className="col-md-7">
          <div className="card p-3">
            <h5>Preview</h5>
            {report.mimeType && report.mimeType.includes("pdf") ? (
              <iframe src={fileUrl} style={{width:"100%", height:500}} title="pdf" />
            ) : (
              <img src={fileUrl} alt="report" className="img-fluid" />
            )}
            <a className="btn btn-link mt-2" href={fileUrl} target="_blank">Open in new tab</a>
          </div>
        </div>

        <div className="col-md-5">
          <div className="card p-3">
            <h5>AI Summary</h5>
            {report.summary ? (
              <>
                <p><strong>English:</strong> {report.summary.en}</p>
                <p><strong>Roman Urdu:</strong> {report.summary.romanUrdu}</p>
                {report.summary.flaggedFindings?.length > 0 && (
                  <>
                    <h6>Flagged</h6>
                    <ul>{report.summary.flaggedFindings.map((f,i)=> <li key={i}>{f}</li>)}</ul>
                  </>
                )}
                {report.summary.doctorQuestions?.length > 0 && (
                  <>
                    <h6>Questions to ask doctor</h6>
                    <ul>{report.summary.doctorQuestions.map((q,i)=> <li key={i}>{q}</li>)}</ul>
                  </>
                )}
                {report.summary.dietAdvice?.length > 0 && (
                  <>
                    <h6>Diet Tips</h6>
                    <ul>{report.summary.dietAdvice.map((d,i)=> <li key={i}>{d}</li>)}</ul>
                  </>
                )}
              </>
            ) : <p className="text-muted">No summary yet. Click Process on upload to generate (or wait).</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
