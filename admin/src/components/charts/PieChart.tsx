import {
    Pie,
    PieChart as RechartsPieChart,
    ResponsiveContainer,
    Sector,
    Tooltip,
    type PieSectorDataItem,
} from 'recharts';

import type {
    ChartData,
} from '@/types/index';

type TooltipPayload = {
    name?: string;
    value?: number | string;
    color?: string;
    payload?: ChartData;
};

type ChartTooltipProps = {
    active?: boolean;
    label?: string;
    payload?: TooltipPayload[];
    valueSuffix?: string;
};

const MyPie = (props: PieSectorDataItem & { payload?: ChartData }) => {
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

export const PieChart = ({
    data,
}: {
    data: ChartData[];
}) => {
    return (
        <ResponsiveContainer
            width="100%"
            height="100%"
        >
            <RechartsPieChart>
                <Pie
                    data={data}
                    dataKey="value"
                    nameKey="label"
                    strokeWidth={0}
                    paddingAngle={2}
                    innerRadius={70}
                    outerRadius={110}
                    shape={MyPie}
                />
                <Tooltip content={<PieTooltip />} />
            </RechartsPieChart>
        </ResponsiveContainer>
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
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 shadow-xl">
            <div className="flex items-center gap-3">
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

            <p className="text-[17px] font-bold text-slate-900">
                {item.value}%
            </p>
        </div>
    );
}
