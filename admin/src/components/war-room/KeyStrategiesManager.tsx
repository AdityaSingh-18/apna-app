import { useEffect, useState } from 'react';
import { Plus, Target } from 'lucide-react';

import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { Panel } from '../ui/Panel';
import { ActionButtons } from '../ui/ActionButtons';
import { ProgressBar } from '../charts/ProgressBar';
import { Badge } from '../ui/Badge';
import { DeleteModal } from '../ui/DeleteModal';
import { WarRoomFormModal } from './WarRoomFormModal';
import { EmptyState } from '../ui/EmptyState';

import { keyStrategies, userProfile } from '@/data/warRoomData';

import type {
    KeyStrategy,
    WarRoomFormModalState,
} from '@/types/warRoom';
import type { DeleteModalState } from '@/types';

type StrategyStats = {
    activeStrategies: number;
    averageStrategyProgress: number;
};

type KeyStrategiesManagerProps = {
    onStrategyStatsChange?: (stats: StrategyStats) => void;
};

export const KeyStrategiesManager = ({
    onStrategyStatsChange,
}: KeyStrategiesManagerProps) => {
    const [strategies, setStrategies] = useState<KeyStrategy[]>(keyStrategies);
    const [formModal, setFormModal] = useState<WarRoomFormModalState>(null);
    const [deleteModal, setDeleteModal] = useState<DeleteModalState>(null);

    useEffect(() => {
        const activeStrategies = strategies.filter(
            strategy => strategy.status === 'Active'
        ).length;

        const averageStrategyProgress = strategies.length
            ? Math.round(
                  strategies.reduce(
                      (total, strategy) => total + strategy.progress,
                      0
                  ) / strategies.length
              )
            : 0;

        onStrategyStatsChange?.({
            activeStrategies,
            averageStrategyProgress,
        });
    }, [strategies, onStrategyStatsChange]);

    function handleSaveStrategy(item: KeyStrategy) {
        if (formModal?.type === 'strategy' && formModal.mode === 'edit') {
            setStrategies(current =>
                current.map(strategy =>
                    strategy.id === item.id ? item : strategy
                )
            );
        } else {
            setStrategies(current => [
                ...current,
                {
                    ...item,
                    id: Date.now(),
                },
            ]);
        }

        setFormModal(null);
    }

    function handleDeleteStrategy() {
        if (!deleteModal) {
            return;
        }

        setStrategies(current =>
            current.filter(strategy => strategy.id !== deleteModal.id)
        );

        setDeleteModal(null);
    }

    return (
        <>
            <SectionHeader
                title="Key Strategies"
                description="Plan, update, and track campaign strategies based on priority, status, and progress."
                border="border-amber-500"
                action={
                    <Button
                        label="Add"
                        icon={Plus}
                        onClick={() =>
                            setFormModal({
                                type: 'strategy',
                                mode: 'add',
                            })
                        }
                        bgColor="blue"
                    />
                }
            />

            <Panel>
                {strategies.length > 0 ?  
                    <div className="min-h-[25rem] max-h-[40rem] overflow-y-auto">
                        <div className="grid content-start items-start gap-6 lg:grid-cols-2">
                            {strategies.map(strategy => (
                                <div
                                    key={strategy.id}
                                    className="h-fit self-start rounded-lg border border-slate-200 p-4 shadow-lg shadow-slate-200 sm:p-6"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex flex-col gap-2">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <p className="text-[17px] font-semibold text-slate-700">
                                                    {strategy.title}
                                                </p>

                                                <Badge
                                                    label={strategy.priority}
                                                    tone={
                                                        strategy.priority === 'High'
                                                            ? 'red'
                                                            : strategy.priority ===
                                                                'Medium'
                                                                ? 'amber'
                                                                : 'slate'
                                                    }
                                                />

                                                <Badge
                                                    label={strategy.status}
                                                    tone={
                                                        strategy.status === 'Active'
                                                            ? 'green'
                                                            : strategy.status ===
                                                                'Completed'
                                                                ? 'blue'
                                                                : 'slate'
                                                    }
                                                />
                                            </div>

                                            <p className="text-sm leading-4 text-slate-500">
                                                {strategy.description}
                                            </p>
                                        </div>

                                        <ActionButtons
                                            onEdit={() =>
                                                setFormModal({
                                                    type: 'strategy',
                                                    mode: 'edit',
                                                    item: strategy,
                                                })
                                            }
                                            onDelete={() =>
                                                setDeleteModal({
                                                    entity: 'strategy',
                                                    id: strategy.id,
                                                    title: strategy.title,
                                                })
                                            }
                                        />
                                    </div>

                                    <div className="mt-6">
                                        <div className="mb-2 flex items-center justify-between">
                                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                                Progress
                                            </span>

                                            <span className="text-sm font-bold text-slate-900">
                                                {strategy.progress}%
                                            </span>
                                        </div>

                                        <ProgressBar
                                            value={strategy.progress}
                                            bgColor={
                                                strategy.progress >= 80
                                                    ? 'bg-green-500'
                                                    : strategy.progress >= 60
                                                        ? 'bg-blue-600'
                                                        : 'bg-amber-500'
                                            }
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    : 
                    <EmptyState
                        text="No Key Strategies added yet"
                        subtext="Add strategies to track progress, status, and execution priorities"
                        icon={Target}
                    />
                }
            </Panel>

            <WarRoomFormModal
                modal={formModal}
                profile={userProfile}
                onClose={() => setFormModal(null)}
                onSaveStrategy={handleSaveStrategy}
            />

            <DeleteModal
                modal={deleteModal}
                itemType="Item"
                onClose={() => setDeleteModal(null)}
                onDelete={handleDeleteStrategy}
            />
        </>
    );
}
