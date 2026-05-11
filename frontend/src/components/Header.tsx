import React from 'react';
import { Play, Send } from 'lucide-react';

interface HeaderProps {
    language: string;
    setLanguage: (lang: string) => void;
    onRun: () => void;
    onSubmit: () => void;
    isExecuting: boolean;
}

const LANGUAGES = [
    { id: 'python', name: 'Python' },
    { id: 'javascript', name: 'JavaScript' },
    { id: 'cpp', name: 'C++' },
    { id: 'java', name: 'Java' }
];

const Header: React.FC<HeaderProps> = ({ language, setLanguage, onRun, onSubmit, isExecuting }) => {
    return (
        <header className="h-14 border-b border-gray-800 bg-[#121212] flex items-center justify-between px-6">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white tracking-tighter">
                    HS
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-400">
                    HireSight AI
                </span>
            </div>

            <div className="flex items-center gap-4">
                <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="bg-gray-800 border border-gray-700 text-sm text-gray-200 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    disabled={isExecuting}
                >
                    {LANGUAGES.map(lang => (
                        <option key={lang.id} value={lang.id}>{lang.name}</option>
                    ))}
                </select>

                <button
                    onClick={onRun}
                    disabled={isExecuting}
                    className="flex items-center gap-2 px-4 py-1.5 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-md text-sm font-medium text-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Play size={16} className={isExecuting ? "text-gray-500" : "text-green-400"} />
                    Run Code
                </button>

                <button
                    onClick={onSubmit}
                    disabled={isExecuting}
                    className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-medium text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Send size={16} />
                    Submit
                </button>
            </div>
        </header>
    );
};

export default Header;
