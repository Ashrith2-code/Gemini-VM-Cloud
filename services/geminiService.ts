
import { GoogleGenAI, Type, GenerateContentResponse, Chat } from "@google/genai";
import type { VmSpec, VmConfig, VirtualMachine, TerminalLine } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });
const model = "gemini-2.5-flash";

const chats = new Map<string, Chat>();

const getVmConfigSchema = {
    type: Type.OBJECT,
    properties: {
        cpuUsage: {
            type: Type.NUMBER,
            description: "A plausible but fake CPU usage percentage for the VM in its current state. If stopped, this should be 0."
        },
        memoryUsage: {
            type: Type.NUMBER,
            description: "A plausible but fake memory usage percentage. If stopped, this should be a very small number like 1-5% representing cached data."
        },
        storageUsage: {
            type: Type.NUMBER,
            description: "A plausible but fake storage usage percentage, representing the OS and some initial files. Should be between 10-30%."
        },
    }
};

export const generateVmConfig = async (spec: VmSpec): Promise<VmConfig | null> => {
    try {
        const prompt = `
            Generate a plausible but fake set of resource statistics for a new virtual machine.
            The VM is named "${spec.name}" and runs ${spec.os}.
            It has ${spec.cpuCores} CPU cores, ${spec.memoryGB}GB RAM, and ${spec.storageGB}GB storage.
            The VM is currently in a 'stopped' state.
            Return the result as a JSON object with cpuUsage, memoryUsage, and storageUsage as percentages.
        `;

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: getVmConfigSchema
            }
        });

        const jsonString = response.text.trim();
        return JSON.parse(jsonString) as VmConfig;
    } catch (error) {
        console.error("Error generating VM config with Gemini:", error);
        return null;
    }
};

export const getBootMessages = async (vm: VirtualMachine) => {
    const prompt = `Simulate a realistic, but slightly condensed, boot-up sequence for a ${vm.os} server named ${vm.name}. Provide a series of 5-7 distinct boot messages that would appear in a console. The output should be a single block of text, with each message on a new line. Do not include any login prompt at the end.`;
    
    const response = await ai.models.generateContentStream({
        model: model,
        contents: prompt,
        config: {
            thinkingConfig: { thinkingBudget: 0 }
        }
    });

    return response;
};

export const getTerminalResponse = async (vm: VirtualMachine, history: TerminalLine[]): Promise<string> => {
    
    if (!chats.has(vm.id)) {
         const chat = ai.chats.create({
            model: model,
            config: {
                systemInstruction: `You are a simulated terminal for a ${vm.os} server named "${vm.name}". The user is logged in as 'user'. Respond realistically and concisely to Linux/Windows commands. If the command is not applicable for ${vm.os}, state that. Keep responses brief. Available fake files/directories are: /home/user/documents, /home/user/downloads, /var/log/syslog. A simple 'help' command should list some common commands like ls, cd, cat, echo, pwd, whoami.`
            }
        });
        chats.set(vm.id, chat);
    }
    
    const chat = chats.get(vm.id)!;
    const lastCommand = history[history.length-1].text;

    try {
        const response: GenerateContentResponse = await chat.sendMessage({ message: lastCommand });
        return response.text;
    } catch (error) {
        console.error("Error getting terminal response from Gemini:", error);
        return "Command execution failed. Please try again.";
    }
};
