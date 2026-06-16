import { useState } from 'react';
import { CircleAlert, Plus } from 'lucide-react';

import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { Panel } from '../ui/Panel';
import { ActionButtons } from '../ui/ActionButtons';
import { ProgressBar } from '../charts/ProgressBar';
import { Badge } from '../ui/Badge';
import { WarRoomFormModal } from './WarRoomFormModal';
import { DeleteModal } from '../ui/DeleteModal';
import { EmptyState } from '../ui/EmptyState';

import type { MajorIssue, WarRoomFormModalState } from '@/types/warRoom';
import type { DeleteModalState } from '@/types';

type MajorIssuesManagerProps = {
    issues: MajorIssue[];
    loading: boolean;

    onCreateIssue: (item: MajorIssue) => Promise<void>;
    onUpdateIssue: (id: number, item: MajorIssue) => Promise<void>;
    onDeleteIssue: (id: number) => Promise<void>;

    onHighestIssueChange?: (value: number) => void;
};

export const MajorIssuesManager = ({
    issues,
    loading,

    onCreateIssue,
    onUpdateIssue,
    onDeleteIssue,
}: MajorIssuesManagerProps) => {
    const [formModal, setFormModal] = useState<WarRoomFormModalState>(null);
    const [deleteModal, setDeleteModal] = useState<DeleteModalState>(null);

    async function handleSaveIssue(item: MajorIssue) {
        try {
            if (item.id) {
                await onUpdateIssue(item.id, item);
            } else {
                await onCreateIssue(item);
            }
        } catch (err) {
            console.error('Save issue failed', err);
        }

        setFormModal(null);
    }

    async function handleDeleteIssue() {
        if (!deleteModal) return;

        try {
            await onDeleteIssue(deleteModal.id);
        } catch (err) {
            console.error('Delete issue failed', err);
        }

        setDeleteModal(null);
    }

    return (
        <>
            <SectionHeader
                title="Major Issues Manager"
                description="Track high-impact public concerns and campaign issues."
                border="border-red-500"
                action={
                    <Button
                        label="Add"
                        icon={Plus}
                        onClick={() =>
                            setFormModal({
                                type: 'issue',
                                mode: 'add',
                            })
                        }
                        bgColor="blue"
                    />
                }
            />

            <Panel>
                {loading ? (
                    <p className="text-slate-500 p-6">Loading issues...</p>
                ) : issues.length > 0 ? (
                    <div className="min-h-[25rem] max-h-[40rem] overflow-y-auto">
                        <div className="grid gap-6 lg:grid-cols-2">
                            {issues.map(issue => (
                                <div
                                    key={issue.id}
                                    className="rounded-lg border p-4 shadow-md"
                                >
                                    <div className="flex justify-between">
                                        <div>
                                            <p className="text-lg font-semibold">
                                                {issue.title}
                                            </p>

                                            <Badge
                                                label={issue.status}
                                                tone={
                                                    issue.status === 'High'
                                                        ? 'red'
                                                        : issue.status === 'Medium'
                                                        ? 'amber'
                                                        : 'slate'
                                                }
                                            />

                                            <p className="text-sm text-slate-500">
                                                {issue.description}
                                            </p>

                                            <p className="text-xs text-slate-500">
                                                {issue.mentions}
                                            </p>
                                        </div>

                                        <ActionButtons
                                            onEdit={() =>
                                                setFormModal({
                                                    type: 'issue',
                                                    mode: 'edit',
                                                    item: issue,
                                                })
                                            }
                                            onDelete={() =>
                                                setDeleteModal({
                                                    entity: 'issue',
                                                    id: issue.id,
                                                    title: issue.title,
                                                })
                                            }
                                        />
                                    </div>

                                    <div className="mt-4">
                                        <ProgressBar
                                            value={issue.percentage}
                                            bgColor={
                                                issue.percentage >= 90
                                                    ? 'bg-red-500'
                                                    : issue.percentage >= 70
                                                    ? 'bg-amber-500'
                                                    : 'bg-blue-600'
                                            }
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <EmptyState
                        text="No Major Issues Found"
                        subtext="Add issues to start tracking."
                        icon={CircleAlert}
                    />
                )}
            </Panel>

            <WarRoomFormModal
                modal={formModal}
                onClose={() => setFormModal(null)}
                onSaveIssue={handleSaveIssue}
            />

            <DeleteModal
                modal={deleteModal}
                itemType="Item"
                onClose={() => setDeleteModal(null)}
                onDelete={handleDeleteIssue}
            />
        </>
    );
};
