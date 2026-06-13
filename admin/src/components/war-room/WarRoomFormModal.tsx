import { useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import { FormInput } from '../ui/FormInput';
import { FormSelect } from '../ui/FormSelect';
import { ModalActions } from '../ui/ModalAction';

import type {
    UserProfile,
    KeyStrategy,
    MajorIssue,
    SocialAnalytics,
    WarRoomFormModalState,
} from '@/types/warRoom';

type WarRoomFormModalProps = {
    modal?: WarRoomFormModalState;
    profile?: UserProfile;
    onClose?: () => void;
    onSaveProfile?: (profile: UserProfile) => void;
    onSaveSocial?: (item: SocialAnalytics) => void;
    onSaveIssue?: (item: MajorIssue) => void;
    onSaveStrategy?: (item: KeyStrategy) => void;
};

export const WarRoomFormModal = ({
    modal,
    profile,
    onClose,
    onSaveProfile,
    onSaveSocial,
    onSaveIssue,
    onSaveStrategy,
}: WarRoomFormModalProps) => {
    if (!modal)    return null;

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
    profile: UserProfile;
    onClose: () => void;
    onSave: (profile: UserProfile) => void;
}) {
    const [form, setForm] = useState<UserProfile>(profile);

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

            <ModalActions onClose={onClose} onSave={onSave} />
        </form>
    );
}
