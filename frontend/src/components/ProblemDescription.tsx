import React from 'react';

interface ProblemDescriptionProps {
    title: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    description: string;
    constraints: string[];
    examples: { input: string; output: string; explanation?: string }[];
}

const ProblemDescription: React.FC<ProblemDescriptionProps> = ({
    title, difficulty, description, constraints, examples
}) => {
    const difficultyColor = {
        'Easy': 'text-green-400 bg-green-400/10',
        'Medium': 'text-yellow-400 bg-yellow-400/10',
        'Hard': 'text-red-400 bg-red-400/10'
    }[difficulty];

    return (
        <div className="h-full overflow-auto bg-[#1e1e1e] border border-gray-700 rounded-md p-6 text-gray-200">
            <div className="flex items-center gap-4 mb-6">
                <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
                <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${difficultyColor}`}>
                    {difficulty}
                </span>
            </div>

            <div className="prose prose-invert max-w-none mb-8">
                <div dangerouslySetInnerHTML={{ __html: description }} />
            </div>

            <div className="space-y-6">
                {examples.map((example, index) => (
                    <div key={index} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                        <p className="font-semibold text-gray-300 mb-2">Example {index + 1}:</p>
                        <div className="font-mono text-sm space-y-2">
                            <p><span className="text-gray-500">Input:</span> {example.input}</p>
                            <p><span className="text-gray-500">Output:</span> {example.output}</p>
                            {example.explanation && (
                                <p><span className="text-gray-500">Explanation:</span> {example.explanation}</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-300 mb-3">Constraints:</h3>
                <ul className="list-disc list-inside space-y-1.5 text-sm font-mono text-gray-400 bg-gray-800/30 p-4 rounded-lg border border-gray-700/50">
                    {constraints.map((constraint, index) => (
                        <li key={index} dangerouslySetInnerHTML={{ __html: constraint }} />
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default ProblemDescription;
