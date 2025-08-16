import { VirtualMachine, VMStatus } from './types';

export const OS_OPTIONS = [
    { value: 'Ubuntu 22.04', label: 'Ubuntu 22.04' },
    { value: 'Debian 11', label: 'Debian 11' },
    { value: 'Windows Server 2022', label: 'Windows Server 2022' },
    { value: 'Fedora 39', label: 'Fedora 39' },
    { value: 'Arch Linux', label: 'Arch Linux' },
];

export const FAKE_DRIVE_FILES = [
    { fileName: 'ubuntu-22.04-desktop-amd64.iso', osValue: 'Ubuntu 22.04', size: '4.6 GB' },
    { fileName: 'debian-11.7.0-amd64-netinst.iso', osValue: 'Debian 11', size: '388 MB' },
    { fileName: 'WinServer2022_eval.iso', osValue: 'Windows Server 2022', size: '5.2 GB' },
    { fileName: 'Fedora-Workstation-Live-x86_64-39.iso', osValue: 'Fedora 39', size: '2.1 GB' },
    { fileName: 'archlinux-2023.05.03-x86_64.iso', osValue: 'Arch Linux', size: '870 MB' },
];

export const initialVms: VirtualMachine[] = [
  {
    id: 'vm-1',
    name: 'web-server-01',
    os: 'Ubuntu 22.04',
    status: VMStatus.RUNNING,
    cpuCores: 4,
    memoryGB: 8,
    storageGB: 100,
    cpuUsage: 45,
    memoryUsage: 60,
    storageUsage: 25,
  },
  {
    id: 'vm-2',
    name: 'db-server-main',
    os: 'Debian 11',
    status: VMStatus.STOPPED,
    cpuCores: 8,
    memoryGB: 32,
    storageGB: 500,
    cpuUsage: 0,
    memoryUsage: 2,
    storageUsage: 40,
  },
  {
    id: 'vm-3',
    name: 'windows-dev-box',
    os: 'Windows Server 2022',
    status: VMStatus.STOPPED,
    cpuCores: 6,
    memoryGB: 16,
    storageGB: 256,
    cpuUsage: 0,
    memoryUsage: 5,
    storageUsage: 22,
  },
];