
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { VmList } from './components/VmList';
import { CreateVmModal } from './components/CreateVmModal';
import { Terminal } from './components/Terminal';
import type { VirtualMachine, VmSpec, TerminalLine } from './types';
import { VMStatus } from './types';
import { generateVmConfig, getTerminalResponse, getBootMessages } from './services/geminiService';
import { initialVms } from './constants';

const App: React.FC = () => {
    const [vms, setVms] = useState<VirtualMachine[]>(initialVms);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTerminalVm, setActiveTerminalVm] = useState<VirtualMachine | null>(null);
    const [terminalHistory, setTerminalHistory] = useState<TerminalLine[]>([]);
    const [isTerminalLoading, setIsTerminalLoading] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleCreateVm = async (spec: VmSpec) => {
        setIsLoading(true);
        setIsModalOpen(false);
        try {
            const newVmConfig = await generateVmConfig(spec);
            if (newVmConfig) {
                const newVm: VirtualMachine = {
                    id: `vm-${Date.now()}`,
                    status: VMStatus.STOPPED,
                    ...spec,
                    ...newVmConfig,
                };
                setVms(prev => [...prev, newVm]);
            } else {
                console.error("Failed to generate VM config");
            }
        } catch (error) {
            console.error("Error creating VM:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const updateVm = useCallback((updatedVm: VirtualMachine) => {
        setVms(prev => prev.map(vm => vm.id === updatedVm.id ? updatedVm : vm));
        if (activeTerminalVm?.id === updatedVm.id) {
            setActiveTerminalVm(updatedVm);
        }
    }, [activeTerminalVm]);

    const handleToggleStatus = useCallback(async (vm: VirtualMachine) => {
        if (vm.status === VMStatus.RUNNING) {
            updateVm({ ...vm, status: VMStatus.STOPPED });
            if (activeTerminalVm?.id === vm.id) {
                setActiveTerminalVm(null);
                setTerminalHistory([]);
            }
        } else if (vm.status === VMStatus.STOPPED) {
            setActiveTerminalVm(vm);
            setTerminalHistory([]);
            setIsTerminalLoading(true);

            try {
                const bootStream = await getBootMessages(vm);
                let fullBootMessage = "";
                for await (const chunk of bootStream) {
                    const text = chunk.text;
                    fullBootMessage += text;
                    setTerminalHistory([{ type: 'output', text: fullBootMessage.trim() + '...' }]);
                }
                setTerminalHistory([{ type: 'output', text: fullBootMessage }]);
                setTerminalHistory(prev => [...prev, { type: 'output', text: `Welcome to ${vm.os}.`}, { type: 'output', text: `Login successful. Type 'help' for a list of commands.`}]);
                 updateVm({ ...vm, status: VMStatus.RUNNING });
            } catch(e) {
                console.error(e);
                setTerminalHistory([{ type: 'output', text: 'Error booting VM. Please try again.'}]);
                setActiveTerminalVm(null);
            } finally {
                setIsTerminalLoading(false);
            }
        }
    }, [activeTerminalVm, updateVm]);

    const handleTerminalCommand = async (command: string) => {
        if (!activeTerminalVm || isTerminalLoading) return;

        const newHistory: TerminalLine[] = [...terminalHistory, { type: 'input', text: command }];
        setTerminalHistory(newHistory);
        setIsTerminalLoading(true);

        try {
            const response = await getTerminalResponse(activeTerminalVm, newHistory);
            setTerminalHistory(prev => [...prev, { type: 'output', text: response }]);
        } catch (error) {
            console.error("Terminal command error:", error);
            setTerminalHistory(prev => [...prev, { type: 'output', text: `Error: Command failed to execute.` }]);
        } finally {
            setIsTerminalLoading(false);
        }
    };
    
    const closeTerminal = () => {
        if (activeTerminalVm) {
             updateVm({ ...activeTerminalVm, status: VMStatus.STOPPED });
        }
        setActiveTerminalVm(null);
        setTerminalHistory([]);
    };

    useEffect(() => {
        const icons = (window as any).lucide;
        if(icons) {
            icons.createIcons();
        }
    });

    return (
        <div className="min-h-screen bg-gray-950">
            <Header onNewVmClick={() => setIsModalOpen(true)} />
            <main className="p-4 md:p-8">
                <VmList vms={vms} onToggleStatus={handleToggleStatus} isLoading={isLoading} />
            </main>
            {isModalOpen && <CreateVmModal onClose={() => setIsModalOpen(false)} onCreate={handleCreateVm} />}
            {activeTerminalVm && (
                <Terminal
                    vm={activeTerminalVm}
                    history={terminalHistory}
                    isLoading={isTerminalLoading}
                    onClose={closeTerminal}
                    onCommand={handleTerminalCommand}
                />
            )}
        </div>
    );
};

export default App;
