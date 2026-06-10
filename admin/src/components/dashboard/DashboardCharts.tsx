import { motion } from 'framer-motion';
import {
    Bar,
    BarChart,
    CartesianGrid,
    Pie,
    PieChart,
    Rectangle,
    ResponsiveContainer,
    Sector,
    Tooltip,
    XAxis,
    YAxis,
    type PieSectorDataItem,
} from 'recharts';

import type {
    ChartDatum,
    RankedDashboardItem,
} from '../../types/dashboard';
import type { CSSProperties } from 'react';

type TooltipPayload = {
    name?: string;
    value?: number | string;
    color?: string;
    payload?: ChartDatum;
};

type ChartTooltipProps = {
    active?: boolean;
    label?: string;
    payload?: TooltipPayload[];
    valueSuffix?: string;
};

type MyBarProps = React.ComponentProps<typeof Rectangle> & {
    payload?: ChartDatum;
    fill?: string;
    style?: CSSProperties;
};

const MyBar = (props: MyBarProps) => {
    const { payload, fill, style, ...rest } = props;

    return (
        <Rectangle
            {...rest}
            fill={payload?.color ?? fill}
            radius={[10, 10, 0, 0]}
            style={{
                ...style,
            }}
        />
    );
};

export function DashboardBarChart({
    data,
    valueLabel,
    valueSuffix = '',
}: {
    data: ChartDatum[];
    valueLabel: string;
    valueSuffix?: string;
}) {
    return (
        <ResponsiveContainer
            width="100%"
            height="100%"
        >
            <BarChart data={data}>
                <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e2e8f0"
                />

                <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                        fill: '#64748b',
                        fontSize: 12,
                        fontWeight: 700,
                    }}
                />

                <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{
                        fill: '#64748b',
                        fontSize: 12,
                        fontWeight: 600,
                    }}
                />

                <Tooltip
                    content={
                        <ChartTooltip
                            valueSuffix={valueSuffix}
                        />
                    }
                />

                <Bar
                    dataKey="value"
                    name={valueLabel}
                    shape={MyBar}
                />
            </BarChart>
        </ResponsiveContainer>
    );
}

const MyPie = (props: PieSectorDataItem & { payload?: ChartDatum }) => {
    const { payload, fill, style } = props;

    return (
        <Sector
            {...props}
            fill={payload?.color ?? fill}
            style={{
                ...style,
                outline: "none",
            }}
        />
    );
};

export function DashboardPieChart({
    data,
}: {
    data: ChartDatum[];
}) {
    return (
        <ResponsiveContainer
            width="100%"
            height="100%"
        >
            <PieChart>
                <Pie
                    data={data}
                    dataKey="value"
                    nameKey="label"
                    innerRadius={70}
                    outerRadius={120}
                    paddingAngle={1}
                    shape={MyPie}
                />
                <Tooltip content={<PieTooltip />} />
            </PieChart>
        </ResponsiveContainer>
    );
}

export function RankedProgressList({
    data,
}: {
    data: RankedDashboardItem[];
}) {
    return (
        <div className="divide-y divide-slate-100">
            {data.map(item => {
                const Icon = item.icon;

                return (
                    <div
                        key={item.title}
                        className="py-4"
                        title={`${item.title}: ${item.value}%`}
                    >
                        <div className="mb-2 flex items-center justify-between gap-4">
                            <div className="flex min-w-0 items-center gap-3">
                                <Icon
                                    size={19}
                                    className={item.textColor}
                                    strokeWidth={2.4}
                                />

                                <span className="truncate text-sm font-bold text-slate-900">
                                    {item.title}
                                </span>
                            </div>

                            <span className="text-sm font-black text-slate-900">
                                {item.value}%
                            </span>
                        </div>

                        <div className="h-2 rounded-full bg-slate-100">
                            <motion.div
                                initial={{
                                    width: 0,
                                }}
                                animate={{
                                    width: `${item.value}%`,
                                }}
                                transition={{
                                    duration: 0.8,
                                    ease: 'easeOut',
                                }}
                                className={`h-2 rounded-full ${item.bgColor}`}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export function LegendRow({
    label,
    value,
    dotClassName,
}: {
    label: string;
    value: string;
    dotClassName: string;
}) {
    return (
        <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${dotClassName}`} />

                <span className="text-sm font-semibold text-slate-700">
                    {label}
                </span>
            </div>

            <span className="text-sm font-black text-slate-900">
                {value}
            </span>
        </div>
    );
}

function ChartTooltip({
    active,
    payload,
    label,
    valueSuffix = '',
}: ChartTooltipProps) {
    if (!active || !payload?.length) {
        return null;
    }

    const item = payload[0];

    return (
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
            <p className="text-xs font-black uppercase tracking-wider text-slate-500">
                {label}
            </p>

            <div className="mt-2 flex items-center justify-between gap-6">
                <span className="text-sm font-semibold text-slate-600">
                    {item.name}
                </span>

                <span className="text-sm font-black text-slate-950">
                    {item.value}
                    {valueSuffix}
                </span>
            </div>
        </div>
    );
}

function PieTooltip({
    active,
    payload,
}: ChartTooltipProps) {
    if (!active || !payload?.length) {
        return null;
    }

    const item = payload[0];
    const color = item.payload?.color ?? '#64748b';

    return (
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
            <div className="flex items-center gap-2">
                <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                        backgroundColor: color,
                    }}
                />

                <span className="text-sm font-bold text-slate-700">
                    {item.name}
                </span>
            </div>

            <p className="mt-1 text-lg font-black text-slate-950">
                {item.value}%
            </p>
        </div>
    );
}
