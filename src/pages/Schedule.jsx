import React, { useEffect, useState } from "react";
import Header from "../components/Layout/Header";
import Sidebar from "../components/Layout/Sidebar";
import { fetchMatchSummary, getStatus } from "../services/api";

const Schedule = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasDataset, setHasDataset] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      const s = await getStatus();
      if (!s.dataset) {
        setHasDataset(false);
        setMatches([]);
        setLoading(false);
        return;
      }

      setHasDataset(true);
      const data = await fetchMatchSummary();
      setMatches(Array.isArray(data) ? data : []);
      setLoading(false);
    };

    loadData();
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-white">
      <Sidebar />
      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        <Header />
        <main className="w-full grow p-6">
          <h2 className="text-2xl font-bold mb-6">Match Schedule</h2>

          {loading ? (
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">Loading...</div>
          ) : !hasDataset ? (
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 text-slate-300">
              <p className="text-lg font-semibold mb-2">No dataset uploaded</p>
              <p>Please upload <b>ICC Mens T20 Worldcup.csv</b> in Dashboard.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matches.map((match, index) => (
                <div key={index} className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-md backdrop-blur-sm hover:border-indigo-500/50 transition-colors">
                  <div className="text-sm text-slate-400 mb-2">
                    {match.matchDate} - {match.ground}
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-lg">{match.team1}</span>
                    <span className="text-slate-500">vs</span>
                    <span className="font-bold text-lg">{match.team2}</span>
                  </div>
                  <div className="text-sm text-center bg-slate-700/50 py-2 rounded text-slate-300">
                    {match.winner ? `Winner: ${match.winner}` : "Upcoming"}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Schedule;
