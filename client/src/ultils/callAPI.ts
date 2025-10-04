import axios from 'axios';
import type { SigninForm, LoginForm, AuthResponse } from '../interface/interface';

export const api = axios.create({
    baseURL: 'http://localhost:8080',
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' },
});

export const authApi = {
    signup: async (userData: SigninForm): Promise<AuthResponse> => {
        const response = await api.post('/users', userData);
        return {
            user: response.data,
            token: 'fake-jwt-token-' + response.data.id,
        };
    },

    login: async (credentials: LoginForm): Promise<AuthResponse> => {
        const response = await api.get('/users', {
            params: {
                email: credentials.email,
                password: credentials.password,
            },
        });

        if (response.data.length === 0) {
            throw new Error('Email hoặc mật khẩu không đúng');
        }

        return {
            user: response.data[0],
            token: 'fake-jwt-token',
        };
    },

    logout: async (): Promise<void> => {
        return Promise.resolve();
    },
};
