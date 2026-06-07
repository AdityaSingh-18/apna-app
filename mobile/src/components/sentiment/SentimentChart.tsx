import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import {
    MessageSquare,
    ThumbsDown,
    ThumbsUp,
} from 'lucide-react-native';
import Animated, {
    Easing,
    interpolate,
    useAnimatedProps,
    type SharedValue,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const COLORS = {
    navy: '#0D1B2A',
    brown: '#994700',
    emerald: '#10B981',
    emeraldSoft: '#ECFDF5',
    red: '#DC2626',
    redSoft: '#FEF2F2',
    slate: '#64748B',
    border: '#E2E8F0',
    bg: '#FFF8F2',
    white: '#FFFFFF',
};

const SENTIMENT = {
    overallMood: 75,
    weeklyChange: '+4% this week',
    positive: 62,
    neutral: 25,
    negative: 13,
};

export const SentimentChart = () => {
    const chartProgress = useSharedValue(0);
    const cardProgress = useSharedValue(0);

    useEffect(() => {
        cardProgress.value = withTiming(1, {
            duration: 500,
            easing: Easing.out(Easing.cubic),
        });

        chartProgress.value = withTiming(SENTIMENT.overallMood, {
            duration: 1100,
            easing: Easing.out(Easing.cubic),
        });
    }, [cardProgress, chartProgress]);

    const cardStyle = useAnimatedStyle(() => ({
        opacity: cardProgress.value,
        transform: [
            {
                translateY: interpolate(cardProgress.value, [0, 1], [18, 0]),
            },
            {
                scale: interpolate(cardProgress.value, [0, 1], [0.97, 1]),
            },
        ],
    }));

    return (
        <Animated.View style={[styles.card, cardStyle]}>
            <View style={styles.header}>
                <Text style={styles.title}>
                    Overall Campaign Mood
                </Text>

                <Text style={styles.subtitle}>
                    AI sentiment summary
                </Text>
            </View>

            <View style={styles.chartWrap}>
                <MoodRing progress={chartProgress} />

                <View style={styles.centerContent}>
                    <Text style={styles.moodValue}>
                        {SENTIMENT.overallMood}%
                    </Text>

                    <Text style={styles.weeklyChange}>
                        {SENTIMENT.weeklyChange}
                    </Text>
                </View>
            </View>

            <View style={styles.sentimentGrid}>
                <SentimentStat
                    icon="positive"
                    label="Positive"
                    value={SENTIMENT.positive}
                    color={COLORS.emerald}
                    backgroundColor={COLORS.emeraldSoft}
                />

                <SentimentStat
                    icon="neutral"
                    label="Neutral"
                    value={SENTIMENT.neutral}
                    color={COLORS.brown}
                    backgroundColor={COLORS.bg}
                />

                <SentimentStat
                    icon="negative"
                    label="Negative"
                    value={SENTIMENT.negative}
                    color={COLORS.red}
                    backgroundColor={COLORS.redSoft}
                />
            </View>
        </Animated.View>
    );
}

type MoodRingProps = {
    progress: SharedValue<number>;
};

function MoodRing({
    progress,
}: MoodRingProps) {
    const radius = 68;
    const strokeWidth = 18;
    const circumference = 2 * Math.PI * radius;

    const animatedProps = useAnimatedProps(() => ({
        strokeDashoffset:
            circumference - (circumference * progress.value) / 100,
    }));

    return (
        <Svg
            width={190}
            height={190}
            viewBox="0 0 190 190"
        >
            <G
                rotation="-90"
                origin="95, 95"
            >
                <Circle
                    cx="95"
                    cy="95"
                    r={radius}
                    stroke="rgba(16,185,129,0.12)"
                    strokeWidth={strokeWidth}
                    fill="none"
                />

                <AnimatedCircle
                    cx="95"
                    cy="95"
                    r={radius}
                    stroke={COLORS.emerald}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={`${circumference} ${circumference}`}
                    animatedProps={animatedProps}
                    fill="none"
                />
            </G>
        </Svg>
    );
}

type SentimentStatProps = {
    icon: 'positive' | 'neutral' | 'negative';
    label: string;
    value: number;
    color: string;
    backgroundColor: string;
};

function SentimentStat({
    icon,
    label,
    value,
    color,
    backgroundColor,
}: SentimentStatProps) {
    return (
        <View style={styles.statItem}>
            <View
                style={[
                    styles.statIcon,
                    {
                        backgroundColor,
                    },
                ]}
            >
                {icon === 'positive' ? (
                    <ThumbsUp
                        size={18}
                        color={color}
                        strokeWidth={2}
                    />
                ) : null}

                {icon === 'neutral' ? (
                    <MessageSquare
                        size={18}
                        color={color}
                        strokeWidth={2}
                    />
                ) : null}

                {icon === 'negative' ? (
                    <ThumbsDown
                        size={18}
                        color={color}
                        strokeWidth={2}
                    />
                ) : null}
            </View>

            <Text
                style={[
                    styles.statLabel,
                    {
                        color,
                    },
                ]}
            >
                {label}
            </Text>

            <Text style={styles.statValue}>
                {value}%
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        marginTop: 8,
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
        alignItems: 'center',
    },
    title: {
        color: '#574237',
        fontSize: 13,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    subtitle: {
        marginTop: 4,
        color: COLORS.slate,
        fontSize: 12,
        fontWeight: '700',
    },
    chartWrap: {
        marginTop: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    centerContent: {
        position: 'absolute',
        alignItems: 'center',
    },
    moodValue: {
        color: COLORS.navy,
        fontSize: 32,
        fontWeight: '900',
        letterSpacing: -1,
    },
    weeklyChange: {
        marginTop: 4,
        color: COLORS.emerald,
        fontSize: 13,
        fontWeight: '900',
    },
    sentimentGrid: {
        marginTop: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    statItem: {
        flex: 1,
        minHeight: 88,
        alignItems: 'center',
        borderLeftWidth: 1,
        borderLeftColor: 'rgba(223, 223, 223, 0.7)',
    },
    statIcon: {
        width: 36,
        height: 36,
        borderRadius: 11,
        alignItems: 'center',
        justifyContent: 'center',
    },
    statLabel: {
        marginTop: 8,
        fontSize: 16,
        fontWeight: '900',
    },
    statValue: {
        marginTop: 5,
        color: COLORS.navy,
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
});
