import { UserCog } from 'lucide-react';

import { Panel } from '@/components/ui/Panel';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

import { formatDate, getInitials } from '@/utils';

import type { Admin } from '@/types/admins';

type AdminsTableProps = {
    admins: Admin[];
    onDelete: (admin: Admin) => void;
    onUpdateStatus: (admin: Admin) => void;
};

export const AdminsTable = ({
    admins,
    onDelete,
    onUpdateStatus,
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
                <>
                    <div className="lg:hidden min-h-120">
                        <div className="grid md:grid-cols-2 gap-4">
                            {admins.map(admin => (
                                <div
                                    key={admin.id}
                                    className="rounded-xl border border-slate-200 bg-white p-4"
                                >
                                    <div className="flex items-center gap-3">
                                        {admin.profileImage ? (
                                            <img
                                                src={admin.profileImage}
                                                alt={admin.name}
                                                className="h-12 w-12 rounded-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-12 w-12 items-center justify-center rounded-full 
                                                bg-blue-100 text-lg font-bold text-blue-600">
                                                {getInitials(admin.name)}
                                            </div>
                                        )}

                                        <div className="min-w-0 flex-1">
                                            <p className="truncate font-semibold text-slate-700">
                                                {admin.name}
                                            </p>

                                            <p className="break-all text-sm font-semibold text-slate-500">
                                                {admin.email}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 grid grid-cols-2 gap-3">
                                        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                                Contact
                                            </p>
    
                                            <div className="mt-1 text-sm font-semibold text-slate-500">
                                                {admin.phoneNumber}
                                            </div>
                                        </div>
    
                                        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                                Joined On
                                            </p>
    
                                            <p className="mt-1 text-sm font-semibold text-slate-500">
                                                {formatDate(admin.createdAt)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <Badge
                                                label={admin.status}
                                                tone={admin.status === 'active'
                                                    ? 'green'
                                                    : 'red'
                                                }
                                            />

                                            <button
                                                type="button"
                                                onClick={() => onUpdateStatus(admin)}
                                                className={`relative h-6 w-11 rounded-full transition-colors 
                                                    cursor-pointer ${admin.status === 'active'
                                                        ? 'bg-green-500'
                                                        : 'bg-slate-300'
                                                }`}
                                            >
                                                <span
                                                    className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full 
                                                        bg-white transition-transform ${admin.status === 'active'
                                                            ? 'translate-x-5'
                                                            : ''
                                                    }`}
                                                />
                                            </button>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => onDelete(admin)}
                                            className="rounded-lg bg-red-100 px-3 py-1 text-red-500 
                                                transition-colors hover:bg-red-600 hover:text-white 
                                                cursor-pointer border border-red-300"
                                        >
                                            <span className="text-sm font-semibold">
                                                Remove
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="hidden lg:block">
                        <div className="overflow-auto min-h-80 border border-slate-200 rounded-lg">
                            <table className="w-full min-w-[700px]">
                                <thead className="bg-slate-100 text-[11px] font-black uppercase 
                                    tracking-[0.18em] text-slate-500">
                                    <tr>
                                        <th className="py-4 w-[4%]">#</th>

                                        <th className="py-4 text-left w-[22%]">
                                            Admin
                                        </th>

                                        <th className="py-4 text-left w-[22%]">
                                            Email
                                        </th>

                                        <th className="py-4 text-left w-[12%]">
                                            Contact
                                        </th>

                                        <th className="py-4 text-center w-[12%]">
                                            Joined On
                                        </th>

                                        <th className="py-4 text-center w-[14%]">
                                            Status
                                        </th>

                                        <th className="py-4 text-center w-[12%]">
                                            Action
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {admins.map((admin, index) => (
                                        <tr
                                            key={admin.id}
                                            className="border-t border-slate-200 transition-colors hover:bg-slate-50"
                                        >
                                            <td className="py-4 text-center font-semibold text-slate-600">
                                                {index + 1}
                                            </td>

                                            <td className="py-4">
                                                <div className="flex items-center gap-3">
                                                    {admin.profileImage ? (
                                                        <img
                                                            src={admin.profileImage}
                                                            alt={admin.name}
                                                            className="h-10 w-10 rounded-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-10 w-10 items-center justify-center 
                                                            rounded-full bg-blue-100 text-sm font-bold text-blue-600">
                                                            {getInitials(admin.name)}
                                                        </div>
                                                    )}

                                                    <p className="font-semibold text-[15px] text-slate-900">
                                                        {admin.name}
                                                    </p>
                                                </div>
                                            </td>

                                            <td className="py-4 text-[15px] text-slate-500 font-semibold">
                                                {admin.email}
                                            </td>

                                            <td className="py-4 text-[15px] text-slate-500 font-semibold">
                                                {admin.phoneNumber}
                                            </td>

                                            <td className="py-4 text-[15px] text-center text-slate-500 font-semibold">
                                                {formatDate(admin.createdAt)}
                                            </td>

                                            <td className="py-4">
                                                <div className="flex items-center justify-center gap-3">
                                                    <Badge
                                                        label={admin.status}
                                                        tone={admin.status === 'active'
                                                            ? 'green'
                                                            : 'red'
                                                        }
                                                    />

                                                    <button
                                                        type="button"
                                                        onClick={() => onUpdateStatus(admin)}
                                                        className={`relative h-6 w-11 rounded-full transition-colors 
                                                            cursor-pointer ${admin.status === 'active'
                                                                ? 'bg-green-500'
                                                                : 'bg-slate-300'
                                                        }`}
                                                    >
                                                        <span
                                                            className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full 
                                                                bg-white transition-transform ${admin.status === 'active'
                                                                    ? 'translate-x-5'
                                                                    : ''
                                                                }
                                                            `}
                                                        />
                                                    </button>
                                                </div>
                                            </td>

                                            <td className="py-4 text-center">
                                                <button
                                                    type="button"
                                                    onClick={() => onDelete(admin)}
                                                    className="rounded-lg bg-red-100 px-2 py-1 text-red-500 
                                                        transition-colors hover:bg-red-600 hover:text-white 
                                                        cursor-pointer border border-red-300"
                                                >
                                                    <span className="text-[13px] font-semibold">
                                                        Remove
                                                    </span>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </Panel>
    );
};
