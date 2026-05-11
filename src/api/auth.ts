import axiosInstance from './axiosConfig';
import { LoginRequest, LoginResponse } from '../types/auth';

export const loginApi = async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await axiosInstance.post<LoginResponse>('/api/auth/login', credentials);
    return response.data;
};