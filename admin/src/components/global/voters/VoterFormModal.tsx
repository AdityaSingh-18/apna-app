import { useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import { Input } from '../../ui/Input';
import { Select } from '../../ui/Select';
import { FormTextArea } from '../../ui/FormTextArea';
import { ModalActions } from '../../ui/ModalActions';

import type {
    Voter,
    VoterCategory,
    VoterFormModalState,
    VoterGender,
} from '@/types/voters';

type VoterFormModalProps = {
    modal: VoterFormModalState;
    onClose: () => void;
    onSave: (voter: Voter) => void;
};

export const VoterFormModal = ({
    modal,
    onClose,
    onSave,
}: VoterFormModalProps) => {
    if (!modal)     return null;

    const [form, setForm] = useState<Voter>(
        modal.voter ?? {
            name: '',
            age: 18,
            gender: 'M',
            contact: '',
            address: '',
            category: 'GEN',
        }
    );

    const disabled =
        form.name.trim().length === 0 ||
        form.address.trim().length === 0 ||
        form.age < 18 ||
        form.age > 120 ||
        !/^\d{10}$/.test(form.contact.trim());

    return (
        <Modal
            open
            title={modal.mode === 'add' ? 'Add Voter' : 'Edit Voter'}
            onClose={onClose}
        >
            <form className="space-y-4 px-2">
                <Input
                    label="Name"
                    value={form.name}
                    onChange={value => setForm({ ...form, name: value })}
                />

                <div className="grid gap-4 grid-cols-2">
                    <Input
                        label="Age"
                        value={String(form.age)}
                        onChange={value =>
                            setForm({
                                ...form,
                                age: Number(value),
                            })
                        }
                    />

                    <Select
                        label="Gender"
                        value={form.gender}
                        options={['M', 'F']}
                        onChange={value =>
                            setForm({
                                ...form,
                                gender: value as VoterGender,
                            })
                        }
                    />
                </div>

                <div className="grid gap-4 grid-cols-2">
                    <Input
                        label="Contact Number"
                        value={form.contact}
                        onChange={value => setForm({ ...form, contact: value })}
                    />

                    <Select
                        label="Category"
                        value={form.category}
                        options={['GEN', 'OBC', 'SC', 'ST']}
                        onChange={value =>
                            setForm({
                                ...form,
                                category: value as VoterCategory,
                            })
                        }
                    />
                </div>

                <FormTextArea
                    label="Address"
                    value={form.address}
                    onChange={value => setForm({ ...form, address: value })}
                />

                <ModalActions 
                    onClose={onClose} 
                    onSave={() => onSave(form)}
                    disabled={disabled} 
                />
            </form>
        </Modal>
    );
}
