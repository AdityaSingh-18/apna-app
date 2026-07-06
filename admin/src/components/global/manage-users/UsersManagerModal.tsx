import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { ModalActions } from "@/components/ui/ModalActions";
import { DeleteModal } from "@/components/ui/DeleteModal";
import type {
    User,
    ManageUsersFormModalState,
    ManageUsersDeleteModalState,
} from "@/types/users";
import { Pencil, UserIcon } from "lucide-react";
import { FormTextArea } from "@/components/ui/FormTextArea";

type ManageUsersModalsProps = {
    modal?: ManageUsersFormModalState | ManageUsersDeleteModalState | null;
    onClose: () => void;
    onSaveUser?: (user: User) => void;
    onDeleteUser?: () => void;
};

export const ManageUsersModals = ({
    modal,
    onClose,
    onSaveUser,
    onDeleteUser,
}: ManageUsersModalsProps) => {
    if (!modal) return null;

    if (modal.type === "delete") {
        return (
            <DeleteModal
                modal={{ id: modal.user.id, title: modal.user.name }}
                itemType="Admin"
                onClose={onClose}
                onDelete={() => {
                    onDeleteUser?.();
                    onClose();
                }}
            />
        );
    }

    return (
        <Modal
            open
            title={modal.mode === "add" ? "Add New User" : "Edit User"}
            onClose={onClose}
        >
            <UserForm
                item={modal.user}
                onClose={onClose}
                onSave={(user) => {
                    onSaveUser?.(user);
                    onClose();
                }}
            />
        </Modal>
    );
};

function UserForm({
    item,
    onClose,
    onSave,
}: {
    item?: User;
    onClose: () => void;
    onSave: (user: User) => void;
}) {
    const [form, setForm] = useState<User>(
        item ?? {
            id: 0,
            name: "",
            email: "",
            password: "",
            title: "",
            age: undefined,
            contact: "",
            experienceYears: undefined,
            party: "",
            location: "",
            status: "Active",
        },
    );

    const disabled =
        form.name.trim().length === 0 ||
        form.email.trim().length === 0 ||
        form.contact.trim().length === 0 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file)    return;
    
        const reader = new FileReader();
        reader.onload = () => {
            setForm(prev => ({ ...prev, profileImage: reader.result as string }));
        };
        reader.readAsDataURL(file);
    };

    return (
        <form className="space-y-4 px-2">
            <div className="flex justify-center">
                <label className="group relative h-20 w-20 cursor-pointer rounded-full">
                    {form.profileImage ? (
                        <img
                            src={form.profileImage}
                            alt={form.name || 'Profile'}
                            className="h-20 w-20 rounded-full object-cover"
                        />
                    ) : (
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                            <UserIcon size={32} strokeWidth={1.75} />
                        </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center rounded-full bg-slate-900/0 text-transparent transition-colors group-hover:bg-slate-900/50 group-hover:text-white">
                        <Pencil size={18} strokeWidth={2} />
                    </div>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                    />
                </label>
            </div>
            <Input
                label="Full Name"
                value={form.name}
                onChange={(value) => setForm({ ...form, name: value })}
            />
        
            <Input
                label="Email Address"
                value={form.email}
                onChange={(value) => setForm({ ...form, email: value })}
            />

            {!item && (
                <Input
                    label="Password"
                    value={form.password ?? ""}
                    onChange={(value) => setForm({ ...form, password: value })}
                />
            )}

            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
                <Input
                    label="Contact"
                    value={form.contact}
                    onChange={(value) => setForm({ ...form, contact: value })}
                />
                <Input
                    label="Title"
                    value={form.title ?? ""}
                    onChange={(value) => setForm({ ...form, title: value })}
                />
            </div>

            <div className="grid gap-4 grid-cols-2 sm:grid-cols-3">
                <Input
                    label="Age"
                    value={form.age !== undefined ? String(form.age) : ""}
                    onChange={(value) =>
                        setForm({
                            ...form,
                            age: value ? Number(value) : undefined,
                        })
                    }
                />
                <Input
                    label="Experience (years)"
                    value={
                        form.experienceYears !== undefined
                            ? String(form.experienceYears)
                            : ""
                    }
                    onChange={(value) =>
                        setForm({
                            ...form,
                            experienceYears: value ? Number(value) : undefined,
                        })
                    }
                />
                <Select
                    label="Status"
                    value={form.status}
                    options={["Active", "Inactive"]}
                    onChange={(value) =>
                        setForm({ ...form, status: value as User["status"] })
                    }
                />
            </div>

            <Input
                label="Party"
                value={form.party ?? ""}
                onChange={(value) => setForm({ ...form, party: value })}
            />

            <FormTextArea
                label="Location"
                value={form.location ?? ""}
                onChange={(value) => setForm({ ...form, location: value })}
            />

            <ModalActions
                onClose={onClose}
                onSave={() => onSave(form)}
                disabled={disabled}
            />
        </form>
    );
}
