import { Mail } from 'lucide-react';

import { Panel } from '@/components/ui/Panel';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

import type { PendingAdmin } from '@/types/admins';
import { formatDate } from '@/utils';

type PendingAdminTableProps = {
    pendingAdmin: PendingAdmin[];
    onDelete: (admin: PendingAdmin) => void;
};

export const PendingAdminTable = ({
    pendingAdmin,
    onDelete,
}: PendingAdminTableProps) => {
    return (
        <Panel>
            {pendingAdmin.length === 0 ? (
                <EmptyState
                    icon={Mail}
                    text="No Pending Admins"
                    subtext="All added admins have either registered or no new admin have been added yet."
                />
            ) : (
                <>
                    <div className="md:hidden space-y-3 min-h-120">
                        {pendingAdmin.map((admin, index) => (
                            <div
                                key={admin.id}
                                className="rounded-xl border border-slate-200 p-4"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                                        <Mail
                                            size={18}
                                            className="text-amber-600"
                                        />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-xs font-semibold text-slate-500">
                                            #{index + 1}
                                        </p>

                                        <p className="truncate font-semibold text-slate-900">
                                            {admin.email}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 grid grid-cols-2 gap-3">
                                    <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                            Status
                                        </p>

                                        <div className="mt-1">
                                            <Badge
                                                label="PENDING"
                                                tone="amber"
                                            />
                                        </div>
                                    </div>

                                    <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                            Added On
                                        </p>

                                        <p className="mt-1 text-sm font-semibold text-slate-500">
                                            {formatDate(admin.createdAt)}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => onDelete(admin)}
                                    className="mt-4 w-full rounded-lg bg-red-100 px-3 py-2 text-red-600 
                                        transition-colors hover:bg-red-600 hover:text-white cursor-pointer
                                        border border-red-300
                                    "
                                >
                                    <span className="text-sm font-semibold">
                                        Delete
                                    </span>
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="hidden md:block min-h-120 xl:hidden">
                        <div className="hidden md:grid grid-cols-2 gap-4">
                            {pendingAdmin.map((admin, index) => (
                                <div
                                    key={admin.id}
                                    className="rounded-xl border border-slate-200 p-4"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                                            <Mail
                                                size={18}
                                                className="text-amber-600"
                                            />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs font-semibold text-slate-500">
                                                #{index + 1}
                                            </p>

                                            <p className="truncate font-semibold text-slate-900">
                                                {admin.email}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between">
                                        <Badge
                                            label="PENDING"
                                            tone="amber"
                                        />

                                        <span className="text-sm font-semibold text-slate-600">
                                            {formatDate(admin.createdAt)}
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => onDelete(admin)}
                                        className="mt-4 w-full rounded-lg bg-red-100 px-3 py-2 text-red-600
                                            transition-colors hover:bg-red-600 hover:text-white cursor-pointer
                                            border border-red-300
                                        "
                                    >
                                        <span className="text-sm font-semibold">
                                            Delete
                                        </span>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="hidden xl:block">
                        <div className="overflow-auto min-h-80 rounded-lg border border-slate-200">
                            <table className="w-full min-w-[700px]">
                                <thead className="bg-slate-100">
                                    <tr>
                                        <th className="px-4 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                                            #
                                        </th>

                                        <th className="px-4 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                            Email
                                        </th>

                                        <th className="px-4 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                                            Status
                                        </th>

                                        <th className="px-4 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                                            Added On
                                        </th>

                                        <th className="px-4 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                                            Action
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {pendingAdmin.map((admin, index) => (
                                        <tr
                                            key={admin.id}
                                            className="border-t border-slate-200 hover:bg-slate-50"
                                        >
                                            <td className="py-4 text-center font-semibold text-slate-600">
                                                {index + 1}
                                            </td>

                                            <td className="px-4 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                                                        <Mail
                                                            size={18}
                                                            className="text-amber-600"
                                                        />
                                                    </div>

                                                    <span className="font-semibold text-[15px] text-slate-700">
                                                        {admin.email}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-4 py-4 text-center">
                                                <Badge
                                                    label="PENDING"
                                                    tone="amber"
                                                />
                                            </td>

                                            <td className="px-4 py-4 text-center font-semibold text-sm text-slate-600">
                                                {formatDate(admin.createdAt)}
                                            </td>

                                            <td className="px-4 py-4 text-center">
                                                <button
                                                    type="button"
                                                    onClick={() => onDelete(admin)}
                                                    className="rounded-lg bg-red-100 px-2 py-1 text-red-500 
                                                        transition-colors hover:bg-red-600 hover:text-white 
                                                        border border-red-300 cursor-pointer
                                                    "
                                                >
                                                     <span className="text-[13px] font-semibold">
                                                        Delete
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
