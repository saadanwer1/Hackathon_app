const API_URL = "http://localhost:5000/api/files";

// Upload report file
export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/upload`, {
    method: "POST",
    body: formData,
  });
  return await response.json();
};

// Process report after upload
export const processReport = async (fileId) => {
  const response = await fetch(`${API_URL}/process/${fileId}`);
  return await response.json();
};

// Get all reports
export const listReports = async () => {
  const response = await fetch(`${API_URL}/list`);
  return await response.json();
};

// Get vitals for timeline
export const getVitals = async () => {
  const response = await fetch(`${API_URL}/vitals`);
  return await response.json();
};

// Get report details
export const getReport = async (id) => {
  const response = await fetch(`${API_URL}/report/${id}`);
  return await response.json();
};
