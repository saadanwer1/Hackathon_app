import React, { useState } from "react";
// import { uploadFile, processReport } from "../services/files.js";
import { uploadFile, processReport } from "../../services/files.js";

import { useNavigate } from "react-router-dom";

export default function UploadReport() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return alert("Select a file");
    try {
      setLoading(true);
      const res = await uploadFile(file); // returns reportId
      // process it (AI stub)
      await processReport(res.reportId);
      setLoading(false);
      // go to timeline or report view
      navigate("/timeline");
    } catch (err) {
      setLoading(false);
      alert(err.response?.data?.message || "Upload failed");
    }
  }

  return (
    <div className="container mt-4">
      <h3>Upload Medical Report</h3>
      <div className="card p-3 mt-3">
        <form onSubmit={handleUpload}>
          <div className="mb-3">
            <label className="form-label">Select PDF/Image</label>
            <input type="file" accept=".pdf,image/*" className="form-control" onChange={e=>setFile(e.target.files[0])} />
          </div>
          <button className="btn btn-success" disabled={loading}>{loading ? "Uploading..." : "Upload & Process"}</button>
        </form>
      </div>
    </div>
  );
}
