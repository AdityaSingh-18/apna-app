import { Mail } from 'lucide-react';

import { Panel } from '@/components/ui/Panel';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

import type { AddAdmin } from '@/types/admins';

type AddAdminTableProps = {
    addAdmin: AddAdmin[];
    onDelete: (id: number) => void;
};

export const AddAdminTable = ({
    addAdmin,
    onDelete,
}: AddAdminTableProps) => {
    return (
        <Panel>
            {addAdmin.length === 0 ? (
                <EmptyState
                    icon={Mail}
                    text="No Pending Admins"
                    subtext="All added admins have either registered or no new admin have been added yet."
                />
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px]">
                        <thead>
                            <tr className="border-b border-slate-200">
                                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Email
                                </th>

                                <th className="px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Status
                                </th>

                                <th className="px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Added On
                                </th>

                                <th className="px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {addAdmin.map(newAdmin => (
                                <tr
                                    key={newAdmin.id}
                                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                                >
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                                                <Mail
                                                    size={18}
                                                    className="text-amber-600"
                                                />
                                            </div>

                                            <span className="font-medium text-slate-800">
                                                {newAdmin.email}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="px-4 py-4 text-center">
                                        <Badge label="PENDING" tone="amber" />
                                    </td>

                                    <td className="px-4 py-4 text-center text-sm text-slate-600">
                                        {new Date(newAdmin.createdAt).toLocaleDateString()}
                                    </td>

                                    <td className="px-4 py-4">
                                        <div className="flex justify-center">
                                            <button
                                                type="button"
                                                onClick={() =>onDelete(newAdmin.id)}
                                                className="rounded-lg px-3 py-1.5 bg-red-100 text-red-600
                                                    hover:bg-red-600 hover:text-white font-semibold text-sm
                                                    transition-colors cursor-pointer
                                                "
                                            >
                                                Remove
                                            </button>
                                        </div>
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
