export type UserStatus = 'Active' | 'Inactive';

export type User = {
    id: number;
    name: string;
    email: string;
    password?: string;
    title?: string;
    age?: number;
    contact: string;
    experienceYears?: number;
    party?: string;
    location?: string;
    profileImage?: string;
    status: UserStatus;
    createdAt?: string;
    updatedAt?: string;
};

export type ManageUsersFormModalState = {
    type: "user";
    mode: "add" | "edit";
    user?: User;
};

export type ManageUsersDeleteModalState = {
    type: "delete";
    user: User;
};

export type ManageUsersModalState =
    | ManageUsersFormModalState
    | ManageUsersDeleteModalState
    | null;
