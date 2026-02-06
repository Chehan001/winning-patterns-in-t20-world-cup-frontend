import React, { useEffect, useState } from "react";
import Header from "../components/Layout/Header";
import Sidebar from "../components/Layout/Sidebar";
import { fetchPlayerStats, getStatus } from "../services/api";

const PlayerStats = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasDataset, setHasDataset] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      const s = await getStatus();
      if (!s.dataset) {
        setHasDataset(false);
        setPlayers([]);
        setLoading(false);
        return;
      }

      setHasDataset(true);
      const data = await fetchPlayerStats();
      setPlayers(Array.isArray(data) ? data : []);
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
          <h2 className="text-2xl font-bold mb-6">Player Statistics</h2>

          <div className="bg-slate-800/50 rounded-xl border border-slate-700 shadow-md backdrop-blur-sm p-6">
            {loading ? (
              <p>Loading...</p>
            ) : !hasDataset ? (
              <div className="text-slate-300">
                <p className="text-lg font-semibold mb-2">No dataset uploaded</p>
                <p>Please upload <b>ICC Mens T20 Worldcup.csv</b> in Dashboard.</p>
              </div>
            ) : players.length === 0 ? (
              <p className="text-slate-300">No player data available.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-slate-400 border-b border-slate-700">
                      <th className="p-3 font-medium">Name</th>
                      <th className="p-3 font-medium">Team</th>
                      <th className="p-3 font-medium">Playing Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {players.slice(0, 50).map((player, index) => (
                      <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                        <td className="p-3">{player.name}</td>
                        <td className="p-3">{player.team}</td>
                        <td className="p-3 text-slate-400">{player.playingRole}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default PlayerStats;
