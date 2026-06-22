import {
    Shield,
    UserCog,
} from 'lucide-react';

import { Panel } from '@/components/ui/Panel';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { ActionButtons } from '@/components/ui/ActionButtons';

import type { Admin } from '@/types/admins';

type AdminsTableProps = {
    admins: Admin[];
    onDelete: (id: number) => void;
    onToggleStatus: (admin: Admin) => void;
};

export const AdminsTable = ({
    admins,
    onDelete,
    onToggleStatus,
}: AdminsTableProps) => {
    return (
        <Panel>
            {admins.length === 0 ? (
                <EmptyState
                    icon={UserCog}
                    text="No Admins Found"
                    subtext="There are currently no registered administrators."
                />
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px]">
                        <thead>
                            <tr className="border-b border-slate-200">
                                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Admin
                                </th>

                                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Email
                                </th>

                                <th className="px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Role
                                </th>

                                <th className="px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Status
                                </th>

                                <th className="px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Active
                                </th>

                                <th className="px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {admins.map(admin => (
                                <tr
                                    key={admin.id}
                                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                                >
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-3">
                                            {admin.profileImage ? (
                                                <img
                                                    src={admin.profileImage}
                                                    alt={admin.userName}
                                                    className="h-10 w-10 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
                                                    <Shield
                                                        size={18}
                                                        className="text-slate-500"
                                                    />
                                                </div>
                                            )}

                                            <div>
                                                <p className="font-semibold text-slate-900">
                                                    {admin.userName}
                                                </p>

                                                <p className="text-xs text-slate-500">
                                                    ID #{admin.id}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-4 py-4 text-sm text-slate-700">
                                        {admin.email}
                                    </td>

                                    <td className="px-4 py-4 text-center">
                                        <Badge
                                            label={
                                                admin.role === 'super_admin'
                                                    ? 'SUPER ADMIN'
                                                    : 'ADMIN'
                                            }
                                            tone={
                                                admin.role === 'super_admin'
                                                    ? 'amber'
                                                    : 'blue'
                                            }
                                        />
                                    </td>

                                    <td className="px-4 py-4 text-center">
                                        <Badge
                                            label={admin.status}
                                            tone={
                                                admin.status === 'active'
                                                    ? 'green'
                                                    : 'red'
                                            }
                                        />
                                    </td>

                                    <td className="px-4 py-4">
                                        <div className="flex justify-center">
                                            <button
                                                type="button"
                                                onClick={() => onToggleStatus(admin)}
                                                className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer
                                                    ${admin.status === 'active'
                                                        ? 'bg-green-500'
                                                        : 'bg-slate-300'
                                                    }
                                                `}
                                            >
                                                <span
                                                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform
                                                        ${admin.status === 'active'
                                                            ? 'translate-x-5'
                                                            : 'translate-x-0.5'
                                                        }
                                                    `}
                                                />
                                            </button>
                                        </div>
                                    </td>

                                    <td className="px-4 py-4">
                                        <ActionButtons
                                            onEdit={() => {}}
                                            onDelete={() => onDelete(admin.id)}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </Panel>
    );
};
