import { create } from "zustand";

type TokenStore = {
    token: string | null;
    setToken: (token: string | null) => void;
    clearToken: () => void;
};

export const useTokenStore = create<TokenStore>((set) => ({
    token: null,

    setToken: (token) =>
        set({
            token,
        }),

    clearToken: () =>
        set({
            token: null,
        }),
}));
