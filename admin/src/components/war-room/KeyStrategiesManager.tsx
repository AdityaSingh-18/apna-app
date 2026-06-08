import { Edit, Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

import type { KeyStrategy } from '../../types/warRoom';

type KeyStrategiesManagerProps = {
    strategies: KeyStrategy[];
    onAdd: () => void;
    onEdit: (item: KeyStrategy) => void;
    onDelete: (item: KeyStrategy) => void;
};

export function KeyStrategiesManager({
    strategies,
    onAdd,
    onEdit,
    onDelete,
}: KeyStrategiesManagerProps) {
    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm px-6 py-4">
            <div className="mb-5 flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold tracking-tight text-slate-700">
                    Key Strategies
                </h2>

                <button
                    type="button"
                    onClick={onAdd}
                    className="inline-flex items-center gap-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 shadow-sm transition-colors px-3 py-1.5 text-sm"
                >
                    <Plus size={16} />
                    <span className='font-semibold'>Add</span>
                </button>
            </div>

            <div className="divide-y divide-slate-100">
                {strategies.map(strategy => (
                    <div
                        key={strategy.id}
                        className="py-4"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <p className="font-semibold text-slate-900">
                                        {strategy.title}
                                    </p>

                                    <Badge
                                        label={strategy.priority}
                                        tone={
                                            strategy.priority === 'High'
                                                ? 'red'
                                                : strategy.priority === 'Medium'
                                                  ? 'amber'
                                                  : 'slate'
                                        }
                                    />

                                    <Badge
                                        label={strategy.status}
                                        tone={
                                            strategy.status === 'Active'
                                                ? 'green'
                                                : strategy.status === 'Completed'
                                                  ? 'blue'
                                                  : 'slate'
                                        }
                                    />
                                </div>

                                <p className="mt-1 text-sm leading-6 text-slate-500">
                                    {strategy.description}
                                </p>
                            </div>

                            <RowActions
                                onEdit={() => onEdit(strategy)}
                                onDelete={() => onDelete(strategy)}
                            />
                        </div>

                        <ProgressBar
                            value={strategy.progress}
                            className={
                                strategy.progress >= 80
                                    ? 'bg-emerald-500'
                                    : strategy.progress >= 70
                                      ? 'bg-blue-600'
                                      : 'bg-amber-500'
                            }
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

function ProgressBar({
    value,
    className,
}: {
    value: number;
    className: string;
}) {
    return (
        <div className="mt-3">
            <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Progress
                </span>

                <span className="text-sm font-bold text-slate-900">
                    {value}%
                </span>
            </div>

            <div className="h-2 rounded-full bg-slate-100">
                <motion.div
                    initial={{
                        width: 0,
                    }}
                    animate={{
                        width: `${value}%`,
                    }}
                    transition={{
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`h-2 rounded-full ${className}`}
                />
            </div>
        </div>
    );
}

function RowActions({
    onEdit,
    onDelete,
}: {
    onEdit: () => void;
    onDelete: () => void;
}) {
    return (
        <div className="flex justify-end gap-1">
            <button
                type="button"
                onClick={onEdit}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
                <Edit size={16} />
            </button>

            <button
                type="button"
                onClick={onDelete}
                className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
            >
                <Trash2 size={16} />
            </button>
        </div>
    );
}

function Badge({
    label,
    tone,
}: {
    label: string;
    tone: 'slate' | 'red' | 'green' | 'amber' | 'blue';
}) {
    const toneClasses = {
        slate: 'bg-slate-100 text-slate-600',
        red: 'bg-red-50 text-red-700',
        green: 'bg-emerald-50 text-emerald-700',
        amber: 'bg-amber-50 text-amber-700',
        blue: 'bg-blue-50 text-blue-700',
    };

    return (
        <span
            className={[
                'px-2 py-1 text-[10px] font-bold rounded uppercase tracking-wider',
                toneClasses[tone],
            ].join(' ')}
        >
            {label}
        </span>
    );
}
