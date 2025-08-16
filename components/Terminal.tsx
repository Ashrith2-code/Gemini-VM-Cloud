
import React, { useState, useRef, useEffect } from 'react';
import type { VirtualMachine, TerminalLine } from '../types';

interface TerminalProps {
    vm: VirtualMachine;
    history: TerminalLine[];
    isLoading: boolean;
    onClose: () => void;
    onCommand: (command: string) => void;
}

export const Terminal: React.FC<TerminalProps> = ({ vm, history, isLoading, onClose, onCommand }) => {
    const [input, setInput] = useState('');
    const endOfHistoryRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim() && !isLoading) {
            onCommand(input.trim());
            setInput('');
        }
    };
    
    useEffect(() => {
        endOfHistoryRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history, isLoading]);
    
    useEffect(() => {
      inputRef.current?.focus();
    }, []);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40" onClick={onClose}>
            <div className="w-full max-w-4xl h-[70vh] bg-gray-950 rounded-lg border-2 border-primary shadow-2xl shadow-primary/20 flex flex-col animation-subtle-glow" onClick={e => e.stopPropagation()}>
                <header className="flex items-center justify-between bg-gray-800 p-2 rounded-t-lg">
                    <div className="flex items-center space-x-2">
                        <i data-lucide="terminal" className="w-5 h-5 text-primary"></i>
                        <span className="font-mono text-sm text-gray-200">
                            {vm.name} - ({vm.os})
                        </span>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">
                        <i data-lucide="x" className="w-5 h-5"></i>
                    </button>
                </header>
                <div className="flex-1 p-4 overflow-y-auto font-mono text-sm" onClick={() => inputRef.current?.focus()}>
                    {history.map((line, index) => (
                        <div key={index} className="whitespace-pre-wrap">
                            {line.type === 'input' && (
                                <div className="flex">
                                    <span className="text-primary">user@gemini-vm:~$</span>
                                    <span className="ml-2 text-gray-200">{line.text}</span>
                                </div>
                            )}
                            {line.type === 'output' && <p className="text-gray-300">{line.text}</p>}
                        </div>
                    ))}
                    {isLoading && <div className="w-2 h-4 bg-primary animate-pulse my-1"></div>}
                    <div ref={endOfHistoryRef} />
                </div>
                <div className="p-2 border-t border-gray-800">
                    <form onSubmit={handleFormSubmit} className="flex items-center font-mono text-sm">
                        <span className="text-primary">user@gemini-vm:~$</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            disabled={isLoading}
                            className="flex-1 bg-transparent text-gray-200 ml-2 focus:outline-none"
                            autoComplete="off"
                        />
                    </form>
                </div>
            </div>
        </div>
    );
};
