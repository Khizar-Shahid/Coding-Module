export interface ExecuteRequest {
    language: string;
    code: string;
}

export interface ExecuteResponse {
    output: string;
    error: string;
    execution_time: string;
}
