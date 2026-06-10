import { useState } from 'react';

import { Modal } from '../../components/ui/Modal';
import type {
    CandidateProfile,
    KeyStrategy,
    MajorIssue,
    SocialAnalytics,
    WarRoomFormModalState,
} from '../../types/warRoom';

type WarRoomFormModalProps = {
    modal: WarRoomFormModalState;
    profile: CandidateProfile;
    onClose: () => void;
    onSaveProfile: (profile: CandidateProfile) => void;
    onSaveSocial: (item: SocialAnalytics) => void;
    onSaveIssue: (item: MajorIssue) => void;
    onSaveStrategy: (item: KeyStrategy) => void;
};

export function WarRoomFormModal({
    modal,
    profile,
    onClose,
    onSaveProfile,
    onSaveSocial,
    onSaveIssue,
    onSaveStrategy,
}: WarRoomFormModalProps) {
    if (!modal) {
        return null;
    }

    if (modal.type === 'profile') {
        return (
            <Modal
                open
                title="Edit Candidate Profile"
                onClose={onClose}
            >
                <ProfileForm
                    profile={profile}
                    onClose={onClose}
                    onSave={onSaveProfile}
                />
            </Modal>
        );
    }

    if (modal.type === 'social') {
        return (
            <Modal
                open
                title={modal.mode === 'add' ? 'Add Social Analytics' : 'Edit Social Analytics'}
                onClose={onClose}
            >
                <SocialForm
                    item={modal.item}
                    onClose={onClose}
                    onSave={onSaveSocial}
                />
            </Modal>
        );
    }

    if (modal.type === 'issue') {
        return (
            <Modal
                open
                title={modal.mode === 'add' ? 'Add Major Issue' : 'Edit Major Issue'}
                onClose={onClose}
            >
                <IssueForm
                    item={modal.item}
                    onClose={onClose}
                    onSave={onSaveIssue}
                />
            </Modal>
        );
    }

    return (
        <Modal
            open
            title={modal.mode === 'add' ? 'Add Key Strategy' : 'Edit Key Strategy'}
            onClose={onClose}
        >
            <StrategyForm
                item={modal.item}
                onClose={onClose}
                onSave={onSaveStrategy}
            />
        </Modal>
    );
}

function ProfileForm({
    profile,
    onClose,
    onSave,
}: {
    profile: CandidateProfile;
    onClose: () => void;
    onSave: (profile: CandidateProfile) => void;
}) {
    const [form, setForm] = useState<CandidateProfile>(profile);

    return (
        <FormShell
            onClose={onClose}
            onSave={() => onSave(form)}
        >
            <FormInput label="Name" value={form.name} onChange={value => setForm({ ...form, name: value })} />
            <FormInput label="Role" value={form.role} onChange={value => setForm({ ...form, role: value })} />
            <FormInput label="Location" value={form.location} onChange={value => setForm({ ...form, location: value })} />
            <FormInput label="Age" value={form.age} onChange={value => setForm({ ...form, age: value })} />
            <FormInput label="Experience" value={form.experience} onChange={value => setForm({ ...form, experience: value })} />
            <FormInput label="Type" value={form.type} onChange={value => setForm({ ...form, type: value })} />
        </FormShell>
    );
}

function SocialForm({
    item,
    onClose,
    onSave,
}: {
    item?: SocialAnalytics;
    onClose: () => void;
    onSave: (item: SocialAnalytics) => void;
}) {
    const [form, setForm] = useState<SocialAnalytics>(
        item ?? {
            id: Date.now(),
            platform: "",
            textColor: "",
            bgColor: "",
            followers: 0,
            weeklyChange: 0,
            trend: 'up',
        }
    );

    return (
        <FormShell
            onClose={onClose}
            onSave={() => onSave(form)}
        >
            <FormInput label="Platform" value={form.platform} onChange={value => setForm({ ...form, platform: value })} />
            <FormInput label="Followers" value={String(form.followers)} onChange={value => setForm({ ...form, followers: Number(value) || 0 })} />
            <FormInput label="Weekly Change" value={String(form.weeklyChange)} onChange={value => setForm({ ...form, weeklyChange: Number(value) || 0 })} />

            <FormSelect
                label="Trend"
                value={form.trend}
                options={['up', 'down']}
                onChange={value => setForm({ ...form, trend: value as SocialAnalytics['trend'] })}
            />
        </FormShell>
    );
}

function IssueForm({
    item,
    onClose,
    onSave,
}: {
    item?: MajorIssue;
    onClose: () => void;
    onSave: (item: MajorIssue) => void;
}) {
    const [form, setForm] = useState<MajorIssue>(
        item ?? {
            id: Date.now(),
            title: '',
            description: '',
            percentage: 0,
            mentions: '',
            status: 'Medium',
        }
    );

    return (
        <FormShell
            onClose={onClose}
            onSave={() => onSave(form)}
        >
            <FormInput label="Title" value={form.title} onChange={value => setForm({ ...form, title: value })} />
            <FormInput label="Description" value={form.description} onChange={value => setForm({ ...form, description: value })} />
            <FormInput label="Percentage" value={String(form.percentage)} onChange={value => setForm({ ...form, percentage: Number(value) || 0 })} />
            <FormInput label="Mentions" value={form.mentions} onChange={value => setForm({ ...form, mentions: value })} />

            <FormSelect
                label="Status"
                value={form.status}
                options={['High', 'Medium', 'Low']}
                onChange={value => setForm({ ...form, status: value as MajorIssue['status'] })}
            />
        </FormShell>
    );
}

function StrategyForm({
    item,
    onClose,
    onSave,
}: {
    item?: KeyStrategy;
    onClose: () => void;
    onSave: (item: KeyStrategy) => void;
}) {
    const [form, setForm] = useState<KeyStrategy>(
        item ?? {
            id: Date.now(),
            title: '',
            description: '',
            progress: 0,
            priority: 'Medium',
            status: 'Pending',
        }
    );

    return (
        <FormShell
            onClose={onClose}
            onSave={() => onSave(form)}
        >
            <FormInput label="Title" value={form.title} onChange={value => setForm({ ...form, title: value })} />
            <FormInput label="Description" value={form.description} onChange={value => setForm({ ...form, description: value })} />
            <FormInput label="Progress" value={String(form.progress)} onChange={value => setForm({ ...form, progress: Number(value) || 0 })} />

            <FormSelect
                label="Priority"
                value={form.priority}
                options={['High', 'Medium', 'Low']}
                onChange={value => setForm({ ...form, priority: value as KeyStrategy['priority'] })}
            />

            <FormSelect
                label="Status"
                value={form.status}
                options={['Active', 'Pending', 'Completed']}
                onChange={value => setForm({ ...form, status: value as KeyStrategy['status'] })}
            />
        </FormShell>
    );
}

function FormShell({
    children,
    onClose,
    onSave,
}: {
    children: React.ReactNode;
    onClose: () => void;
    onSave: () => void;
}) {
    return (
        <form className="space-y-4">
            {children}

            <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="text-slate-700 rounded-lg font-semibold hover:bg-slate-100 transition-colors px-4 py-2"
                >
                    Cancel
                </button>

                <button
                    type="button"
                    onClick={onSave}
                    className="bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 shadow-sm transition-colors px-4 py-2"
                >
                    Save
                </button>
            </div>
        </form>
    );
}

function FormInput({
    label,
    value,
    onChange,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
}) {
    return (
        <label className="block">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">
                {label}
            </span>

            <input
                value={value}
                onChange={event => onChange(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            />
        </label>
    );
}

function FormSelect({
    label,
    value,
    options,
    onChange,
}: {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
}) {
    return (
        <label className="block">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">
                {label}
            </span>

            <select
                value={value}
                onChange={event => onChange(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            >
                {options.map(option => (
                    <option
                        key={option}
                        value={option}
                    >
                        {option}
                    </option>
                ))}
            </select>
        </label>
    );
}
