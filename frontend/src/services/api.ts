import axios from 'axios';
import { ExecuteRequest, ExecuteResponse } from '../types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: API_URL,
});

export const executeCode = async (data: ExecuteRequest): Promise<ExecuteResponse> => {
    const response = await api.post<ExecuteResponse>('/execute', data);
    return response.data;
};

export const submitCode = async (data: any): Promise<any> => {
    const response = await api.post('/submit', data);
    return response.data;
};
