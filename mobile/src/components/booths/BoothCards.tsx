import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
    AlertCircle,
    CheckCircle2,
    Clock3,
    Eye,
    ShieldAlert,
} from 'lucide-react-native';
import Animated, {
    Easing,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming,
} from 'react-native-reanimated';

const COLORS = {
    navy: '#0D1B2A',
    brown: '#994700',
    brownSoft: '#FCE8D5',
    emerald: '#10B981',
    red: '#DC2626',
    amber: '#F59E0B',
    slate: '#64748B',
    blue: '#2563EB',
    bg: '#FFF8F2',
    white: '#FFFFFF',
};

export type BoothPerformance = 'Strong' | 'Moderate' | 'Weak' | 'Unknown';
export type BoothStatus = 'Active' | 'Critical' | 'Watch' | 'Pending';

export type Booth = {
    id: number;
    boothNumber: string;
    location: string;
    turnout: number;
    totalVoters: number;
    performance: BoothPerformance;
    status: BoothStatus;
};

type BoothCardsProps = {
    booths: Booth[];
};

export const BoothCards = ({ booths }: BoothCardsProps) => {
    if (booths.length === 0) {
        return (
            <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>No booths found</Text>
                <Text style={styles.emptyText}>
                    Try changing your search or filters.
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.list}>
            {booths.map((booth, index) => (
                <BoothCard key={booth.id} booth={booth} index={index} />
            ))}
        </View>
    );
}

type BoothCardProps = {
    booth: Booth;
    index: number;
};

function BoothCard({ booth, index }: BoothCardProps) {
    const enterProgress = useSharedValue(0);
    const turnoutProgress = useSharedValue(0);
    const turnoutPercentage = getTurnoutPercentage(booth.turnout, booth.totalVoters);

    useEffect(() => {
        enterProgress.value = withDelay(
            index * 70,
            withTiming(1, {
                duration: 450,
                easing: Easing.out(Easing.cubic),
            })
        );
        turnoutProgress.value = withDelay(
            index * 80,
            withTiming(turnoutPercentage, {
                duration: 700,
                easing: Easing.out(Easing.cubic),
            })
        );
    }, [booth.id, enterProgress, index, turnoutPercentage, turnoutProgress]);

    const cardStyle = useAnimatedStyle(() => ({
        opacity: enterProgress.value,
        transform: [
            {
                translateY: interpolate(enterProgress.value, [0, 1], [16, 0]),
            },
        ],
    }));

    const progressStyle = useAnimatedStyle(() => ({
        width: `${turnoutProgress.value}%`,
    }));

    return (
        <Animated.View style={[styles.card, cardStyle]}>
            <View style={styles.cardTop}>
                <View>
                    <Text style={styles.boothNumber}>#{booth.boothNumber}</Text>
                    <Text style={styles.location} numberOfLines={2}>
                        {booth.location}
                    </Text>
                </View>
                <StatusBadge status={booth.status} />
            </View>
            <View style={styles.turnoutBlock}>
                <View style={styles.turnoutTop}>
                    <Text style={styles.turnoutLabel}>Turnout</Text>
                    <Text style={styles.turnoutPercent}>{turnoutPercentage}%</Text>
                </View>
                <Text style={styles.turnoutValue}>
                    {booth.turnout} / {booth.totalVoters}
                </Text>
                <View style={styles.progressTrack}>
                    <Animated.View style={[styles.progressFill, progressStyle]} />
                </View>
            </View>
            <View style={styles.bottomRow}>
                <PerformanceBadge performance={booth.performance} />
                <Text style={styles.updatedText}>Live booth data</Text>
            </View>
        </Animated.View>
    );
}

function getTurnoutPercentage(turnout: number, totalVoters: number) {
    if (totalVoters <= 0) {
        return 0;
    }
    return Math.round((turnout / totalVoters) * 100);
}

function PerformanceBadge({ performance }: { performance: BoothPerformance }) {
    const config = getPerformanceConfig(performance);
    return (
        <View
            style={[
                styles.badge,
                {
                    backgroundColor: config.background,
                    borderColor: config.border,
                },
            ]}
        >
            <ShieldAlert size={14} color={config.color} strokeWidth={2.6} />
            <Text style={[styles.badgeText, { color: config.color }]}>
                {performance}
            </Text>
        </View>
    );
}

function StatusBadge({ status }: { status: BoothStatus }) {
    const config = getStatusConfig(status);
    const Icon = config.icon;
    return (
        <View
            style={[
                styles.badge,
                {
                    backgroundColor: config.background,
                    borderColor: config.border,
                },
            ]}
        >
            <Icon size={14} color={config.color} strokeWidth={2.6} />
            <Text style={[styles.badgeText, { color: config.color }]}>
                {status}
            </Text>
        </View>
    );
}

function getPerformanceConfig(performance: BoothPerformance) {
    if (performance === 'Strong') {
        return {
            color: COLORS.emerald,
            background: '#ECFDF5',
            border: 'rgba(16,185,129,0.2)',
        };
    }
    if (performance === 'Moderate') {
        return {
            color: COLORS.blue,
            background: '#EFF6FF',
            border: 'rgba(37,99,235,0.2)',
        };
    }
    if (performance === 'Weak') {
        return {
            color: COLORS.red,
            background: '#FEF2F2',
            border: 'rgba(220,38,38,0.2)',
        };
    }
    return {
        color: COLORS.slate,
        background: '#F8FAFC',
        border: 'rgba(100,116,139,0.2)',
    };
}

function getStatusConfig(status: BoothStatus) {
    if (status === 'Active') {
        return {
            icon: CheckCircle2,
            color: COLORS.emerald,
            background: '#ECFDF5',
            border: 'rgba(16,185,129,0.2)',
        };
    }
    if (status === 'Critical') {
        return {
            icon: AlertCircle,
            color: COLORS.red,
            background: '#FEF2F2',
            border: 'rgba(220,38,38,0.2)',
        };
    }
    if (status === 'Watch') {
        return {
            icon: Eye,
            color: COLORS.amber,
            background: '#FFFBEB',
            border: 'rgba(245,158,11,0.24)',
        };
    }
    return {
        icon: Clock3,
        color: COLORS.slate,
        background: '#F8FAFC',
        border: 'rgba(100,116,139,0.2)',
    };
}

const styles = StyleSheet.create({
    list: {
        gap: 14,
    },
    card: {
        padding: 16,
        borderRadius: 24,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'rgba(226,232,240,0.95)',
        shadowColor: COLORS.navy,
        shadowOpacity: 0.07,
        shadowRadius: 16,
        shadowOffset: {
            width: 0,
            height: 8,
        },
        elevation: 3,
    },
    cardTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    boothNumber: {
        color: COLORS.navy,
        fontSize: 18,
        fontWeight: '900',
        letterSpacing: -0.4,
    },
    location: {
        maxWidth: 220,
        marginTop: 5,
        color: '#574237',
        fontSize: 13,
        fontWeight: '700',
        lineHeight: 18,
    },
    turnoutBlock: {
        marginTop: 16,
        padding: 14,
        borderRadius: 18,
        backgroundColor: COLORS.bg,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.1)',
    },
    turnoutTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    turnoutLabel: {
        color: COLORS.slate,
        fontSize: 12,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.6,
    },
    turnoutPercent: {
        color: COLORS.brown,
        fontSize: 16,
        fontWeight: '900',
    },
    turnoutValue: {
        marginTop: 5,
        color: COLORS.navy,
        fontSize: 17,
        fontWeight: '900',
    },
    progressTrack: {
        marginTop: 10,
        height: 7,
        borderRadius: 999,
        backgroundColor: 'rgba(153,71,0,0.12)',
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 999,
        backgroundColor: COLORS.brown,
    },
    bottomRow: {
        marginTop: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    badge: {
        minHeight: 32,
        paddingHorizontal: 10,
        borderRadius: 999,
        borderWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '900',
    },
    updatedText: {
        color: COLORS.slate,
        fontSize: 11,
        fontWeight: '800',
    },
    emptyCard: {
        padding: 22,
        borderRadius: 22,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'rgba(226,232,240,0.95)',
        alignItems: 'center',
    },
    emptyTitle: {
        color: COLORS.navy,
        fontSize: 17,
        fontWeight: '900',
    },
    emptyText: {
        marginTop: 5,
        color: COLORS.slate,
        fontSize: 13,
        fontWeight: '700',
    },
});
