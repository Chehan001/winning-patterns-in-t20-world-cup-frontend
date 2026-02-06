import React, { useEffect, useState } from 'react';
import { BarChart3, Home, Users, Calendar } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const location = useLocation();

    return (
        <aside className="hidden md:flex flex-col w-64 bg-slate-900 border-r border-slate-700/50">
            <div className="flex items-center justify-center h-16 border-b border-slate-700/50">
                <span className="text-xl font-bold text-white tracking-wider">CRIC<span className="text-indigo-400">ANALYSIS</span></span>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
                <NavItem to="/" icon={<Home size={20} />} label="Overview" active={location.pathname === '/'} />
                <NavItem to="/analysis" icon={<BarChart3 size={20} />} label="Match Analysis" active={location.pathname === '/analysis'} />
                <NavItem to="/players" icon={<Users size={20} />} label="Player Stats" active={location.pathname === '/players'} />
                <NavItem to="/schedule" icon={<Calendar size={20} />} label="Schedule" active={location.pathname === '/schedule'} />
            </nav>
            <div className="p-4 border-t border-slate-700/50">
                <p className="text-xs text-slate-500 text-center">© 2026 T20 Analysis</p>
            </div>
        </aside>
    );
};

const NavItem = ({ to, icon, label, active }) => {
    return (
        <Link to={to} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${active ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
            {icon}
            <span className="font-medium">{label}</span>
        </Link>
    )
}

export default Sidebar;
