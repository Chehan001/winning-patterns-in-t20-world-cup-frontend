const API_BASE_URL = "http://localhost:8000/api";

/* Overview */
export const getStatus = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/status`);
    if (!res.ok) throw new Error("Failed to fetch status");
    return await res.json(); // {dataset:true/false, filename:...}
  } catch (e) {
    console.error("status error:", e);
    return { dataset: false, filename: null };
  }
};

export const fetchOverview = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/overview`);
    if (!res.ok) throw new Error("Failed to fetch overview");
    return await res.json();
  } catch (e) {
    console.error("overview error:", e);
    return { totalMatches: 0, totalVenues: 0, leadingWinner: null, winsByTeam: [] };
  }
};

/* Data */
export const fetchMatchSummary = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/matches`);
    if (!response.ok) throw new Error("Failed to fetch matches");
    return await response.json();
  } catch (error) {
    console.error("Error fetching match summary:", error);
    return [];
  }
};

export const fetchBattingSummary = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/batting`);
    if (!response.ok) throw new Error("Failed to fetch batting summary");
    return await response.json();
  } catch (error) {
    console.error("Error fetching batting summary:", error);
    return [];
  }
};

export const fetchPlayerStats = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/players`);
    if (!response.ok) throw new Error("Failed to fetch player stats");
    return await response.json();
  } catch (error) {
    console.error("Error fetching player stats:", error);
    return [];
  }
};

/* Upload & Delete */
export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file); 

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data?.detail || "Upload failed");
  return data;
};

export const deleteDataset = async () => {
  const response = await fetch(`${API_BASE_URL}/delete`, {
    method: "DELETE",
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data?.detail || "Delete failed");
  return data;
};
