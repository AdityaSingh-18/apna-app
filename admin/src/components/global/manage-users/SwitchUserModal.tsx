import { useNavigate } from "react-router-dom";
import { Search, Users } from "lucide-react";

import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";

import { useManageUserStore } from "@/store/useManageUserStore";

import { getInitials } from "@/utils";
import type { User } from "@/types/users";
import { useManageUsers } from "@/hooks/useManageUsers";

type SwitchUserModalProps = {
    open: boolean;
    onClose: () => void;
};

export const SwitchUserModal = ({
    open,
    onClose,
}: SwitchUserModalProps) => {

    const {
        loading,
        users,
        searchQuery,
        setSearchQuery,
    } = useManageUsers();

    return (
        <Modal
            open={open}
            onClose={onClose}
            title="Switch User"
            variant="center"
            size="max-w-4xl"
        >
            <p className="mb-5 text-sm text-slate-500">
                Select a user to manage their dashboard.
            </p>

            <div className="relative mb-5">
                <Search
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name, email, party or location..."
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-4 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-slate-500">
                    {users.length} {users.length === 1 ? "user" : "users"}
                </span>
            </div>

            <div className="max-h-[32rem] overflow-y-auto pr-1">
                {loading ? (
                    <UserCardSkeleton />
                ) : users.length === 0 ? (
                    <EmptyState
                        icon={Users}
                        text="No users found"
                        subtext={
                            searchQuery
                                ? `No users match "${searchQuery}".`
                                : "No users available."
                        }
                    />
                ) : (
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        {users.map((user) => (
                            <UserCard
                                key={user.id}
                                user={user}
                                onClose={onClose}
                            />
                        ))}
                    </div>
                )}
            </div>
        </Modal>
    );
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

type UserCardProps = {
    user: User;
    onClose: () => void;
};

const UserCard = ({ 
    user, 
    onClose
}: UserCardProps) => {

    const navigate = useNavigate();
    const { setManageUser } = useManageUserStore();
    
    const handleManage = (user: User) => {
        setManageUser(user);
        navigate(`/${user.id}/dashboard`);
        onClose();
    };

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-start justify-between gap-4">
                <div className="flex flex-1 gap-3">
                    {user.profileImage ? (
                        <img
                            src={user.profileImage}
                            alt={user.name}
                            className="h-14 w-14 shrink-0 rounded-full object-cover"
                        />
                    ) : (
                        <div
                            className={`${getAvatarColor(
                                user.name
                            )} flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-2xl font-bold`}
                        >
                            {getInitials(user.name)}
                        </div>
                    )}

                    <div className="min-w-0">
                        <p className="truncate text-lg font-semibold text-slate-700">
                            {user.name}
                        </p>

                        <p className="truncate text-sm text-slate-400">
                            {user.email}
                        </p>

                        {(user.title || user.party || user.location) && (
                            <div className="mt-1 flex flex-wrap gap-1 text-sm text-slate-500">
                                {user.title && <span>{user.title}</span>}
                                {user.title &&
                                    (user.party || user.location) && (
                                        <span>•</span>
                                    )}
                                {user.party && <span>{user.party}</span>}
                                {user.party && user.location && (
                                    <span>•</span>
                                )}
                                {user.location && <span>{user.location}</span>}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-col items-center justify-between gap-4">
                    <Badge
                        label={user.status}
                        tone={user.status === "Active" ? "green" : "red"}
                    />
                    <button
                        type="button"
                        onClick={() => handleManage(user)}
                        className="px-3 py-1 cursor-pointer shadow hover:shadow-lg rounded border-1 border-amber-200 
                            hover:border-amber-500 text-amber-500 transition-colors hover:bg-amber-500 hover:text-white"
                    >
                        <span className="text-sm font-semibold">
                            Manage
                        </span>    
                    </button>
                </div>
            </div>
        </div>
    );
};

const UserCardSkeleton = () => (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
            <div
                key={i}
                className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
                <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-1 gap-3">
                        <div className="h-14 w-14 shrink-0 rounded-full bg-slate-200" />

                        <div className="flex flex-1 flex-col">
                            <div className="h-5 w-40 rounded bg-slate-200" />

                            <div className="mt-2 h-4 w-56 rounded bg-slate-200" />

                            <div className="mt-3 flex gap-2">
                                <div className="h-4 w-20 rounded bg-slate-200" />
                                <div className="h-4 w-2 rounded-full bg-slate-200" />
                                <div className="h-4 w-16 rounded bg-slate-200" />
                                <div className="h-4 w-2 rounded-full bg-slate-200" />
                                <div className="h-4 w-20 rounded bg-slate-200" />
                            </div>
                        </div>
                    </div>

                    <div className="h-7 w-20 rounded-full bg-slate-200" />
                </div>

                <div className="mt-5">
                    <div className="h-10 w-24 rounded-lg bg-slate-200" />
                </div>
            </div>
        ))}
    </div>
);