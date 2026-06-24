import { useEffect, useState } from 'react';

import { Mail } from 'lucide-react';

import { Modal } from '@/components/ui/Modal';
import { ModalActions } from '@/components/ui/ModalActions';

type AddAdminModalProps = {
    open: boolean;
    onClose: () => void;
    onSave: (email: string) => Promise<void>;
};

export const AddAdminModal = ({
    open,
    onClose,
    onSave,
}: AddAdminModalProps) => {
    const [email, setEmail] = useState('');

    useEffect(() => {
        if (!open) {
            setEmail('');
        }
    }, [open]);

    if (!open)     return null;

    const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const disabled = !emailRegex.test(email.trim());

    const handleAddAdmin = async () => {
        if (!emailRegex.test(email.trim())) {
            return;
        }

        await onSave(email.trim());
        
        setEmail('');
        onClose();
    };

    return (
        <Modal
            open={open}
            title="Add New Admin"
            onClose={onClose}
        >
            <div className="space-y-5">
                <div>
                    <p className="text-sm text-slate-500">
                        Add an email address to the new admin list. 
                        The added user will be able to register using this
                        email address.
                    </p>
                </div>

                <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                        Admin Email
                    </label>

                    <div className="relative">
                        <Mail
                            size={18}
                            className="absolute left-3 top-3 text-slate-400"
                        />

                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="admin@example.com"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5
                                pl-10 pr-4 outline-slate-300"
                        />
                    </div>
                </div>

                <ModalActions
                    onClose={onClose}
                    onSave={handleAddAdmin}
                    disabled={disabled}
                />
            </div>
        </Modal>
    );
};
