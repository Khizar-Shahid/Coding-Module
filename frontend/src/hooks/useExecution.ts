import { useState } from 'react';
import { executeCode, submitCode } from '../services/api';
import { ExecuteResponse } from '../types';

export const useExecution = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<ExecuteResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const run = async (language: string, code: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const res = await executeCode({ language, code });
            setResult(res);
        } catch (err: any) {
            setError(err.response?.data?.detail || err.message || 'An error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    const submit = async (language: string, code: string, question_id: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const res = await submitCode({ language, code, question_id });
            return res;
        } catch (err: any) {
            setError(err.response?.data?.detail || err.message || 'An error occurred');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }

    return { run, submit, isLoading, result, error };
};
