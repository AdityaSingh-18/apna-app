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

type BoothStats = {
    totalBooths: number;
    coveredBooths: number;
    criticalBooths: number;
    averageTurnout: number;
};

type BoothStatsProps = {
    stats: BoothStats;
};

type StatItem = {
    label: string;
    value: string;
    color: string;
    icon: ComponentType<{
        size?: number;
        color?: string;
        strokeWidth?: number;
    }>;
};

export const BoothStats = ({ stats }: BoothStatsProps) => {
    const statItems: StatItem[] = [
        {
            label: 'Total Booths',
            value: String(stats.totalBooths),
            color: COLORS.brown,
            icon: Landmark,
        },
        {
            label: 'Covered',
            value: String(stats.coveredBooths),
            color: COLORS.emerald,
            icon: CheckCircle2,
        },
        {
            label: 'Critical',
            value: String(stats.criticalBooths),
            color: COLORS.red,
            icon: AlertTriangle,
        },
        {
            label: 'Avg. Turnout',
            value: `${stats.averageTurnout}%`,
            color: COLORS.amber,
            icon: TrendingUp,
        },
    ];

    return (
        <View style={styles.grid}>
            {statItems.map((item, index) => (
                <AnimatedStatCard key={item.label} item={item} index={index} />
            ))}
        </View>
    );
}

type AnimatedStatCardProps = {
    item: StatItem;
    index: number;
};

function AnimatedStatCard({ item, index }: AnimatedStatCardProps) {
    const Icon = item.icon;
    const progress = useSharedValue(0);

    useEffect(() => {
        progress.value = withDelay(
            index * 120,
            withTiming(1, {
                duration: 520,
                easing: Easing.out(Easing.cubic),
            })
        );
    }, [index, progress]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: progress.value,
        transform: [
            {
                translateY: interpolate(progress.value, [0, 1], [18, 0]),
            },
            {
                scale: interpolate(progress.value, [0, 1], [0.96, 1]),
            },
        ],
    }));

    return (
        <Animated.View style={[styles.card, animatedStyle]}>
            <View
                style={[
                    styles.iconWrap,
                    {
                        backgroundColor: `${item.color}14`,
                    },
                ]}
            >
                <Icon size={18} color={item.color} strokeWidth={2.6} />
            </View>
            <Text style={styles.label}>{item.label}</Text>
            <Text style={styles.value}>{item.value}</Text>
        </Animated.View>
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
        shadowOpacity: 0.08,
        shadowRadius: 18,
        shadowOffset: {
            width: 0,
            height: 10,
        },
        elevation: 4,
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
