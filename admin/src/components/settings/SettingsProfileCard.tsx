import { Edit, Mail, Phone, ShieldUser } from 'lucide-react';
import { motion } from 'framer-motion';

import type { AdminProfileSettings } from '../../types/settings';

type SettingsProfileCardProps = {
    profile: AdminProfileSettings;
    onEdit: () => void;
};

export function SettingsProfileCard({
    profile,
    onEdit,
}: SettingsProfileCardProps) {
    return (
        <motion.div
            whileHover={{
                y: -3,
            }}
            transition={{
                duration: 0.18,
                ease: 'easeOut',
            }}
            className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:border-slate-300 transition-colors"
        >
            <CardHeader
                title="Admin Profile"
                description="Basic account details used in the admin panel."
                onEdit={onEdit}
            />

            <div className="mt-6 space-y-4">
                <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Name
                    </p>

                    <p className="mt-1 text-xl font-bold tracking-tight text-slate-900">
                        {profile.name}
                    </p>

                    <p className="mt-1 text-sm font-semibold text-blue-600">
                        {profile.role}
                    </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                    <InfoBox
                        icon={Mail}
                        label="Email"
                        value={profile.email}
                    />

                    <InfoBox
                        icon={Phone}
                        label="Phone"
                        value={profile.phone}
                    />

                    <InfoBox
                        icon={ShieldUser}
                        label="Access Level"
                        value="Full Access"
                    />
                </div>
            </div>
        </motion.div>
    );
}

function CardHeader({
    title,
    description,
    onEdit,
}: {
    title: string;
    description: string;
    onEdit: () => void;
}) {
    return (
        <div className="flex items-start justify-between gap-4">
            <div>
                <h2 className="text-base font-bold tracking-tight text-slate-900">
                    {title}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    {description}
                </p>
            </div>

            <button
                type="button"
                onClick={onEdit}
                className="inline-flex items-center gap-2 text-slate-700 rounded-lg font-semibold hover:bg-slate-100 transition-colors px-3 py-2"
            >
                <Edit size={16} />
                Edit
            </button>
        </div>
    );
}

function InfoBox({
    icon: Icon,
    label,
    value,
}: {
    icon: React.ComponentType<{
        size?: number;
        className?: string;
        strokeWidth?: number;
    }>;
    label: string;
    value: string;
}) {
    return (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2">
                <Icon
                    size={16}
                    strokeWidth={2.4}
                    className="text-slate-500"
                />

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
