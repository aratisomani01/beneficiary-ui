export interface LoginRequest {
    email: string;
    pwd: string;
}

export interface LoginResponse {
    success: boolean;
    message: string;
    bankerName: string;
}