
import React from 'react';
import type { VirtualMachine } from '../types';
import { VmCard } from './VmCard';

interface VmListProps {
    vms: VirtualMachine[];
    onToggleStatus: (vm: VirtualMachine) => void;
    isLoading: boolean;
}

export const VmList: React.FC<VmListProps> = ({ vms, onToggleStatus, isLoading }) => {
    return (
        <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-300 tracking-wide">My Virtual Machines</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {vms.map(vm => (
                    <VmCard key={vm.id} vm={vm} onToggleStatus={onToggleStatus} />
                ))}
                 {isLoading && (
                    <div className="border border-primary/30 rounded-lg p-4 flex flex-col items-center justify-center bg-gray-900 animate-pulse h-[360px]">
                        <i data-lucide="server-cog" className="w-16 h-16 text-primary animate-spin"></i>
                        <p className="mt-4 text-primary">Provisioning new VM...</p>
                    </div>
                )}
            </div>
        </div>
    );
};
