
import React from 'react';

interface HeaderProps {
    onNewVmClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNewVmClick }) => {
    return (
        <header className="flex items-center justify-between p-4 md:p-6 bg-gray-900 border-b border-gray-800">
            <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                    <i data-lucide="server-cog" className="w-5 h-5 text-gray-950"></i>
                </div>
                <h1 className="text-xl md:text-2xl font-bold text-gray-200 tracking-wider">
                    Gemini <span className="text-primary">VM</span> Cloud
                </h1>
            </div>
            <button
                onClick={onNewVmClick}
                className="flex items-center space-x-2 bg-primary hover:bg-opacity-80 text-gray-950 font-bold py-2 px-4 rounded-md transition-colors duration-300 transform hover:scale-105"
            >
                <i data-lucide="plus" className="w-5 h-5"></i>
                <span>New VM</span>
            </button>
        </header>
    );
};
