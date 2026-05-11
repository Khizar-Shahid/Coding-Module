"use client";

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Header from '../components/Header';
import ProblemDescription from '../components/ProblemDescription';
import OutputConsole from '../components/OutputConsole';
import { useExecution } from '../hooks/useExecution';

const CodeEditor = dynamic(() => import('../components/CodeEditor'), { ssr: false });

const DEFAULT_CODE: Record<string, string> = {
    python: `def twoSum(nums, target):\n    # Write your code here\n    pass\n\nprint(twoSum([2,7,11,15], 9))`,
    javascript: `function twoSum(nums, target) {\n    // Write your code here\n}\n\nconsole.log(twoSum([2,7,11,15], 9));`,
    cpp: `#include <iostream>\n#include <vector>\n\nusing namespace std;\n\nvector<int> twoSum(vector<int>& nums, int target) {\n    // Write your code here\n    return {};\n}\n\nint main() {\n    vector<int> nums = {2, 7, 11, 15};\n    vector<int> result = twoSum(nums, 9);\n    return 0;\n}`,
    java: `import java.util.*;\n\npublic class Main {\n    public static int[] twoSum(int[] nums, int target) {\n        // Write your code here\n        return new int[]{};\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {2, 7, 11, 15};\n        System.out.println(Arrays.toString(twoSum(nums, 9)));\n    }\n}`
};

const SAMPLE_PROBLEM = {
    title: "1. Two Sum",
    difficulty: "Easy" as const,
    description: "<p>Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to <code>target</code>.</p><p>You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the same element twice.</p><p>You can return the answer in any order.</p>",
    constraints: [
        "<code>2 <= nums.length <= 10<sup>4</sup></code>",
        "<code>-10<sup>9</sup> <= nums[i] <= 10<sup>9</sup></code>",
        "<code>-10<sup>9</sup> <= target <= 10<sup>9</sup></code>",
        "<strong>Only one valid answer exists.</strong>"
    ],
    examples: [
        {
            input: "nums = [2,7,11,15], target = 9",
            output: "[0,1]",
            explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
        },
        {
            input: "nums = [3,2,4], target = 6",
            output: "[1,2]"
        }
    ]
};

export default function Home() {
    const [language, setLanguage] = useState('python');
    const [code, setCode] = useState(DEFAULT_CODE['python']);
    const { run, submit, isLoading, result, error } = useExecution();

    const handleLanguageChange = (lang: string) => {
        setLanguage(lang);
        setCode(DEFAULT_CODE[lang]);
    };

    const handleRun = () => {
        run(language, code);
    };

    const handleSubmit = async () => {
        try {
            const res = await submit(language, code, 1);
            if (res.status === 'success') {
                alert("Submission Successful!");
            }
        } catch (e) {
            console.error("Submission failed");
        }
    };

    return (
        <div className="flex flex-col h-screen bg-gradient-to-b from-purple-800 to-purple-600 text-white">
            <Header
                language={language}
                setLanguage={handleLanguageChange}
                onRun={handleRun}
                onSubmit={handleSubmit}
                isExecuting={isLoading}
            />

            <main className="flex-1 flex flex-col overflow-hidden p-4 gap-4">
                {/* Editor Card */}
                <div className="flex-1 bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-lg">
                    <CodeEditor
                        language={language}
                        code={code}
                        onChange={(val) => setCode(val || '')}
                    />
                </div>
                {/* Output Console Card */}
                <div className="h-48 bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-lg">
                    <OutputConsole result={result} isLoading={isLoading} error={error} />
                </div>
            </main>
        </div>
    );
}
