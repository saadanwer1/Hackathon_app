import React, { useEffect, useState } from "react";
// import { listReports, getVitals } from "../services/files.js";
import { listReports, getVitals } from "../../services/files.js";

import { Link } from "react-router-dom";

export default function Timeline(){
  const [reports, setReports] = useState([]);
  const [vitals, setVitals] = useState([]);

  useEffect(()=> {
    load();
  }, []);

  async function load(){
    try {
      const r = await listReports();
      setReports(r.reports);
      const v = await getVitals();
      setVitals(v.vitals);
    } catch (err){
      console.error(err);
    }
  }

  return (
    <div className="container mt-4">
      <h3>Health Timeline</h3>
      <div className="row mt-3">
        <div className="col-md-7">
          <div className="card p-3 mb-3">
            <h5>Reports</h5>
            {reports.length === 0 && <p className="text-muted">No reports yet.</p>}
            <ul className="list-group">
              {reports.map(rep => (
                <li key={rep._id} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{rep.originalName || rep.filename}</strong><br/>
                    <small className="text-muted">{new Date(rep.uploadDate).toLocaleString()}</small>
                  </div>
                  <div>
                    <Link to={`/report/${rep._id}`} className="btn btn-sm btn-outline-primary">View</Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="col-md-5">
          <div className="card p-3">
            <h5>Vitals</h5>
            {vitals.length === 0 && <p className="text-muted">No vitals yet.</p>}
            <ul className="list-group">
              {vitals.map(v=>(
                <li key={v._id} className="list-group-item">
                  <div className="d-flex justify-content-between">
                    <div>
                      <strong>{v.type}</strong>: {v.value}<br/>
                      <small className="text-muted">{new Date(v.recordedAt).toLocaleString()}</small>
                    </div>
                    <div><small>{v.note}</small></div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
