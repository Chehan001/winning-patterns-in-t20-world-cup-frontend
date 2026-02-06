import React, { useEffect, useState } from "react";
import Header from "../components/Layout/Header";
import Sidebar from "../components/Layout/Sidebar";
import { fetchMatchSummary, uploadFile, getStatus, deleteDataset } from "../services/api";
import { Activity, Trophy, MapPin, Upload, Trash2 } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [winningByTeam, setWinningByTeam] = useState([]);
  const [overview, setOverview] = useState({ totalMatches: 0, totalVenues: 0 });

  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState({ dataset: false, filename: null });

  const refreshStatus = async () => {
    const s = await getStatus(); // { dataset--> true/false, filename }
    setStatus(s);
    return s;
  };

  const processData = (data) => {
    if (!Array.isArray(data) || data.length === 0) {
      setOverview({ totalMatches: 0, totalVenues: 0 });
      setWinningByTeam([]);
      return;
    }

    const uniqueVenues = new Set(data.map((m) => m.ground).filter(Boolean));
    setOverview({
      totalMatches: data.length,
      totalVenues: uniqueVenues.size,
    });

    const winsCheck = {};
    data.forEach((match) => {
      if (match.winner) winsCheck[match.winner] = (winsCheck[match.winner] || 0) + 1;
    });

    const chartData = Object.keys(winsCheck)
      .map((team) => ({ name: team, wins: winsCheck[team] }))
      .sort((a, b) => b.wins - a.wins);

    setWinningByTeam(chartData);
  };

  const loadData = async () => {
    setLoading(true);

    const s = await refreshStatus();

    // If dataset missing --> clear everything
    if (!s.dataset) {
      setMatches([]);
      processData([]);
      setLoading(false);
      return;
    }

    const data = await fetchMatchSummary();
    setMatches(Array.isArray(data) ? data : []);
    processData(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      await uploadFile(file); // single CSV only
      alert("Dataset uploaded successfully! Refreshing dashboard...");
      await loadData();
    } catch (error) {
      alert(error?.message || "Failed to upload file.");
    } finally {
      setUploading(false);
      event.target.value = null;
    }
  };

  const handleDeleteDataset = async () => {
    if (!window.confirm("Delete the dataset? This will clear dashboard and analysis pages.")) return;

    setLoading(true);
    try {
      await deleteDataset();
      await loadData(); 
      alert("Dataset deleted successfully.");
    } catch (error) {
      alert(error?.message || "Failed to delete dataset.");
    } finally {
      setLoading(false);
    }
  };

  const EmptyState = () => (
    <div className="bg-slate-800/50 rounded-xl border border-slate-700 shadow-md backdrop-blur-sm p-10 text-center">
      <h2 className="text-xl font-bold text-white mb-2">No dataset uploaded</h2>
      <p className="text-slate-300 mb-6">
        Upload <span className="font-semibold">ICC Mens T20 Worldcup.csv</span> to populate the dashboard.
      </p>

      <div className="text-sm text-slate-400">
        Expected columns:{" "}
        <span className="text-slate-200">
          Match No., Date, Venue, 1st Team, 2nd Team, Winners, Won by, Winning Margin
        </span>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-white">
      <Sidebar />
      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        <Header />

        <main className="w-full grow p-6">
          {/* Header & Upload */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <div>
              <h1 className="text-2xl font-bold">Dashboard Overview</h1>
              <p className="text-sm text-slate-400 mt-1">
                Dataset:{" "}
                {status.dataset ? (
                  <span className="text-emerald-400 font-semibold">{status.filename}</span>
                ) : (
                  <span className="text-rose-400 font-semibold">Not uploaded</span>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 bg-slate-800/50 p-2 rounded-lg border border-slate-700">
              {/* Upload */}
              <div className="relative">
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="csv-upload"
                  disabled={uploading}
                />
                <label
                  htmlFor="csv-upload"
                  className={`flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
                    uploading ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  <Upload size={18} />
                  {uploading ? "Uploading..." : "Upload CSV"}
                </label>
              </div>

              {/* Delete dataset */}
              <button
                onClick={handleDeleteDataset}
                disabled={!status.dataset}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                  status.dataset
                    ? "bg-rose-600 hover:bg-rose-700"
                    : "bg-slate-700 cursor-not-allowed opacity-50"
                }`}
              >
                <Trash2 size={18} />
                Delete Dataset
              </button>
            </div>
          </div>

          {/* Empty state if no dataset */}
          {!loading && !status.dataset ? (
            <EmptyState />
          ) : (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-md backdrop-blur-sm">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-slate-400 text-sm font-medium">Total Matches</h3>
                    <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                      <Activity size={20} />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-slate-100">
                    {loading ? "..." : overview.totalMatches}
                  </div>
                </div>

                <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-md backdrop-blur-sm">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-slate-400 text-sm font-medium">Total Venues</h3>
                    <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                      <MapPin size={20} />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-slate-100">
                    {loading ? "..." : overview.totalVenues}
                  </div>
                </div>

                <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-md backdrop-blur-sm">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-slate-400 text-sm font-medium">Leading Winner</h3>
                    <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-400">
                      <Trophy size={20} />
                    </div>
                  </div>
                  <div className="text-xl font-bold text-slate-100 truncate">
                    {loading ? "..." : winningByTeam.length > 0 ? winningByTeam[0].name : "N/A"}
                  </div>
                </div>
              </div>

              {/* Winning by Team Chart */}
              <div className="bg-slate-800/50 rounded-xl border border-slate-700 shadow-md backdrop-blur-sm p-6 mb-6">
                <h2 className="text-xl font-bold text-white mb-6">Total Winning by Team</h2>

                {loading ? (
                  <div className="h-64 flex items-center justify-center">Loading Chart...</div>
                ) : winningByTeam.length === 0 ? (
                  <div className="h-64 flex items-center justify-center text-slate-300">
                    No match data to display.
                  </div>
                ) : (
                  <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={winningByTeam}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tick={{ fill: "#9ca3af" }} />
                        <YAxis stroke="#9ca3af" fontSize={12} tick={{ fill: "#9ca3af" }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1e293b",
                            borderColor: "#374151",
                            color: "#f3f4f6",
                          }}
                          itemStyle={{ color: "#818cf8" }}
                        />
                        <Legend />
                        <Bar dataKey="wins" fill="#6366f1" name="Wins" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              {/* Match Results Table */}
              <div className="bg-slate-800/50 rounded-xl border border-slate-700 shadow-md backdrop-blur-sm p-6">
                <h2 className="text-xl font-bold text-white mb-4">Recent Match Results</h2>

                {loading ? (
                  <p>Loading data...</p>
                ) : matches.length === 0 ? (
                  <p className="text-slate-300">No match data available.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="text-slate-400 border-b border-slate-700">
                          <th className="p-3 font-medium">Team 1</th>
                          <th className="p-3 font-medium">Team 2</th>
                          <th className="p-3 font-medium">Winner</th>
                          <th className="p-3 font-medium">Margin</th>
                          <th className="p-3 font-medium">Ground</th>
                          <th className="p-3 font-medium">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {matches.slice(0, 10).map((match, index) => (
                          <tr
                            key={index}
                            className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
                          >
                            <td className="p-3">{match.team1}</td>
                            <td className="p-3">{match.team2}</td>
                            <td className="p-3 text-green-400">{match.winner}</td>
                            <td className="p-3">{match.margin}</td>
                            <td className="p-3">{match.ground}</td>
                            <td className="p-3 text-slate-400">{match.matchDate}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
