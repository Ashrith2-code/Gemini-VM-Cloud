
import React from 'react';
import type { VirtualMachine } from '../types';
import { VMStatus } from '../types';

interface VmCardProps {
    vm: VirtualMachine;
    onToggleStatus: (vm: VirtualMachine) => void;
}

const getStatusColor = (status: VMStatus) => {
    switch (status) {
        case VMStatus.RUNNING:
            return 'bg-green-500';
        case VMStatus.STOPPED:
            return 'bg-red-500';
        case VMStatus.SUSPENDED:
            return 'bg-yellow-500';
    }
};

const ResourceBar: React.FC<{ value: number; label: string; icon: string }> = ({ value, label, icon }) => (
    <div>
        <div className="flex justify-between items-center text-sm mb-1">
            <div className="flex items-center space-x-2 text-gray-400">
                <i data-lucide={icon} className="w-4 h-4"></i>
                <span>{label}</span>
            </div>
            <span className="font-mono text-gray-200">{value}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: `${value}%` }}></div>
        </div>
    </div>
);

export const VmCard: React.FC<VmCardProps> = ({ vm, onToggleStatus }) => {
    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg transition-all duration-300 hover:shadow-primary/20 hover:border-primary/40 flex flex-col justify-between">
            <div className="p-5">
                <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                            <i data-lucide="server" className="w-6 h-6 text-primary"></i>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-200">{vm.name}</h3>
                            <p className="text-sm text-gray-400">{vm.os}</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(vm.status)}`}></div>
                        <span className="text-sm font-medium">{vm.status}</span>
                    </div>
                </div>

                <div className="mt-6 space-y-4">
                    <ResourceBar value={vm.cpuUsage} label="CPU" icon="cpu" />
                    <ResourceBar value={vm.memoryUsage} label="Memory" icon="memory-stick" />
                    <ResourceBar value={vm.storageUsage} label="Storage" icon="hard-drive" />
                </div>
            </div>
            
            <div className="bg-gray-800/50 p-4 border-t border-gray-700/50 rounded-b-xl">
                 <button
                    onClick={() => onToggleStatus(vm)}
                    disabled={vm.status === VMStatus.SUSPENDED}
                    className={`w-full flex items-center justify-center space-x-2 font-semibold py-2 px-4 rounded-md transition-colors duration-300
                        ${vm.status === VMStatus.RUNNING
                            ? 'bg-red-500/80 hover:bg-red-500 text-white'
                            : 'bg-green-500/80 hover:bg-green-500 text-white'
                        }
                        disabled:bg-gray-600 disabled:cursor-not-allowed`}
                >
                    {vm.status === VMStatus.RUNNING ? (
                        <>
                            <i data-lucide="power-off" className="w-5 h-5"></i>
                            <span>Stop</span>
                        </>
                    ) : (
                        <>
                            <i data-lucide="play" className="w-5 h-5"></i>
                            <span>Start & Connect</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};
