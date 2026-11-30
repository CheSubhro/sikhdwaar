

import { useCallback } from "react";

import {
    loginAdmin,
    logoutAdmin,
    getCurrentAdmin,
} from "../services/authService";

import useAuthStore from "../store/authSlice";

const useAuth = () => {
    const user = useAuthStore((state) => state.user);
    const isAuthenticated = useAuthStore(
        (state) => state.isAuthenticated
    );
    const isCheckingAuth = useAuthStore(
        (state) => state.isCheckingAuth
    );

    const setUser = useAuthStore((state) => state.setUser);
    const clearAuth = useAuthStore((state) => state.clearAuth);
    const setCheckingAuth = useAuthStore(
        (state) => state.setCheckingAuth
    );

    const login = useCallback(
        async (credentials) => {
            const response = await loginAdmin(credentials);
            const loggedInUser = response?.data?.user;

            if (!loggedInUser) {
                throw new Error(
                    "Login response did not contain admin details."
                );
            }

            setUser(loggedInUser);
            return loggedInUser;
        },
        [setUser]
    );

    const logout = useCallback(async () => {
        try {
            await logoutAdmin();
        } finally {
            clearAuth();
        }
    }, [clearAuth]);

    const checkAuth = useCallback(async () => {
        setCheckingAuth(true);

        try {
            const response = await getCurrentAdmin();
            const currentUser = response?.data;

            if (!currentUser) {
                throw new Error("Admin session not found.");
            }

            setUser(currentUser);
            return currentUser;
        } catch {
            clearAuth();
            return null;
        } finally {
            setCheckingAuth(false);
        }
    }, [setCheckingAuth, setUser, clearAuth]);

    return {
        user,
        isAuthenticated,
        isCheckingAuth,
        login,
        logout,
        checkAuth,
    };
};

export default useAuth;
