import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import Svg, { Circle, G } from 'react-native-svg';
import Animated, {
    Easing,
    interpolate,
    runOnJS,
    type SharedValue,
    useAnimatedProps,
    useAnimatedReaction,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const COLORS = {
    navy: '#0D1B2A',
    brown: '#994700',
    brownSoft: '#FCE8D5',
    emerald: '#10B981',
    orange: '#F97316',
    red: '#C81E1E',
    slate: '#64748B',
    border: '#E2E8F0',
    bg: '#FFF8F2',
    white: '#FFFFFF',
};

type RegionKey = 'north' | 'central' | 'south';

type VoteItem = {
    label: string;
    value: number;
    percentage: number;
    color: string;
};

type RegionVoteData = {
    key: RegionKey;
    label: string;
    total: number;
    data: VoteItem[];
};

const REGION_DATA: RegionVoteData[] = [
    {
        key: 'north',
        label: 'North',
        total: 180000,
        data: [
            {
                label: 'Base Voters',
                value: 72000,
                percentage: 40,
                color: COLORS.emerald,
            },
            {
                label: 'Opposition',
                value: 45000,
                percentage: 25,
                color: COLORS.red,
            },
            {
                label: 'Undecided',
                value: 63000,
                percentage: 35,
                color: COLORS.orange,
            },
        ],
    },
    {
        key: 'central',
        label: 'Central',
        total: 200000,
        data: [
            {
                label: 'Base Voters',
                value: 60000,
                percentage: 30,
                color: COLORS.emerald,
            },
            {
                label: 'Opposition',
                value: 40000,
                percentage: 20,
                color: COLORS.red,
            },
            {
                label: 'Undecided',
                value: 100000,
                percentage: 50,
                color: COLORS.orange,
            },
        ],
    },
    {
        key: 'south',
        label: 'South',
        total: 160000,
        data: [
            {
                label: 'Base Voters',
                value: 56000,
                percentage: 35,
                color: COLORS.emerald,
            },
            {
                label: 'Opposition',
                value: 48000,
                percentage: 30,
                color: COLORS.red,
            },
            {
                label: 'Undecided',
                value: 56000,
                percentage: 35,
                color: COLORS.orange,
            },
        ],
    },
];

function formatNumber(value: number) {
    return new Intl.NumberFormat('en-IN').format(value);
}

function formatTotal(value: number) {
    if (value >= 100000) {
        return `${Math.round(value / 1000)}K`;
    }

    return formatNumber(value);
}

function useAnimatedNumber(
    targetValue: number,
    triggerKey: string,
    duration = 1000
) {
    const progress = useSharedValue(0);
    const [value, setValue] = useState(0);

    useEffect(() => {
        progress.value = 0;
        setValue(0);

        progress.value = withTiming(1, {
            duration,
            easing: Easing.out(Easing.cubic),
        });
    }, [duration, progress, targetValue, triggerKey]);

    useAnimatedReaction(
        () => {
            return Math.round(
                interpolate(progress.value, [0, 1], [0, targetValue])
            );
        },
        currentValue => {
            runOnJS(setValue)(currentValue);
        },
        [targetValue]
    );

    return value;
}

export function VoteDistribution() {
    const [activeRegion, setActiveRegion] = useState<RegionKey>('central');
    const chartProgress = useSharedValue(0);

    const selectedRegion = useMemo(() => {
        return (
            REGION_DATA.find(region => region.key === activeRegion) ??
            REGION_DATA[1]
        );
    }, [activeRegion]);

    const animatedTotal = useAnimatedNumber(
        selectedRegion.total,
        selectedRegion.key,
        1000
    );

    useEffect(() => {
        chartProgress.value = 0;

        chartProgress.value = withTiming(1, {
            duration: 1000,
            easing: Easing.out(Easing.cubic),
        });
    }, [activeRegion, chartProgress]);

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.title}>
                    Voter Distribution
                </Text>

                <Text style={styles.subtitle}>
                    Tap region to explore voter split
                </Text>
            </View>

            <View style={styles.mapContainer}>
                <Image
                    source={require('../../assets/map.png')}
                    style={styles.mapImage}
                    contentFit="contain"
                />
            </View>

            <View style={styles.regionTabs}>
                {REGION_DATA.map(region => {
                    const isActive = region.key === activeRegion;

                    return (
                        <Pressable
                            key={region.key}
                            style={[
                                styles.regionTab,
                                isActive && styles.regionTabActive,
                            ]}
                            onPress={() => setActiveRegion(region.key)}
                        >
                            <Text
                                style={[
                                    styles.regionTabText,
                                    isActive && styles.regionTabTextActive,
                                ]}
                            >
                                {region.label}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>

            <View style={styles.chartContainer}>
                <DonutChart
                    progress={chartProgress}
                    totalCount={animatedTotal}
                    data={selectedRegion.data}
                />
            </View>

            <View style={styles.infoList}>
                {selectedRegion.data.map(item => (
                    <VoteInfoRow
                        key={`${selectedRegion.key}-${item.label}`}
                        item={item}
                        triggerKey={selectedRegion.key}
                    />
                ))}
            </View>
        </View>
    );
}

type DonutChartProps = {
    progress: SharedValue<number>;
    totalCount: number;
    data: VoteItem[];
};

function DonutChart({
    progress,
    totalCount,
    data,
}: DonutChartProps) {
    const radius = 58;
    const strokeWidth = 24;
    const circumference = 2 * Math.PI * radius;

    const firstArc = (data[0].percentage / 100) * circumference;
    const secondArc = (data[1].percentage / 100) * circumference;
    const thirdArc = (data[2].percentage / 100) * circumference;

    const firstProps = useAnimatedProps(() => ({
        strokeDasharray: `${firstArc * progress.value} ${circumference}`,
    }));

    const secondProps = useAnimatedProps(() => ({
        strokeDasharray: `${secondArc * progress.value} ${circumference}`,
        strokeDashoffset: -firstArc * progress.value,
    }));

    const thirdProps = useAnimatedProps(() => ({
        strokeDasharray: `${thirdArc * progress.value} ${circumference}`,
        strokeDashoffset: -(firstArc + secondArc) * progress.value,
    }));

    return (
        <View style={styles.donutWrap}>
            <Svg
                width={172}
                height={172}
                viewBox="0 0 172 172"
            >
                <G
                    rotation="-90"
                    origin="86, 86"
                >
                    <Circle
                        cx="86"
                        cy="86"
                        r={radius}
                        stroke="#EEF2F7"
                        strokeWidth={strokeWidth}
                        fill="none"
                    />

                    <AnimatedCircle
                        cx="86"
                        cy="86"
                        r={radius}
                        stroke={data[0].color}
                        strokeWidth={strokeWidth}
                        strokeLinecap="butt"
                        fill="none"
                        animatedProps={firstProps}
                    />

                    <AnimatedCircle
                        cx="86"
                        cy="86"
                        r={radius}
                        stroke={data[1].color}
                        strokeWidth={strokeWidth}
                        strokeLinecap="butt"
                        fill="none"
                        animatedProps={secondProps}
                    />

                    <AnimatedCircle
                        cx="86"
                        cy="86"
                        r={radius}
                        stroke={data[2].color}
                        strokeWidth={strokeWidth}
                        strokeLinecap="butt"
                        fill="none"
                        animatedProps={thirdProps}
                    />
                </G>
            </Svg>

            <View style={styles.donutCenter}>
                <Text style={styles.donutValue}>
                    {formatTotal(totalCount)}
                </Text>

                <Text style={styles.donutLabel}>
                    Total
                </Text>
            </View>
        </View>
    );
}

type VoteInfoRowProps = {
    item: VoteItem;
    triggerKey: string;
};

function VoteInfoRow({
    item,
    triggerKey,
}: VoteInfoRowProps) {
    const animatedValue = useAnimatedNumber(item.value, triggerKey, 1000);
    const animatedPercentage = useAnimatedNumber(
        item.percentage,
        triggerKey,
        1000
    );

    return (
        <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
                <View
                    style={[
                        styles.infoDot,
                        {
                            backgroundColor: item.color,
                        },
                    ]}
                />

                <Text
                    style={styles.infoLabel}
                    numberOfLines={1}
                >
                    {item.label}
                </Text>
            </View>

            <View style={styles.infoRight}>
                <Text style={styles.infoValue}>
                    {formatNumber(animatedValue)}
                </Text>

                <Text style={styles.infoPercentage}>
                    {animatedPercentage}%
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        marginTop: 24,
        padding: 18,
        borderRadius: 28,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'rgba(226,232,240,0.95)',
        shadowColor: COLORS.navy,
        shadowOpacity: 0.08,
        shadowRadius: 20,
        shadowOffset: {
            width: 0,
            height: 10,
        },
        elevation: 4,
    },
    header: {
        marginBottom: 14,
    },
    title: {
        color: COLORS.navy,
        fontSize: 22,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    subtitle: {
        marginTop: 4,
        color: '#574237',
        fontSize: 13,
        fontWeight: '700',
    },
    mapContainer: {
        height: 210,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    mapImage: {
        width: '100%',
        height: 210,
    },
    regionTabs: {
        marginTop: 14,
        padding: 4,
        borderRadius: 999,
        backgroundColor: COLORS.bg,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.12)',
        flexDirection: 'row',
        gap: 6,
    },
    regionTab: {
        flex: 1,
        height: 38,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
    },
    regionTabActive: {
        backgroundColor: COLORS.brownSoft,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.16)',
    },
    regionTabText: {
        color: COLORS.slate,
        fontSize: 12,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.6,
    },
    regionTabTextActive: {
        color: COLORS.brown,
    },
    chartContainer: {
        marginTop: 22,
        alignItems: 'center',
        justifyContent: 'center',
    },
    donutWrap: {
        width: 172,
        height: 172,
        alignItems: 'center',
        justifyContent: 'center',
    },
    donutCenter: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    donutValue: {
        color: COLORS.navy,
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: -0.6,
    },
    donutLabel: {
        marginTop: 2,
        color: COLORS.slate,
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    infoList: {
        marginTop: 22,
        gap: 12,
    },
    infoRow: {
        minHeight: 58,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 18,
        backgroundColor: COLORS.bg,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.1)',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    infoLeft: {
        flex: 1,
        paddingRight: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    infoDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
    },
    infoLabel: {
        flex: 1,
        color: COLORS.navy,
        fontSize: 14,
        fontWeight: '800',
    },
    infoRight: {
        minWidth: 96,
        alignItems: 'flex-end',
    },
    infoValue: {
        color: COLORS.navy,
        fontSize: 18,
        fontWeight: '900',
        letterSpacing: -0.4,
    },
    infoPercentage: {
        marginTop: 2,
        color: '#574237',
        fontSize: 11,
        fontWeight: '900',
    },
});
