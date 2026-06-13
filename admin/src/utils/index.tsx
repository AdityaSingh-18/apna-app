import type { Booth } from "@/types/booths";

export const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-IN').format(value);
}

export const formatCompact = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
        notation: 'compact',
        maximumFractionDigits: 1,
    }).format(value);
}

export const getInitials = (name: string) => {
    return name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}

export const onlyNumbers = (value: string) => {
    return value.replace(/[^0-9]/g, '');
}

export const getTurnoutPercentage = (booth: Booth) => {
    if (booth.totalVoters <= 0) {
        return 0;
    }

    return Math.round((booth.votedCount / booth.totalVoters) * 100);
}