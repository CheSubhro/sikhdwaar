
import { create } from "zustand";

const useAuthStore = create((set) => ({
    user: null,
    isAuthenticated: false,
    isCheckingAuth: true,

    setUser: (user) =>
        set({
            user,
            isAuthenticated: Boolean(user),
        }),

    clearAuth: () =>
        set({
            user: null,
            isAuthenticated: false,
        }),

    setCheckingAuth: (value) =>
        set({
            isCheckingAuth: value,
        }),
}));

export default useAuthStore;
