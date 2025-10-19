import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function ManageReports() {
  const [file, setFile] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Helper function to get the token
  const getToken = () => localStorage.getItem("hm_token");

  // Function to fetch all reports for the logged-in user
  const fetchReports = async () => {
    try {
      const token = getToken();
      if (!token) {
        navigate("/login"); // Agar token nahi to login page par bhej do
        return;
      }
      const res = await axios.get("http://localhost:4000/api/files/reports", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReports(res.data.reports);
    } catch (err) {
      console.error("Failed to fetch reports:", err);
      setError("Aapki reports load nahi ho sakeen. Baad mein try karein.");
    }
  };

  // Page load honay par reports fetch karein
  useEffect(() => {
    fetchReports();
  }, []);

  // File upload handle karne ka function
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      alert("Upload karne ke liye file select karein.");
      return;
    }
    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const token = getToken();
      await axios.post("http://localhost:4000/api/files/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });
      // Upload ke baad, input reset karein aur reports ki list refresh karein
      setFile(null);
      e.target.reset(); // Form ko reset karein
      await fetchReports(); // List ko refresh karein
    } catch (err) {
      setError(err.response?.data?.message || "Upload fail ho gaya. Dobara try karein.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row g-5">
        {/* === Upload Section === */}
        <div className="col-lg-5">
          <h3>Upload New Medical Report</h3>
          <div className="card p-4 mt-3 shadow-sm">
            <form onSubmit={handleUpload}>
              <div className="mb-3">
                <label htmlFor="file-upload" className="form-label">
                  Select PDF or Image File
                </label>
                <input
                  id="file-upload"
                  type="file"
                  accept=".pdf,image/*"
                  className="form-control"
                  onChange={(e) => setFile(e.target.files[0])}
                  required
                />
              </div>
              {error && <div className="alert alert-danger py-2">{error}</div>}
              <button className="btn btn-success w-100" disabled={loading}>
                {loading ? "Uploading..." : "Upload Report"}
              </button>
            </form>
          </div>
        </div>

        {/* === AI Analyzed Reports Section === */}
        <div className="col-lg-7">
          <h3>Your Previous Reports</h3>
          <div className="card p-3 mt-3 shadow-sm">
            {reports.length === 0 && !loading ? (
              <p className="text-muted p-3">Aap ne abhi tak koi report upload nahi ki hai.</p>
            ) : (
              <ul className="list-group list-group-flush">
                {reports.map((report) => (
                  <li key={report._id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <strong>{report.originalName || report.filename}</strong>
                      <br />
                      <small className="text-muted">
                        Uploaded on: {new Date(report.uploadDate).toLocaleDateString()}
                      </small>
                    </div>
                    <Link to={`/report/${report._id}`} className="btn btn-sm btn-outline-primary">
                      View Details
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}