import React from 'react';
import { ExecuteResponse } from '../types';
import { Terminal, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';

interface OutputConsoleProps {
    result: ExecuteResponse | null;
    isLoading: boolean;
    error: string | null;
}

const OutputConsole: React.FC<OutputConsoleProps> = ({ result, isLoading, error }) => {
    return (
        <div className="w-full h-full bg-[#1e1e1e] border border-gray-700 rounded-md flex flex-col overflow-hidden">
            <div className="bg-gray-800/80 px-4 py-2 border-b border-gray-700 flex items-center gap-2 text-sm text-gray-300 font-medium">
                <Terminal size={16} />
                Console Output
            </div>
            
            <div className="flex-1 p-4 overflow-auto font-mono text-sm">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-3">
                        <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                        <span>Executing code...</span>
                    </div>
                ) : error ? (
                    <div className="text-red-400">
                        <div className="flex items-center gap-2 mb-2 font-semibold">
                            <AlertCircle size={16} />
                            Execution Error
                        </div>
                        <pre className="whitespace-pre-wrap">{error}</pre>
                    </div>
                ) : result ? (
                    <div className="space-y-4">
                        {result.error ? (
                            <div className="text-red-400">
                                <div className="flex items-center gap-2 mb-2 font-semibold">
                                    <AlertCircle size={16} />
                                    Error
                                </div>
                                <pre className="whitespace-pre-wrap">{result.error}</pre>
                            </div>
                        ) : (
                            <div className="text-green-400">
                                <div className="flex items-center gap-2 mb-2 font-semibold">
                                    <CheckCircle2 size={16} />
                                    Success
                                </div>
                                <div className="text-gray-300">
                                    <span className="text-gray-500">Output:</span>
                                    <pre className="mt-1 whitespace-pre-wrap text-gray-200">{result.output || "No output"}</pre>
                                </div>
                            </div>
                        )}
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-4 pt-4 border-t border-gray-800">
                            <Clock size={12} />
                            Execution Time: {result.execution_time}
                        </div>
                    </div>
                ) : (
                    <div className="text-gray-500 flex h-full items-center justify-center italic">
                        Run your code to see the output here.
                    </div>
                )}
            </div>
        </div>
    );
};

export default OutputConsole;
