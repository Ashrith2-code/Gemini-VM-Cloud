import React, { useState, useEffect } from 'react';
import type { VmSpec } from '../types';
import { OS_OPTIONS } from '../constants';
import { GoogleDrivePickerModal } from './GoogleDrivePickerModal';

interface CreateVmModalProps {
    onClose: () => void;
    onCreate: (spec: VmSpec) => void;
}

export const CreateVmModal: React.FC<CreateVmModalProps> = ({ onClose, onCreate }) => {
    const [spec, setSpec] = useState<VmSpec>({
        name: '',
        os: OS_OPTIONS[0].value,
        cpuCores: 2,
        memoryGB: 4,
        storageGB: 50,
    });
    const [isDrivePickerOpen, setIsDrivePickerOpen] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setSpec(prev => ({
            ...prev,
            [name]: name === 'name' || name === 'os' ? value : parseInt(value, 10),
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onCreate(spec);
    };

    const handleSelectFromDrive = (osValue: string) => {
        setSpec(prev => ({ ...prev, os: osValue }));
        setIsDrivePickerOpen(false);
    };

    useEffect(() => {
        const icons = (window as any).lucide;
        if(icons) {
            icons.createIcons();
        }
    });

    return (
        <>
            <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 transition-opacity">
                <div className="bg-gray-900 rounded-xl border border-gray-700 shadow-2xl w-full max-w-md m-4 transform transition-transform scale-100">
                    <form onSubmit={handleSubmit}>
                        <div className="flex justify-between items-center p-5 border-b border-gray-800">
                            <h2 className="text-xl font-bold text-gray-200">Create New Virtual Machine</h2>
                            <button type="button" onClick={onClose} className="text-gray-400 hover:text-white">
                                <i data-lucide="x" className="w-6 h-6"></i>
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">VM Name</label>
                                <input type="text" id="name" name="name" value={spec.name} onChange={handleChange} required
                                    className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="e.g., my-dev-server"
                                />
                            </div>
                            <div>
                                <label htmlFor="os" className="block text-sm font-medium text-gray-400 mb-1">Operating System</label>
                                <div className="flex items-center space-x-2">
                                    <select id="os" name="os" value={spec.os} onChange={handleChange}
                                        className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary appearance-none">
                                        {OS_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                    </select>
                                    <button
                                        type="button"
                                        onClick={() => setIsDrivePickerOpen(true)}
                                        className="flex-shrink-0 bg-gray-700 hover:bg-gray-600 text-gray-200 p-2 rounded-md transition-colors"
                                        title="Install from Google Drive"
                                    >
                                        <i data-lucide="folder-git-2" className="w-5 h-5"></i>
                                    </button>
                                </div>
                            </div>
                            
                            <div>
                                <label htmlFor="cpuCores" className="block text-sm font-medium text-gray-400 mb-1">CPU Cores: {spec.cpuCores}</label>
                                <input type="range" id="cpuCores" name="cpuCores" min="1" max="16" step="1" value={spec.cpuCores} onChange={handleChange}
                                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-thumb" />
                            </div>
                            <div>
                                <label htmlFor="memoryGB" className="block text-sm font-medium text-gray-400 mb-1">Memory (GB): {spec.memoryGB}</label>
                                <input type="range" id="memoryGB" name="memoryGB" min="1" max="64" step="1" value={spec.memoryGB} onChange={handleChange}
                                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                            </div>
                            <div>
                                <label htmlFor="storageGB" className="block text-sm font-medium text-gray-400 mb-1">Storage (GB): {spec.storageGB}</label>
                                <input type="range" id="storageGB" name="storageGB" min="10" max="1024" step="1" value={spec.storageGB} onChange={handleChange}
                                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                            </div>
                        </div>

                        <div className="p-5 bg-gray-800/50 border-t border-gray-800 rounded-b-xl">
                            <button type="submit"
                                className="w-full bg-primary hover:bg-opacity-80 text-gray-950 font-bold py-2 px-4 rounded-md transition-colors duration-300">
                                Provision VM
                            </button>
                        </div>
                    </form>
                </div>
                <style>{`
                    input[type=range]::-webkit-slider-thumb {
                        -webkit-appearance: none;
                        appearance: none;
                        width: 20px;
                        height: 20px;
                        background: #00F5D4;
                        cursor: pointer;
                        border-radius: 50%;
                    }
                    input[type=range]::-moz-range-thumb {
                        width: 20px;
                        height: 20px;
                        background: #00F5D4;
                        cursor: pointer;
                        border-radius: 50%;
                    }
                    /* Custom select arrow */
                    select.appearance-none {
                        background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%238f8f9e' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
                        background-position: right 0.5rem center;
                        background-repeat: no-repeat;
                        background-size: 1.5em 1.5em;
                        padding-right: 2.5rem;
                    }
                `}</style>
            </div>
            {isDrivePickerOpen && (
                <GoogleDrivePickerModal
                    onClose={() => setIsDrivePickerOpen(false)}
                    onSelect={handleSelectFromDrive}
                />
            )}
        </>
    );
};