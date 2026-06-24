import {
    CalendarDays,
    Edit,
    Mail,
    Phone,
    User,
    Pencil,
} from "lucide-react";

import { motion } from "framer-motion";

import { formatDate } from "@/utils";

import type { AdminProfileSettings } from "@/types/settings";

type SettingsProfileCardProps = {
    profile: AdminProfileSettings;
    onEdit: () => void;
    onProfileImageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onRemoveProfileImage: () => void;
};

export const SettingsProfileCard = ({
    profile,
    onEdit,
    onProfileImageChange,
    onRemoveProfileImage,
}: SettingsProfileCardProps) => {
    return (
        <motion.div
            transition={{
                duration: 0.18,
                ease: "easeOut",
            }}
            className="bg-white max-w-[700px] rounded-xl border border-slate-200 shadow-sm px-6 py-4 
                hover:border-slate-300 transition-colors"
        >
            <CardHeader title="Profile" onEdit={onEdit} />

            <div className="mt-3 space-y-4">
                <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                        <div className="relative group h-20 w-20">
                            {profile.profileImage ? (
                                <img
                                    src={profile.profileImage}
                                    alt={profile.name}
                                    className="h-20 w-20 rounded-full object-cover border-4 border-white shadow-lg shadow-slate-300"
                                />
                            ) : (
                                <div className="h-20 w-20 rounded-full border-4 border-white bg-slate-100 shadow-lg shadow-slate-300 
                                    flex items-center justify-center">
                                    <User className="h-10 w-10 text-slate-400" />
                                </div>
                            )}

                            <label
                                htmlFor="profile-image"
                                className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40
                                    opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity"
                            >
                                <Pencil className="h-5 w-5 text-white" />
                            </label>

                            <input
                                id="profile-image"
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={onProfileImageChange}
                            />
                        </div>

                        <button
                            type="button"
                            onClick={onRemoveProfileImage}
                            className={`mt-1 transition-colors ${
                                profile.profileImage
                                    ? "text-red-500 hover:text-red-600 cursor-pointer"
                                    : "invisible"
                            }`}
                        >
                            <span className="text-xs font-semibold">
                                Remove
                            </span>
                        </button>
                    </div>

                    <div className="flex flex-col justify-center h-20">
                        <p className="text-2xl font-semibold tracking-tight text-slate-900">
                            {profile.name}
                        </p>

                        <p className="mt-1 text-sm font-semibold tracking-wide text-blue-600">
                            {profile.role === "admin" ? "ADMIN" : "SUPER ADMIN"}
                        </p>
                    </div>
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                    <InfoBox 
                        icon={Mail} 
                        color="text-blue-500"
                        label="Email" 
                        value={profile.email} 
                    />

                    <InfoBox
                        icon={Phone}
                        color="text-green-500"
                        label="Phone Number"
                        value={profile.phoneNumber}
                    />

                    <InfoBox
                        icon={CalendarDays}
                        color="text-amber-500"
                        label="Joined On"
                        value={formatDate(profile.createdAt)}
                    />
                </div>
            </div>
        </motion.div>
    );
};

function CardHeader({ title, onEdit }: { title: string; onEdit: () => void }) {
    return (
        <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {title}
            </h2>

            <button
                type="button"
                onClick={onEdit}
                className="inline-flex items-center cursor-pointer gap-2 text-slate-700 rounded-lg font-semibold 
                    hover:bg-slate-100 transition-colors px-3 py-2"
            >
                <Edit size={16} />
                Edit
            </button>
        </div>
    );
}

function InfoBox({
    icon: Icon,
    color,
    label,
    value,
}: {
    icon: React.ComponentType<{
        size?: number;
        className?: string;
        strokeWidth?: number;
    }>;
    color: string;
    label: string;
    value: string;
}) {
    return (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2">
                <Icon size={16} strokeWidth={2.4} className={color} />

                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {label}
                </p>
            </div>

            <p className="mt-2 truncate text-sm font-semibold text-slate-900">
                {value}
            </p>
        </div>
    );
}
