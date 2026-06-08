import {
    ArrowDown,
    ArrowUp,
    Edit,
    Plus,
    Trash2,
} from 'lucide-react';
import { 
  FaFacebook, 
  FaInstagram, 
  FaYoutube, 
  FaTwitter 
} from 'react-icons/fa'; 
import { motion } from 'framer-motion';

import type { SocialAnalytics } from '../../types/warRoom';

type SocialAnalyticsManagerProps = {
    data: SocialAnalytics[];
    onAdd: () => void;
    onEdit: (item: SocialAnalytics) => void;
    onDelete: (item: SocialAnalytics) => void;
};

export function SocialAnalyticsManager({
    data,
    onAdd,
    onEdit,
    onDelete,
}: SocialAnalyticsManagerProps) {
    return (
        <div className="min-w-0 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
                <h2 className="text-xl font-bold tracking-tight text-slate-600">
                    Social Analytics
                </h2>

                <button
                    type="button"
                    onClick={onAdd}
                    className="inline-flex items-center gap-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm transition-colors px-3 py-1.5 cursor-pointer"
                >
                    <Plus size={18} strokeWidth={2.4}/>
                    <span className='font-semibold text-[15px]'>Add</span>
                </button>
            </div>

            <div className="block divide-y divide-slate-100 md:hidden">
                {data.map(item => (
                    <SocialCard
                        key={item.id}
                        item={item}
                        onEdit={() => onEdit(item)}
                        onDelete={() => onDelete(item)}
                    />
                ))}
            </div>

            <div className="hidden min-w-0 overflow-x-auto md:block px-4">
                <table className="w-full text-center">
                    <thead className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                        <tr>
                            <th className="p-4">Platform</th>
                            <th className="p-4">Followers</th>
                            <th className="p-4">Weekly Change</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="text-sm">
                        {data.map(item => (
                            <tr
                                key={item.id}
                                className="hover:bg-slate-50 transition-colors"
                            >
                                <td className="p-4">
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                                            <SocialIcon platform={item.platform} />
                                        </div>

                                        <span className="font-semibold text-slate-900">
                                            {item.platform}
                                        </span>
                                    </div>
                                </td>

                                <td className="p-4 font-semibold text-slate-900">
                                    {formatNumber(item.followers)}
                                </td>

                                <td className="flex gap-1 items-center justify-center p-4 text-slate-500">
                                    {item.weeklyChange}%
                                    <Badge tone={item.trend === 'up' ? 'green' : 'red'} />
                                </td>

                                <td className="p-4">
                                    <RowActions
                                        onEdit={() => onEdit(item)}
                                        onDelete={() => onDelete(item)}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function SocialCard({
    item,
    onEdit,
    onDelete,
}: {
    item: SocialAnalytics;
    onEdit: () => void;
    onDelete: () => void;
}) {
    return (
        <motion.div
            whileHover={{
                x: 3,
            }}
            transition={{
                duration: 0.18,
                ease: 'easeOut',
            }}
            className="p-4"
        >
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100">
                            <SocialIcon platform={item.platform} />
                        </div>

                        <p className="font-semibold text-slate-900">
                            {item.platform}
                        </p>
                    </div>

                    <p className="mt-3 text-2xl font-bold text-slate-900">
                        {formatNumber(item.followers)}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                        Weekly change: {item.weeklyChange}%
                        <Badge tone={item.trend === 'up' ? 'green' : 'red'} />
                    </p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-3">

                    <RowActions
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                </div>
            </div>
        </motion.div>
    );
}

function SocialIcon({
    platform,
}: {
    platform: string;
}) {
    const normalized = platform.toLowerCase();

    if (normalized.includes('facebook')) {
        return <FaFacebook size={16} className="text-blue-600" />;
    }

    if (normalized.includes('instagram')) {
        return <FaInstagram size={16} className="text-pink-600" />;
    }

    if (normalized.includes('youtube')) {
        return <FaYoutube size={16} className="text-red-600" />;
    }

    return <FaTwitter size={16} className="text-slate-900" />;
}

function RowActions({
    onEdit,
    onDelete,
}: {
    onEdit: () => void;
    onDelete: () => void;
}) {
    return (
        <div className="flex justify-center gap-1">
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
    tone,
}: {
    tone: 'green' | 'red';
}) {
    return (
        <span
            className={[
                'inline-flex items-center gap-1 px-2 py-1 text-[10px] font-bold rounded uppercase tracking-wider',
                tone === 'green'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-red-50 text-red-700',
            ].join(' ')}
        >
            {tone === 'green' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
        </span>
    );
}

function formatNumber(value: number) {
    return new Intl.NumberFormat('en-IN').format(value);
}
