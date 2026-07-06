import type { ComponentType } from "react";

export type Icon = ComponentType<{
    size: number;
    strokeWidth: number;
    className: string;
}>;

export type StatsCardItem = {
    title: string;
    value: string;
    subtext: string;
    icon: Icon;
    textColor: string;
    borderColor: string;
};

export type ChartData = {
    label: string;
    value: number;
    color: string;
    bgColor: string;
    hoverColor: string;
};

export type DeleteModalState = {
    entity?: 'social' | 'issue' | 'strategy';
    id: number;
    title: string;
} | null;

export type AdminRole = 'Super Admin' | 'Admin';

export type AdminStatus = 'Active' | 'Inactive';

export type Admin = {
    id: number;
    name: string;
    email: string;
    contact: string;
    role: AdminRole;
    status: AdminStatus;
    profileImage: string | null;
    createdAt: string;
};
