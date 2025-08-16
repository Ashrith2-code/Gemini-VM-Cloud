
export enum VMStatus {
    RUNNING = 'Running',
    STOPPED = 'Stopped',
    SUSPENDED = 'Suspended',
}

export interface VirtualMachine {
    id: string;
    name: string;
    os: string;
    status: VMStatus;
    cpuCores: number;
    memoryGB: number;
    storageGB: number;
    cpuUsage: number;
    memoryUsage: number;
    storageUsage: number;
}

export interface VmSpec {
    name: string;
    os: string;
    cpuCores: number;
    memoryGB: number;
    storageGB: number;
}

export interface VmConfig {
    cpuUsage: number;
    memoryUsage: number;
    storageUsage: number;
}

export interface TerminalLine {
    type: 'input' | 'output';
    text: string;
}
