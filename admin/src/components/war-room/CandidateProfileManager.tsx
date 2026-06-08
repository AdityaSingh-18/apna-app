import { Edit } from 'lucide-react';
import { motion } from 'framer-motion';

import type { CandidateProfile } from '../../types/warRoom';

type CandidateProfileManagerProps = {
    profile: CandidateProfile;
    onEdit: () => void;
};

export function CandidateProfileManager({
    profile,
    onEdit,
}: CandidateProfileManagerProps) {
    return (
        <motion.div
            whileHover={{
                y: -3,
            }}
            transition={{
                duration: 0.18,
                ease: 'easeOut',
            }}
            className="min-w-0 bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:border-slate-300 transition-colors"
        >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Candidate Profile
                    </p>

                    <h2 className="mt-2 truncate text-2xl font-bold tracking-tight text-slate-900">
                        {profile.name}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        {profile.role} • {profile.location}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onEdit}
                    className="inline-flex w-fit items-center gap-2 text-slate-700 rounded-lg font-semibold bg-slate-100 border border-slate-200 hover:bg-slate-200 transition-colors px-3 py-1.5 cursor-pointer"
                >
                    <Edit size={16} />
                    Edit
                </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <ProfileField label="Age" value={profile.age} />
                <ProfileField label="Experience" value={profile.experience} />
                <ProfileField label="Type" value={profile.type} />
                <ProfileField label="Location" value={profile.location} />
            </div>
        </motion.div>
    );
}

function ProfileField({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {label}
            </p>

            <p className="mt-1 truncate text-sm font-semibold text-slate-900">
                {value}
            </p>
        </div>
    );
}
