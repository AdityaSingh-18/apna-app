import { useEffect, type ComponentType } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
    AlertTriangle,
    CheckCircle2,
    Landmark,
    TrendingUp,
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
    white: '#FFFFFF',
};

type BoothStatsType = {
    totalBooths: number;
    coveredBooths: number;
    criticalBooths: number;
    averageTurnout: number;
};

type BoothStatsProps = {
    stats: BoothStatsType;
};

type StatItem = {
    label: string;
    value: string;
    color: string;
    backgroundColor: string;
    icon: ComponentType<{
        size?: number;
        color?: string;
        strokeWidth?: number;
    }>;
};

export const BoothStats = ({
    stats,
}: BoothStatsProps) => {
    const progress = useSharedValue(0);

    useEffect(() => {
        progress.value = withDelay(
            200,
            withTiming(1, {
                duration: 750,
                easing: Easing.out(Easing.cubic),
            })
        );
    }, [progress]);

    const contentAnimatedStyle = useAnimatedStyle(() => ({
        opacity: progress.value,
        transform: [
            {
                translateY: interpolate(progress.value, [0, 1], [12, 0]),
            },
        ],
    }));

    const statItems: StatItem[] = [
        {
            label: 'Total Booths',
            value: String(stats.totalBooths),
            color: COLORS.brown,
            backgroundColor: 'rgba(153,71,0,0.10)',
            icon: Landmark,
        },
        {
            label: 'Covered',
            value: String(stats.coveredBooths),
            color: COLORS.emerald,
            backgroundColor: 'rgba(16,185,129,0.12)',
            icon: CheckCircle2,
        },
        {
            label: 'Critical',
            value: String(stats.criticalBooths),
            color: COLORS.red,
            backgroundColor: 'rgba(220,38,38,0.10)',
            icon: AlertTriangle,
        },
        {
            label: 'Avg. Turnout',
            value: `${stats.averageTurnout}%`,
            color: COLORS.amber,
            backgroundColor: 'rgba(245,158,11,0.12)',
            icon: TrendingUp,
        },
    ];

    return (
        <View style={styles.grid}>
            {statItems.map(item => (
                <View
                    key={item.label}
                    style={styles.card}
                >
                    <Animated.View style={contentAnimatedStyle}>
                        <StatCard item={item} />
                    </Animated.View>
                </View>
            ))}
        </View>
    );
};

type StatCardProps = {
    item: StatItem;
};

function StatCard({
    item,
}: StatCardProps) {
    const Icon = item.icon;

    return (
        <>
            <View
                style={[
                    styles.iconWrap,
                    {
                        backgroundColor: item.backgroundColor,
                    },
                ]}
            >
                <Icon
                    size={18}
                    color={item.color}
                    strokeWidth={2.6}
                />
            </View>

            <Text style={styles.label}>
                {item.label}
            </Text>

            <Text style={styles.value}>
                {item.value}
            </Text>
        </>
    );
}

const styles = StyleSheet.create({
    grid: {
        marginTop: 18,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    card: {
        width: '48%',
        minHeight: 112,
        padding: 16,
        borderRadius: 24,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'rgba(226,232,240,0.95)',
        shadowColor: COLORS.navy,
        shadowOpacity: 0.06,
        shadowRadius: 14,
        shadowOffset: {
            width: 0,
            height: 8,
        },
        elevation: 2,
    },
    iconWrap: {
        width: 34,
        height: 34,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        marginTop: 12,
        color: '#574237',
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.7,
    },
    value: {
        marginTop: 5,
        color: COLORS.navy,
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
});
