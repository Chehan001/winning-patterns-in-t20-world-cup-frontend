import React, { useEffect, useMemo, useState } from "react";
import Header from "../components/Layout/Header";
import Sidebar from "../components/Layout/Sidebar";
import { fetchMatchSummary, fetchBattingSummary, getStatus } from "../services/api";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const MatchAnalysis = () => {
  const [matches, setMatches] = useState([]);
  const [batting, setBatting] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasDataset, setHasDataset] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      const s = await getStatus();
      if (!s.dataset) {
        setHasDataset(false);
        setMatches([]);
        setBatting([]);
        setLoading(false);
        return;
      }

      setHasDataset(true);

      const matchesData = await fetchMatchSummary();
      const battingData = await fetchBattingSummary();
      setMatches(Array.isArray(matchesData) ? matchesData : []);
      setBatting(Array.isArray(battingData) ? battingData : []);
      setLoading(false);
    };

    loadData();
  }, []);

  const winChartData = useMemo(() => {
    const wins = matches.reduce((acc, m) => {
      if (m.winner) acc[m.winner] = (acc[m.winner] || 0) + 1;
      return acc;
    }, {});
    return Object.keys(wins).map((team) => ({ name: team, wins: wins[team] })).sort((a, b) => b.wins - a.wins);
  }, [matches]);

  const topScorersData = useMemo(() => {
    const runs = batting.reduce((acc, row) => {
      const n = row.batsmanName;
      const r = parseInt(row.runs) || 0;
      if (n) acc[n] = (acc[n] || 0) + r;
      return acc;
    }, {});
    return Object.keys(runs).map((n) => ({ name: n, runs: runs[n] })).sort((a, b) => b.runs - a.runs).slice(0, 10);
  }, [batting]);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-white">
      <Sidebar />
      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        <Header />
        <main className="w-full grow p-6">
          <h2 className="text-2xl font-bold mb-6">Match & Player Analysis</h2>

          {loading ? (
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">Loading...</div>
          ) : !hasDataset ? (
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 text-slate-300">
              <p className="text-lg font-semibold mb-2">No dataset uploaded</p>
              <p>Please upload <b>ICC Mens T20 Worldcup.csv</b> in Dashboard.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-md backdrop-blur-sm">
                <h3 className="text-lg font-semibold mb-4 text-slate-300">Total Wins by Team</h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={winChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickFormatter={(v) => (v ? v.slice(0, 3) : "")} />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip contentStyle={{ backgroundColor: "#1e293b", borderColor: "#334155", color: "#f1f5f9" }} />
                      <Legend />
                      <Bar dataKey="wins" name="Wins" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-md backdrop-blur-sm">
                <h3 className="text-lg font-semibold mb-4 text-slate-300">Top 10 Run Scorers</h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={topScorersData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis type="number" stroke="#94a3b8" />
                      <YAxis dataKey="name" type="category" width={120} stroke="#94a3b8" fontSize={11} />
                      <Tooltip contentStyle={{ backgroundColor: "#1e293b", borderColor: "#334155", color: "#f1f5f9" }} />
                      <Legend />
                      <Bar dataKey="runs" name="Total Runs" fill="#34d399" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default MatchAnalysis;
