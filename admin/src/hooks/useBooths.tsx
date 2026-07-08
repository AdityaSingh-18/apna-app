import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';

import { 
    AlertTriangle, 
    CheckCircle2, 
    Landmark, 
    TrendingUp 
} from 'lucide-react';

import { boothsApi } from '@/api/boothsApi';
import { useManageUserStore } from '@/store/useManageUserStore';

import type {
    Booth,
    StatusFilter,
    PerformanceFilter,
    GetBoothsParams,
} from '@/types/booths';
import type { ChartData } from '@/types';

const defaultBoothStats = [
    {
        title: 'Total Booths',
        value: '0',
        subtext: 'Booths under tracking',
        icon: Landmark,
        textColor: 'text-blue-500',
        borderColor: 'border-blue-500',
    },
    {
        title: 'Active Booths',
        value: '0',
        subtext: 'Status marked active',
        icon: CheckCircle2,
        textColor: 'text-green-500',
        borderColor: 'border-green-500',
    },
    {
        title: 'Critical Booths',
        value: '0',
        subtext: 'Urgent booth attention',
        icon: AlertTriangle,
        textColor: 'text-red-500',
        borderColor: 'border-red-500',
    },
    {
        title: 'Avg Turnout',
        value: '0%',
        subtext: 'Average voted count',
        icon: TrendingUp,
        textColor: 'text-amber-500',
        borderColor: 'border-amber-500',
    },
];

const pageSize = 6;

export const useBooths = () => {
    const userId = useManageUserStore(
        state => state.manageUser?.id
    );

    const [loading, setLoading] = useState(true);
    const abortRef = useRef<AbortController | null>(null);

    const [stats, setStats] = useState(defaultBoothStats);

    const [page, setPage] = useState(1);

    const [booths, setBooths] = useState<Booth[]>([]);
    const [totalPages, setTotalPages] = useState(1);
    const [found, setFound] = useState(0);
    const [total, setTotal] = useState(0);

    const [searchInput, setSearchInput] = useState('');
    const [search, setSearch] = useState('');

    const [status, setStatus] = useState<StatusFilter>('All');
    const [performance, setPerformance] =
        useState<PerformanceFilter>('All');

    const [minTurnout, setMinTurnout] = useState('');
    const [maxTurnout, setMaxTurnout] = useState('');

    const [charts, setCharts] = useState<{
        statusData: ChartData[];
        performanceData: ChartData[];
        regionTurnoutData: ChartData[];
    }>({
        statusData: [],
        performanceData: [],
        regionTurnoutData: [],
    });

    const safe = async <T,>(
        promise: Promise<T>,
        fallback: T
    ): Promise<T> => {
        try {
            return await promise;
        }
        catch (error) {
            console.error(error);
            return fallback;
        }
    };

    const fetchBooths = useCallback(async () => {
        abortRef.current?.abort();

        const controller = new AbortController();
        abortRef.current = controller;

        try {
            setLoading(true);

            const filters = {
                search,

                status:
                    status !== 'All'
                        ? status
                        : undefined,

                performance:
                    performance !== 'All'
                        ? performance
                        : undefined,

                minTurnout: minTurnout
                    ? Number(minTurnout)
                    : undefined,

                maxTurnout: maxTurnout
                    ? Number(maxTurnout)
                    : undefined,
            };

            const params: GetBoothsParams = {
                ...filters,
                page,
                pageSize,
            };

            const [
                statsRes,
                boothsRes,
                chartsRes,
            ] = await Promise.all([
                safe(
                    boothsApi.getBoothsStats(
                        userId,
                        controller.signal
                    ),
                    {
                        result: {
                            totalBooths: 0,
                            activeBooths: 0,
                            criticalBooths: 0,
                            averageTurnout: 0,
                        },
                    }
                ),

                safe(
                    boothsApi.getBooths(
                        params,
                        userId,
                        controller.signal
                    ),
                    {
                        result: [],
                        pagination: {
                            found: 0,
                            total: 0,
                            totalPages: 1,
                        },
                    }
                ),

                safe(
                    boothsApi.getBoothsCharts(
                        filters,
                        userId,
                        controller.signal
                    ),
                    {
                        result: {
                            statusData: [],
                            performanceData: [],
                            regionTurnoutData: [],
                        },
                    }
                ),
            ]);

            const {
                totalBooths,
                activeBooths,
                criticalBooths,
                averageTurnout
            } = statsRes.result;

            setStats([
                {
                    title: 'Total Booths',
                    value: String(totalBooths),
                    subtext: 'Booths under tracking',
                    icon: Landmark,
                    textColor: 'text-blue-500',
                    borderColor: 'border-blue-500',
                },
                {
                    title: 'Active Booths',
                    value: String(activeBooths),
                    subtext: 'Status marked active',
                    icon: CheckCircle2,
                    textColor: 'text-green-500',
                    borderColor: 'border-green-500',
                },
                {
                    title: 'Critical Booths',
                    value: String(criticalBooths),
                    subtext: 'Urgent booth attention',
                    icon: AlertTriangle,
                    textColor: 'text-red-500',
                    borderColor: 'border-red-500',
                },
                {
                    title: 'Avg Turnout',
                    value: `${averageTurnout}%`,
                    subtext: 'Average voted count',
                    icon: TrendingUp,
                    textColor: 'text-amber-500',
                    borderColor: 'border-amber-500',
                },
            ]);

            setBooths(boothsRes.result);
            setFound(boothsRes.pagination.found);
            setTotal(boothsRes.pagination.total);
            setTotalPages(boothsRes.pagination.totalPages);

            setCharts({
                statusData: chartsRes.result.statusData.map(
                    (item: ChartData) => ({
                        ...item,

                        color: '',

                        bgColor:
                            item.label === 'Active'
                                ? 'bg-green-500'
                                : item.label === 'Critical'
                                    ? 'bg-red-500'
                                    : item.label === 'Watch'
                                        ? 'bg-amber-500'
                                        : 'bg-slate-400',

                        hoverColor:
                            item.label === 'Active'
                                ? 'hover:bg-green-600'
                                : item.label === 'Critical'
                                    ? 'hover:bg-red-600'
                                    : item.label === 'Watch'
                                        ? 'hover:bg-amber-600'
                                        : 'hover:bg-slate-500',
                    })
                ),

                performanceData: chartsRes.result.performanceData.map(
                    (item: ChartData) => ({
                        ...item,

                        color:
                            item.label === 'Strong'
                                ? '#22C55E'
                                : item.label === 'Moderate'
                                    ? '#2563EB'
                                    : item.label === 'Weak'
                                        ? '#EF4444'
                                        : '#94A3B8',

                        bgColor:
                            item.label === 'Strong'
                                ? 'bg-green-500'
                                : item.label === 'Moderate'
                                    ? 'bg-blue-600'
                                    : item.label === 'Weak'
                                        ? 'bg-red-500'
                                        : 'bg-slate-400',

                        hoverColor:
                            item.label === 'Strong'
                                ? 'hover:bg-green-600'
                                : item.label === 'Moderate'
                                    ? 'hover:bg-blue-700'
                                    : item.label === 'Weak'
                                        ? 'hover:bg-red-600'
                                        : 'hover:bg-slate-500',
                    })
                ),

                regionTurnoutData: chartsRes.result.regionTurnoutData.map(
                    (item: ChartData) => ({
                        ...item,

                        color:
                            item.label === 'North'
                                ? '#22C55E'
                                : item.label === 'Central'
                                    ? '#2563EB'
                                    : '#F59E0B',

                        bgColor:
                            item.label === 'North'
                                ? 'bg-green-500'
                                : item.label === 'Central'
                                    ? 'bg-blue-500'
                                    : 'bg-amber-500',

                        hoverColor:
                            item.label === 'North'
                                ? 'hover:bg-green-600'
                                : item.label === 'Central'
                                    ? 'hover:bg-blue-600'
                                    : 'hover:bg-amber-600',
                    })
                ),
            });
        } 
        catch (err: any) {
            if (err?.name === 'CanceledError')  return;
            console.error(err);
        } 
        finally {
            if (!controller.signal.aborted) {
                setLoading(false);
            }
        }
    }, [
        userId,
        page,
        search,
        status,
        performance,
        minTurnout,
        maxTurnout,
    ]);

    useEffect(() => {
        return () => {
            abortRef.current?.abort();
        }
    }, []);

    useEffect(() => {
        fetchBooths();
    }, [fetchBooths]);

    useEffect(() => {
        const t = setTimeout(() => {
            setSearch(searchInput);
        }, 400);

        return () => clearTimeout(t);
    }, [searchInput]);

    const createBooth = async (
        payload: Booth
    ) => {
        await boothsApi.createBooth(
            payload,
            userId,
        );
        await fetchBooths();
    };

    const updateBooth = async (
        id: number,
        payload: Booth
    ) => {
        await boothsApi.updateBooth(
            id,
            payload,
            userId
        );

        await fetchBooths();
    };

    const deleteBooth = async (
        id: number
    ) => {
        await boothsApi.deleteBooth(
            id, 
            userId
        );

        if (booths.length === 1 && page > 1) {
            setPage(page - 1);
            return;
        }

        await fetchBooths();
    };

    return {
        loading,
        stats,

        booths,
        charts,

        page,
        found,
        total,
        totalPages,
        setPage,

        searchInput,
        setSearchInput,

        status,
        setStatus,

        performance,
        setPerformance,

        minTurnout,
        setMinTurnout,

        maxTurnout,
        setMaxTurnout,

        createBooth,
        updateBooth,
        deleteBooth,
    };
};
