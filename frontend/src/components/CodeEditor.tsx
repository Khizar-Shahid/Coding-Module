import React from 'react';
import Editor from '@monaco-editor/react';

interface CodeEditorProps {
    language: string;
    code: string;
    onChange: (value: string | undefined) => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ language, code, onChange }) => {
    // Monaco languages maps
    const mapLanguage = (lang: string) => {
        switch (lang) {
            case 'python': return 'python';
            case 'javascript': return 'javascript';
            case 'cpp': return 'cpp';
            case 'java': return 'java';
            default: return 'python';
        }
    };

    return (
        <div className="w-full h-full rounded-md overflow-hidden border border-gray-700 bg-[#1e1e1e]">
            <Editor
                height="100%"
                language={mapLanguage(language)}
                theme="vs-dark"
                value={code}
                onChange={onChange}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineHeight: 24,
                    padding: { top: 16, bottom: 16 },
                    scrollBeyondLastLine: false,
                    smoothScrolling: true,
                    cursorBlinking: "smooth",
                    cursorSmoothCaretAnimation: "on",
                    formatOnPaste: true,
                }}
                loading={<div className="flex justify-center items-center h-full text-gray-400">Loading editor...</div>}
            />
        </div>
    );
};

export default CodeEditor;
