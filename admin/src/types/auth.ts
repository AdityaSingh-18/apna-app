import type { Admin } from './admins';

export type LoginResponse = {
    success: boolean;
    result: {
        token: string;
        admin: Admin;
    };
};

export type CheckInvitationResponse = {
    success: boolean;
    result: {
        exists: boolean;
        registered: boolean;
    };
};

export type RegisterResponse = {
    success: boolean;
};
