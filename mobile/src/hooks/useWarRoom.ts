import {
    useCallback,
    useEffect,
    useState,
} from "react";

import { warRoomApi } from "@/api/warRoomApi";

import type {
    User,
    MajorIssue,
    KeyStrategy,
    Voter,
    WarRoomResponse,
} from "@/types";

export const useWarRoom = () => {
    const [loading, setLoading] = useState(true);

    const [majorIssues, setMajorIssues] =
        useState<MajorIssue[]>([]);

    const [keyStrategies, setKeyStrategies] =
        useState<KeyStrategy[]>([]);

    const [recentVoters, setRecentVoters] =
        useState<Voter[]>([]);

    const fetchWarRoom = useCallback(async () => {
        try {
            setLoading(true);

            const res = await warRoomApi.getWarRoom();

            const result: WarRoomResponse = res.result;

            setMajorIssues(result.majorIssues);
            setKeyStrategies(result.keyStrategies);
            setRecentVoters(result.recentVoters);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchWarRoom();
    }, [fetchWarRoom]);

    return {
        loading,

        majorIssues,
        keyStrategies,
        recentVoters,

        refresh: fetchWarRoom,
    };
};
