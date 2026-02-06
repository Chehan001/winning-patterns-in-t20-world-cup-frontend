import React from 'react';
import { Menu } from 'lucide-react';

const Header = () => {
    return (
        <header className="sticky top-0 z-40 w-full bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50">
            <div className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-4">
                    <button className="md:hidden p-2 text-slate-400 hover:text-white">
                        <Menu size={24} />
                    </button>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                        T20 World Cup Dashboard
                    </h1>
                </div>
                <div className="flex items-center gap-4">
                    {/* User Profile or Settings could go here */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500"></div>
                </div>
            </div>
        </header>
    );
};

export default Header;
