import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
    Bolt,
    ChevronDown,
    Lightbulb,
    Target,
    UsersRound,
} from 'lucide-react-native';
import Animated, {
    Easing,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

const COLORS = {
    navy: '#0D1B2A',
    green: '#00B86B',
    greenSoft: '#ECFDF5',
    greenBorder: '#86EFAC',
    slate: '#64748B',
    border: '#E2E8F0',
    white: '#FFFFFF',
};

type StrategyId = 'youth' | 'water' | 'booth';

type Strategy = {
    id: StrategyId;
    title: string;
    percentage: number;
    description: string;
    action: string;
    icon: React.ComponentType<{
        size?: number;
        color?: string;
        strokeWidth?: number;
    }>;
};

const STRATEGIES: Strategy[] = [
    {
        id: 'youth',
        title: 'Focus on Youth Engagement',
        percentage: 85,
        description: 'Build stronger connection with first-time and young voters using local events, digital outreach, and volunteer networks.',
        action: 'Digital Team • Youth Campaign',
        icon: Target,
    },
    {
        id: 'water',
        title: 'Address Water Scarcity',
        percentage: 92,
        description: 'Prioritize water-related complaints and create booth-wise communication around drinking water and summer supply issues.',
        action: 'Ground Team • Issue Response',
        icon: Bolt,
    },
    {
        id: 'booth',
        title: 'Booth-Level Management',
        percentage: 76,
        description: 'Track weak booths, assign local volunteers, and improve voter follow-up for low-connectivity areas.',
        action: 'Booth Team • Field Operations',
        icon: UsersRound,
    },
];

export const KeyStrategies = () => {
    const [activeStrategy, setActiveStrategy] = useState<StrategyId | null>('youth');

    return (
        <View style={styles.section}>
            <View style={styles.header}>
                <View style={styles.headerIcon}>
                    <Lightbulb
                        size={18}
                        color={COLORS.green}
                        strokeWidth={2.6}
                    />
                </View>

                <Text style={styles.title}>
                    Key Strategies
                </Text>
            </View>

            <View style={styles.list}>
                {STRATEGIES.map(strategy => (
                    <StrategyItem
                        key={strategy.id}
                        strategy={strategy}
                        isActive={activeStrategy === strategy.id}
                        onPress={() => {
                            setActiveStrategy(currentStrategy =>
                                currentStrategy === strategy.id ? null : strategy.id
                            );
                        }}
                    />
                ))}
            </View>
        </View>
    );
};

type StrategyItemProps = {
    strategy: Strategy;
    isActive: boolean;
    onPress: () => void;
};

function StrategyItem({
    strategy,
    isActive,
    onPress,
}: StrategyItemProps) {
    const Icon = strategy.icon;
    const progress = useSharedValue(isActive ? 1 : 0);

    useEffect(() => {
        progress.value = withTiming(isActive ? 1 : 0, {
            duration: 420,
            easing: Easing.out(Easing.cubic),
        });
    }, [isActive, progress]);

    const contentStyle = useAnimatedStyle(() => ({
        maxHeight: interpolate(progress.value, [0, 1], [0, 130]),
        opacity: progress.value,
        transform: [
            {
                translateY: interpolate(progress.value, [0, 1], [-8, 0]),
            },
        ],
    }));

    const progressFillStyle = useAnimatedStyle(() => ({
        width: `${interpolate(progress.value, [0, 1], [0, strategy.percentage])}%`,
    }));

    const chevronStyle = useAnimatedStyle(() => ({
        transform: [
            {
                rotate: `${interpolate(progress.value, [0, 1], [0, 180])}deg`,
            },
        ],
    }));

    return (
        <Pressable
            onPress={onPress}
            style={[
                styles.strategyCard,
                isActive && styles.strategyCardActive,
            ]}
        >
            <View style={styles.strategyTop}>
                <View
                    style={[
                        styles.strategyIcon,
                        isActive && styles.strategyIconActive,
                    ]}
                >
                    <Icon
                        size={18}
                        color={isActive ? COLORS.white : COLORS.green}
                        strokeWidth={2.6}
                    />
                </View>

                <Text
                    style={styles.strategyTitle}
                    numberOfLines={1}
                >
                    {strategy.title}
                </Text>

                <View style={styles.strategyRight}>
                    <Text style={styles.percentage}>
                        {strategy.percentage}%
                    </Text>

                    <Animated.View style={chevronStyle}>
                        <ChevronDown
                            size={18}
                            color={COLORS.green}
                            strokeWidth={2.6}
                        />
                    </Animated.View>
                </View>
            </View>

            <Animated.View style={[styles.strategyContent, contentStyle]}>
                <Text style={styles.description}>
                    {strategy.description}
                </Text>

                <Text style={styles.actionText}>
                    {strategy.action}
                </Text>

                <View style={styles.progressTrack}>
                    <Animated.View
                        style={[
                            styles.progressFill,
                            progressFillStyle,
                        ]}
                    />
                </View>
            </Animated.View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    section: {
        marginTop: 24,
        padding: 16,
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
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    headerIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.greenSoft,
    },
    title: {
        color: COLORS.green,
        fontSize: 20,
        fontWeight: '900',
        letterSpacing: -0.4,
    },
    list: {
        marginTop: 18,
        gap: 12,
    },
    strategyCard: {
        padding: 12,
        borderRadius: 20,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    strategyCardActive: {
        backgroundColor: COLORS.greenSoft,
        borderColor: COLORS.greenBorder,
        shadowColor: COLORS.green,
        shadowOpacity: 0.12,
        shadowRadius: 14,
        shadowOffset: {
            width: 0,
            height: 8,
        },
        elevation: 4,
    },
    strategyTop: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    strategyIcon: {
        width: 40,
        height: 40,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#EEF4FF',
    },
    strategyIconActive: {
        backgroundColor: COLORS.green,
    },
    strategyTitle: {
        flex: 1,
        color: COLORS.navy,
        fontSize: 14,
        fontWeight: '800',
    },
    strategyRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    percentage: {
        color: COLORS.green,
        fontSize: 18,
        fontWeight: '900',
        letterSpacing: -0.4,
    },
    strategyContent: {
        width: '100%',
        overflow: 'hidden',
    },
    description: {
        marginTop: 14,
        color: '#574237',
        fontSize: 13,
        fontWeight: '600',
        lineHeight: 20,
    },
    actionText: {
        marginTop: 12,
        color: COLORS.green,
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.7,
    },
    progressTrack: {
        marginTop: 12,
        width: '100%',
        height: 7,
        borderRadius: 999,
        backgroundColor: 'rgba(0,184,107,0.12)',
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 999,
        backgroundColor: COLORS.green,
    },
});
