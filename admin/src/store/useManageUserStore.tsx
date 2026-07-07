import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { User } from "@/types/users";

type ManageUserStore = {
    manageUser: User | null;
    setManageUser: (user: User | null) => void;
    clearManageUser: () => void;
};

export const useManageUserStore = create<ManageUserStore>()(
    persist(
        (set) => ({
            manageUser: null,

            setManageUser: (manageUser) =>
                set({
                    manageUser,
                }),

            clearManageUser: () =>
                set({
                    manageUser: null,
                }),
        }),
        {
            name: "manage-user-storage",
        }
    )
);
