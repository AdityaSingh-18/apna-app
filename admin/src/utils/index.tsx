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

export const formatDate = (
    date: string | Date
) => {
    return new Date(date).toLocaleDateString(
        'en-IN',
        {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        }
    );
};

export const formatName = (name?: string) => {
    if (!name)      return [];

    const parts = name.trim().split(/\s+/);

    return [
        parts.slice(0, 2).join(' '),
        parts.slice(2).join(' '),
    ];
};