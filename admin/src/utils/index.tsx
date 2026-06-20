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
