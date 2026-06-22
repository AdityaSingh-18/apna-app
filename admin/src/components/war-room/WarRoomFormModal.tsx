import { useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import { FormInput } from '../ui/FormInput';
import { FormSelect } from '../ui/FormSelect';
import { FormTextArea } from '../ui/FormTextArea';
import { ModalActions } from '../ui/ModalActions';

import type {
    KeyStrategy,
    MajorIssue,
    WarRoomFormModalState,
} from '@/types/warRoom';

type WarRoomFormModalProps = {
    modal?: WarRoomFormModalState;
    onClose?: () => void;
    onSaveIssue?: (item: MajorIssue) => void;
    onSaveStrategy?: (item: KeyStrategy) => void;
};

export const WarRoomFormModal = ({
    modal,
    onClose,
    onSaveIssue,
    onSaveStrategy,
}: WarRoomFormModalProps) => {
    if (!modal)    return null;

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
            title: '',
            description: '',
            percentage: 0,
            mentions: 0,
            status: 'Medium',
        }
    );

    return (
        <form className="space-y-4 px-2">
            <FormInput 
                label="Title" 
                value={form.title} 
                onChange={value => setForm({ ...form, title: value })} 
            />
            
            <FormTextArea 
                label="Description" 
                value={form.description} 
                onChange={value => setForm({ ...form, description: value })} 
            />
            
            <div className="grid gap-4 grid-cols-3">
                <FormInput 
                    label="Percentage" 
                    value={String(form.percentage)} 
                    onChange={value => setForm({ ...form, percentage: Number(value) || 0 })} 
                />
                
                <FormInput 
                    label="Mentions" 
                    value={String(form.mentions)} 
                    onChange={value => setForm({ ...form, mentions: Number(value) })} 
                />

                <FormSelect
                    label="Status"
                    value={form.status}
                    options={['High', 'Medium', 'Low']}
                    onChange={value => setForm({ ...form, status: value as MajorIssue['status'] })}
                />
            </div>

            <ModalActions onClose={onClose} onSave={() => onSave(form)} />
        </form>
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
            title: '',
            description: '',
            progress: 0,
            priority: 'Medium',
            status: 'Pending',
        }
    );

    return (
        <form className="space-y-4 px-2">
            <FormInput 
                label="Title" 
                value={form.title} 
                onChange={value => setForm({ ...form, title: value })} 
            />
            
            <FormTextArea 
                label="Description" 
                value={form.description} 
                onChange={value => setForm({ ...form, description: value })} 
            />

            <div className="grid gap-4 grid-cols-3">
                <FormInput 
                    label="Progress" 
                    value={String(form.progress)} 
                    onChange={value => setForm({ ...form, progress: Number(value) || 0 })} 
                />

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
            </div>

            <ModalActions onClose={onClose} onSave={() => onSave(form)} />
        </form>
    );
}
