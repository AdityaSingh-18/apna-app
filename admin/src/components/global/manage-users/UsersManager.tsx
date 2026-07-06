import { useNavigate } from "react-router-dom";
import { useManageUserStore } from "@/store/useManageUserStore";
import { 
    BadgeCheck, 
    Calendar, 
    Contact, 
    Plus, 
    Search, 
    Users 
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ActionButtons } from "@/components/ui/ActionButtons";
import { Badge } from "@/components/ui/Badge";
import { Panel } from "@/components/ui/Panel";
import { InfoBox } from "@/components/ui/InfoBox";
import { EmptyState } from "@/components/ui/EmptyState";

import { getInitials } from "@/utils/index";
import type { User } from "@/types/users";

type UsersManagerProps = {
    users: User[];
    recentUsers: User[];
    loading: boolean;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    onAddUser: () => void;
    onEditUser: (user: User) => void;
    onDeleteUser: (user: User) => void;
    onViewUser: (user: User) => void;
};

export const UsersManager = ({
    users,
    recentUsers,
    loading,
    searchQuery,
    onSearchChange,
    onAddUser,
    onEditUser,
    onDeleteUser,
    onViewUser,
}: UsersManagerProps) => {
    return (
        <div className="space-y-8">
            <SectionHeader
                title="All Users"
                description="Search, manage, and keep track of every user registered on the platform."
                border="border-blue-500"
            />

            <div className="flex flex-row gap-3 items-stretch sm:items-center">
                <div className="relative flex-1">
                    <Search
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search by name, email, party or location..."
                        className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 bg-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
                    />
                </div>
                <Button
                    label="Add New User"
                    icon={Plus}
                    onClick={onAddUser}
                    bgColor="blue"
                />
            </div>

            <Panel>
                {recentUsers.length > 0 && (
                    <section>
                        <SectionHeader
                            title="Recently Managed"
                            description="The last 5 users you added, edited, or removed."
                            border="border-orange-400"
                        />
                        <div className="grid gap-4 grid-cols lg:grid-cols-2">
                            {recentUsers.slice(0, 5).map((user) => (
                                <UserCard
                                    key={user.id}
                                    user={user}
                                    onEdit={onEditUser}
                                    onDelete={onDeleteUser}
                                    onView={onViewUser}
                                />
                            ))}
                        </div>
                    </section>
                )}

                <section className="overflow-x-auto min-h-[35rem]">
                    {loading ? (
                        <UserCardSkeleton />
                    ) : users.length === 0 ? (
                        <EmptyState
                            icon={Users}
                            text="No users found"
                            subtext={
                                searchQuery
                                    ? `No results for "${searchQuery}". Try a different search term.`
                                    : 'No users have been added yet. Click "Add New User" to get started.'
                            }
                        />
                    ) : (
                        <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
                            {users.map((user) => (
                                <UserCard
                                    key={user.id}
                                    user={user}
                                    onEdit={onEditUser}
                                    onDelete={onDeleteUser}
                                    onView={onViewUser}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </Panel>
        </div>
    );
};

type UserCardProps = {
    user: User;
    onEdit: (user: User) => void;
    onDelete: (user: User) => void;
    onView: (user: User) => void;
};

const avatarColors = [
    "bg-blue-100 text-blue-600",
    "bg-green-100 text-green-600",
    "bg-orange-100 text-orange-600",
    "bg-pink-100 text-pink-600",
    "bg-purple-100 text-purple-600",
    "bg-amber-100 text-amber-600",
];

const getAvatarColor = (name: string) =>
    avatarColors[name.charCodeAt(0) % avatarColors.length];

const UserCard = ({ 
    user, 
    onEdit, 
    onDelete, 
}: UserCardProps) => {
    const { setManageUser } = useManageUserStore();
    const navigate = useNavigate();

    const handleManage = (user: User) => {
        setManageUser(user);
        navigate(`/${user.id}/dashboard`);
    };

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-100">
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                    {user.profileImage ? 
                        <img
                            src={user.profileImage}
                            alt={user.name}
                            className="h-14 w-14 text-xl shrink-0 rounded-full object-cover"
                        />
                    :
                        <div className={`${getAvatarColor(user.name)} h-14 w-14 text-2xl flex shrink-0 items-center justify-center rounded-full font-bold`} >
                            {getInitials(user.name)}
                        </div>
                    }

                    <div className="flex flex-col">
                        <p className="truncate text-xl font-semibold text-slate-700">
                            {user.name}
                        </p>
                        <p className="truncate text-[13px] font-medium text-slate-400">
                            {user.email}
                        </p>
                    </div>
                </div>
                <ActionButtons
                    onEdit={() => onEdit(user)}
                    onDelete={() => onDelete(user)}
                />
            </div>
            <div className="px-2">
                {(user.title || user.party || user.location) && (
                    <div className="mt-3 flex flex-wrap gap-1.5 text-sm font-medium text-slate-600">
                        {user.title && <span>{user.title}</span>}
                        {user.title && (user.party || user.location) && <span>·</span>}
                        {user.party && <span>{user.party}</span>}
                        {user.party && user.location && <span>·</span>}
                        {user.location && <span>{user.location}</span>}
                    </div>
                )}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
                <InfoBox
                    icon={Calendar}
                    color="text-blue-500"
                    label="Age"
                    value={user.age !== undefined ? String(user.age) : "—"}
                />
                <InfoBox 
                    icon={Contact}
                    color="text-green-500"
                    label="Contact"
                    value={user.contact}
                />
                <InfoBox
                    icon={BadgeCheck}
                    color="text-amber-500"
                    label="Experience"
                    value={
                        user.experienceYears !== undefined
                            ? `${user.experienceYears} yrs`
                            : "—"
                    }
                />
            </div>

            <div className="flex justify-between items-center gap-4 mt-4">
                <Badge 
                    label={user.status} 
                    tone={user.status === "Active" ? "green" : "red"}
                />
                <button
                    type="button"
                    onClick={() => handleManage(user)}
                    className="px-3 py-1 cursor-pointer shadow hover:shadow-lg rounded border-2 border-amber-200 hover:border-amber-500 text-amber-500 transition-colors hover:bg-amber-500 hover:text-white"
                >
                    <span className="text-sm font-semibold">
                        Manage
                    </span>    
            </button>
            </div>
        </div>
    );
};

const UserCardSkeleton = () => (
    <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
            <div
                key={i}
                className="animate-pulse rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-100"
            >
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                        <div className="h-14 w-14 shrink-0 rounded-full bg-slate-200" />

                        <div className="flex flex-col space-y-2">
                            <div className="h-5 w-40 rounded bg-slate-200" />
                            <div className="h-4 w-52 rounded bg-slate-200" />
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <div className="h-8 w-8 rounded-lg bg-slate-200" />
                        <div className="h-8 w-8 rounded-lg bg-slate-200" />
                    </div>
                </div>

                <div className="mt-3 flex gap-2 px-2">
                    <div className="h-4 w-24 rounded bg-slate-200" />
                    <div className="h-4 w-2 rounded-full bg-slate-200" />
                    <div className="h-4 w-20 rounded bg-slate-200" />
                    <div className="h-4 w-2 rounded-full bg-slate-200" />
                    <div className="h-4 w-24 rounded bg-slate-200" />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                    {[...Array(3)].map((_, idx) => (
                        <div
                            key={idx}
                            className="rounded-lg border border-slate-100 p-3"
                        >
                            <div className="flex gap-1 items-center">
                                <div className="h-5 w-5 rounded bg-slate-200" />
                                <div className="h-5 w-20 rounded bg-slate-200" />
                            </div>
                            <div className="mt-2 h-6 w-24 rounded bg-slate-200" />
                        </div>
                    ))}
                </div>

                <div className="mt-4 flex items-center justify-between">
                    <div className="h-7 w-20 rounded-lg bg-slate-200" />
                    <div className="h-8 w-24 rounded bg-slate-200" />
                </div>
            </div>
        ))}
    </div>
);
