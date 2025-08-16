import React, { useState, useEffect } from 'react';
import { FAKE_DRIVE_FILES } from '../constants';

interface GoogleDrivePickerModalProps {
    onClose: () => void;
    onSelect: (osValue: string) => void;
}

type FakeFile = typeof FAKE_DRIVE_FILES[0];

export const GoogleDrivePickerModal: React.FC<GoogleDrivePickerModalProps> = ({ onClose, onSelect }) => {
    const [selectedFile, setSelectedFile] = useState<FakeFile | null>(null);

    const handleSelect = () => {
        if (selectedFile) {
            onSelect(selectedFile.osValue);
            onClose();
        }
    };
    
    useEffect(() => {
        const icons = (window as any).lucide;
        if(icons) {
            icons.createIcons();
        }
    });

    return (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-[60]">
            <div className="bg-gray-900 rounded-xl border border-gray-700 shadow-2xl w-full max-w-2xl m-4 transform transition-transform scale-100 flex flex-col h-[70vh]">
                <header className="flex justify-between items-center p-4 border-b border-gray-800">
                    <div className="flex items-center space-x-2">
                        <i data-lucide="folder-git-2" className="w-6 h-6 text-primary"></i>
                        <h2 className="text-lg font-bold text-gray-200">Select OS Image from Drive</h2>
                    </div>
                    <button type="button" onClick={onClose} className="text-gray-400 hover:text-white">
                        <i data-lucide="x" className="w-6 h-6"></i>
                    </button>
                </header>

                <main className="flex-1 p-4 overflow-y-auto">
                    <div className="space-y-2">
                        {FAKE_DRIVE_FILES.map(file => (
                            <div
                                key={file.fileName}
                                onClick={() => setSelectedFile(file)}
                                className={`flex items-center justify-between p-3 rounded-md cursor-pointer transition-colors duration-200 ${selectedFile?.fileName === file.fileName ? 'bg-primary/20 border border-primary' : 'bg-gray-800 hover:bg-gray-700/70 border border-transparent'}`}
                            >
                                <div className="flex items-center space-x-4">
                                    <i data-lucide="file-archive" className="w-5 h-5 text-gray-400"></i>
                                    <span className="font-mono text-gray-200">{file.fileName}</span>
                                </div>
                                <span className="text-sm text-gray-500">{file.size}</span>
                            </div>
                        ))}
                    </div>
                </main>
                
                <footer className="p-4 bg-gray-800/50 border-t border-gray-800 rounded-b-xl flex justify-end space-x-3">
                    <button onClick={onClose} className="bg-gray-700 hover:bg-gray-600 text-gray-200 font-bold py-2 px-4 rounded-md transition-colors duration-300">
                        Cancel
                    </button>
                    <button 
                        onClick={handleSelect}
                        disabled={!selectedFile}
                        className="bg-primary hover:bg-opacity-80 text-gray-950 font-bold py-2 px-4 rounded-md transition-colors duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
                    >
                        Select
                    </button>
                </footer>
            </div>
        </div>
    );
};
