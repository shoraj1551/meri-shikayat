/**
 * Authentication API service
 */

import apiClient from './client.js';

export const authService = {
    /**
     * Register a new user
     */
    async register(userData) {
        const response = await apiClient.post('/auth/register', userData);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    },

    /**
     * Login user
     */
    async login(identifier, password, userType = null) {
        const credentials = { identifier, password };
        if (userType) {
            credentials.userType = userType;
        }
        const response = await apiClient.post('/auth/login', credentials);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    },

    /**
     * Get current user
     */
    async getCurrentUser() {
        const response = await apiClient.get('/auth/me');
        return response.data;
    },

    /**
     * Logout user
     */
    async logout() {
        localStorage.removeItem('token');
        const response = await apiClient.post('/auth/logout');
        return response.data;
    },

    /**
     * Request password reset OTP
     */
    async requestPasswordReset(identifier) {
        const response = await apiClient.post('/auth/forgot-password', { identifier });
        return response.data;
    },

    /**
     * Verify password reset OTP and obtain a short-lived reset token
     */
    async verifyResetOtp(identifier, otp) {
        const response = await apiClient.post('/auth/verify-reset-otp', { identifier, otp });
        return response.data;
    },

    /**
     * Reset password using the verified reset token
     */
    async resetPassword(resetToken, newPassword) {
        const response = await apiClient.post('/auth/reset-password', { resetToken, newPassword });
        return response.data;
    },

    /**
     * Read the cached user profile synchronously from localStorage
     */
    getStoredUser() {
        try {
            const raw = localStorage.getItem('user');
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return null;
            return { ...parsed, _id: parsed._id || parsed.id };
        } catch {
            return null;
        }
    },

    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
        return !!localStorage.getItem('token');
    }
};
