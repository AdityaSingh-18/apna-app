import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';

import {
    BadgeCheck,
    Mars,
    UsersRound,
    Venus,
} from 'lucide-react';

import { useManageUserStore } from '@/store/useManageUserStore';
import { votersApi } from '@/api/votersApi';

import type {
    Voter,
    CategoryFilter,
    GenderFilter,
    GetVotersParams,
    VoterUploadPreview,
} from '@/types/voters';
import type { ChartData } from '@/types';

const defaultVotersStats = [
    {
        title: 'Total Voters',
        value: '0',
        subtext: 'Current voters count',
        icon: UsersRound,
        textColor: 'text-indigo-600',
        borderColor: 'border-indigo-500',
    },
    {
        title: 'Male Voters',
        value: '0',
        subtext: 'Total male voters',
        icon: Mars,
        textColor: 'text-blue-500',
        borderColor: 'border-blue-500',
    },
    {
        title: 'Female Voters',
        value: '0',
        subtext: 'Total female voters',
        icon: Venus,
        textColor: 'text-pink-500',
        borderColor: 'border-pink-500',
    },
    {
        title: 'Largest Category',
        value: '-',
        subtext: 'Most common category',
        icon: BadgeCheck,
        textColor: 'text-green-500',
        borderColor: 'border-green-500',
    },
];

const pageSize = 10;

export const useVoters = () => {
    const userId = useManageUserStore(
        state => state.manageUser?.id
    );

    const [loading, setLoading] = useState(true);
    const abortRef = useRef<AbortController | null>(null);

    const [stats, setStats] = useState(defaultVotersStats);

    const [page, setPage] = useState(1);

    const [voters, setVoters] = useState<Voter[]>([]);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [found, setFound] = useState(0);

    const [searchInput, setSearchInput] = useState('');
    const [search, setSearch] = useState('');

    const [gender, setGender] =
        useState<GenderFilter>('All');

    const [category, setCategory] =
        useState<CategoryFilter>('All');

    const [minAge, setMinAge] = useState('');
    const [maxAge, setMaxAge] = useState('');

    const [charts, setCharts] = useState<{
        categoryData: ChartData[];
        ageGroupData: ChartData[];
    }>({
        categoryData: [],
        ageGroupData: [],
    });

    const [uploadPreview, setUploadPreview] = 
        useState<VoterUploadPreview | null>(null);

    const [uploadProgress, setUploadProgress] = useState(0);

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

    const fetchVoters = useCallback(async () => {
        abortRef.current?.abort();

        const controller = new AbortController();
        abortRef.current = controller;

        try {
            setLoading(true);

            const filters = {
                search,

                gender:
                    gender !== 'All'
                        ? gender
                        : undefined,

                category:
                    category !== 'All'
                        ? category
                        : undefined,

                minAge: minAge
                    ? Number(minAge)
                    : undefined,

                maxAge: maxAge
                    ? Number(maxAge)
                    : undefined,
            };

            const params: GetVotersParams = {
                ...filters,
                page,
                pageSize,
            };

            const [
                votersStats,
                votersRes,
                chartsRes,
            ] = await Promise.all([
                safe(
                    votersApi.getVotersStats(
                        userId,
                        controller.signal
                    ),
                    {
                        result: {
                            totalVoters: 0,
                            maleVoters: 0,
                            femaleVoters: 0,
                            largestCategory: '-',
                        },
                    }
                ),

                safe(
                    votersApi.getVoters(
                        {
                            ...params,
                            userId,
                        },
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
                    votersApi.getVotersCharts(
                        {
                            ...filters,
                            userId,
                        },
                        controller.signal
                    ),
                    {
                        result: {
                            categoryData: [],
                            ageGroupData: [],
                        },
                    }
                ),
            ]);

            const {
                totalVoters,
                maleVoters,
                femaleVoters,
                largestCategory,
            } = votersStats.result;

            setStats([
                {
                    title: 'Total Voters',
                    value: String(totalVoters),
                    subtext: 'Current voters count',
                    icon: UsersRound,
                    textColor: 'text-indigo-500',
                    borderColor: 'border-indigo-500',
                },
                {
                    title: 'Male Voters',
                    value: String(maleVoters),
                    subtext: 'Total male voters',
                    icon: Mars,
                    textColor: 'text-blue-500',
                    borderColor: 'border-blue-500',
                },
                {
                    title: 'Female Voters',
                    value: String(femaleVoters),
                    subtext: 'Total female voters',
                    icon: Venus,
                    textColor: 'text-pink-500',
                    borderColor: 'border-pink-500',
                },
                {
                    title: 'Largest Category',
                    value: largestCategory,
                    subtext: 'Most common category',
                    icon: BadgeCheck,
                    textColor: 'text-green-500',
                    borderColor: 'border-green-500',
                },
            ]);

            setVoters(votersRes.result);
            setFound(votersRes.pagination.found);
            setTotal(votersRes.pagination.total);
            setTotalPages(votersRes.pagination.totalPages);

            setCharts({
                categoryData: chartsRes.result.categoryData.map(
                    (item: ChartData) => ({
                        ...item,

                        bgColor:
                            item.label === 'GEN'
                                ? 'bg-blue-600'
                                : item.label === 'OBC'
                                ? 'bg-green-600'
                                : item.label === 'SC'
                                    ? 'bg-amber-500'
                                    : 'bg-red-500',

                        hoverColor:
                            item.label === 'GEN'
                                ? 'hover:bg-blue-700'
                                : item.label === 'OBC'
                                ? 'hover:bg-green-700'
                                : item.label === 'SC'
                                    ? 'hover:bg-amber-600'
                                    : 'hover:bg-red-600',
                    })
                ),

                ageGroupData: chartsRes.result.ageGroupData.map(
                    (item: ChartData) => ({
                        ...item,

                        color:
                            item.label === '18-25'
                                ? '#2563EB'
                                : item.label === '26-35'
                                ? '#16A34A'
                                : item.label === '36-50'
                                    ? '#F59E0B'
                                    : '#DC2626',

                        bgColor:
                            item.label === '18-25'
                                ? 'bg-blue-600'
                                : item.label === '26-35'
                                ? 'bg-green-600'
                                : item.label === '36-50'
                                    ? 'bg-amber-500'
                                    : 'bg-red-500',

                        hoverColor:
                            item.label === '18-25'
                                ? 'hover:bg-blue-700'
                                : item.label === '26-35'
                                ? 'hover:bg-green-700'
                                : item.label === '36-50'
                                    ? 'hover:bg-amber-600'
                                    : 'hover:bg-red-600',
                    })
                ),
            });
        }
        catch (err: any) {
            if (err?.name === 'CanceledError') {
                return;
            }

            console.error(err);
        }
        finally {
            if (!controller.signal.aborted) {
                setLoading(false);
            }
        }
    }, [
        page,
        search,
        gender,
        category,
        minAge,
        maxAge,
        userId,
    ]);

    useEffect(() => {
        return () => {
            abortRef.current?.abort();
        };
    }, []);

    useEffect(() => {
        fetchVoters();
    }, [fetchVoters, userId]);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setSearch(searchInput);
        }, 400);

        return () => clearTimeout(timeout);
    }, [searchInput]);

    const createVoter = async (
        payload: Voter
    ) => {
        await votersApi.createVoter(
            payload,
            userId
        );

        await fetchVoters();
    };

    const updateVoter = async (
        id: number,
        payload: Voter
    ) => {
        await votersApi.updateVoter(
            id,
            payload,
            userId
        );

        await fetchVoters();
    };

    const deleteVoter = async (
        id: number
    ) => {
        await votersApi.deleteVoter(
            id,
            userId
        );

        if (voters.length === 1 && page > 1) {
            setPage(page - 1);
            return;
        }

        await fetchVoters();
    };
    
    const previewUpload = async (
        file: File
    ) => {
        setUploadProgress(0);

        const res = await votersApi.previewUpload(
                file,
                userId,
                setUploadProgress
            );

        setUploadPreview(res.result);

        return res.result;
    };

    const uploadVoters = async () => {
        const voters = uploadPreview?.uploadable;

        if (!Array.isArray(voters) || voters.length === 0) {
            throw new Error("No uploadable voters found");
        }

        await votersApi.uploadVoters(voters, userId);

        setUploadPreview(null);
        setUploadProgress(0);

        await fetchVoters();
    };

    return {
        loading,
        stats,

        voters,
        charts,

        page,
        found,
        total,
        totalPages,
        setPage,

        searchInput,
        setSearchInput,

        gender,
        setGender,

        category,
        setCategory,

        minAge,
        setMinAge,

        maxAge,
        setMaxAge,

        createVoter,
        updateVoter,
        deleteVoter,

        uploadPreview,
        uploadProgress,

        previewUpload,
        uploadVoters,
    };
};
