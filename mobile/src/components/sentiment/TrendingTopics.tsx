import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
    AlertTriangle,
    MessageSquare,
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
    emeraldSoft: '#ECFDF5',
    red: '#DC2626',
    redSoft: '#FEF2F2',
    slate: '#64748B',
    border: '#E2E8F0',
    bg: '#FFF8F2',
    white: '#FFFFFF',
};

type TopicType = 'positive' | 'neutral' | 'negative';

type TrendingTopic = {
    id: number;
    title: string;
    description: string;
    sentimentLabel: string;
    type: TopicType;
    positiveScore: number;
    negativeScore: number;
};

const TOPICS: TrendingTopic[] = [
    {
        id: 1,
        title: 'Youth Employment Promises',
        description: 'Recent rally speech clip viral on Instagram (+45k views)',
        sentimentLabel: 'Highly Positive',
        type: 'positive',
        positiveScore: 85,
        negativeScore: 0,
    },
    {
        id: 2,
        title: 'Water Crisis Solutions',
        description: 'Facebook groups debating feasibility of proposed canal extension.',
        sentimentLabel: 'Mixed / Neutral',
        type: 'neutral',
        positiveScore: 58,
        negativeScore: 22,
    },
    {
        id: 3,
        title: 'Opposition Allegations',
        description: 'WhatsApp forwards regarding generic manifesto claims gaining traction.',
        sentimentLabel: 'Negative Spike',
        type: 'negative',
        positiveScore: 0,
        negativeScore: 65,
    },
];

export function TrendingTopics() {
    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.title}>
                    Trending Topics in Sheo
                </Text>

                <Text style={styles.subtitle}>
                    AI-detected topics from social and local sources
                </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.list}>
                {TOPICS.map((topic, index) => (
                    <TopicItem
                        key={topic.id}
                        topic={topic}
                        index={index}
                    />
                ))}
            </View>
        </View>
    );
}

type TopicItemProps = {
    topic: TrendingTopic;
    index: number;
};

function TopicItem({
    topic,
    index,
}: TopicItemProps) {
    const progress = useSharedValue(0);

    useEffect(() => {
        progress.value = withDelay(
            index * 120,
            withTiming(1, {
                duration: 650,
                easing: Easing.out(Easing.cubic),
            })
        );
    }, [index, progress]);

    const rowStyle = useAnimatedStyle(() => ({
        opacity: progress.value,
        transform: [
            {
                translateY: interpolate(progress.value, [0, 1], [16, 0]),
            },
        ],
    }));

    const positiveBarStyle = useAnimatedStyle(() => ({
        width: `${interpolate(progress.value, [0, 1], [0, topic.positiveScore])}%`,
    }));

    const negativeBarStyle = useAnimatedStyle(() => ({
        width: `${interpolate(progress.value, [0, 1], [0, topic.negativeScore])}%`,
    }));

    const config = getTopicConfig(topic.type);
    const Icon = config.icon;

    return (
        <Animated.View style={[styles.topicRow, rowStyle]}>
            <View
                style={[
                    styles.topicIcon,
                    {
                        backgroundColor: config.background,
                    },
                ]}
            >
                <Icon
                    size={21}
                    color={config.color}
                    strokeWidth={2.5}
                />
            </View>

            <View style={styles.topicContent}>
                <View style={styles.topicTop}>
                    <Text
                        style={styles.topicTitle}
                        numberOfLines={1}
                    >
                        {topic.title}
                    </Text>

                    <Text
                        style={[
                            styles.sentimentLabel,
                            {
                                color: config.color,
                            },
                        ]}
                    >
                        {topic.sentimentLabel}
                    </Text>
                </View>

                <Text
                    style={styles.topicDescription}
                    numberOfLines={2}
                >
                    {topic.description}
                </Text>

                <View style={styles.progressTrack}>
                    <Animated.View
                        style={[
                            styles.positiveBar,
                            positiveBarStyle,
                        ]}
                    />

                    {topic.negativeScore > 0 ? (
                        <Animated.View
                            style={[
                                styles.negativeBar,
                                negativeBarStyle,
                            ]}
                        />
                    ) : null}
                </View>
            </View>
        </Animated.View>
    );
}

function getTopicConfig(type: TopicType) {
    if (type === 'positive') {
        return {
            icon: TrendingUp,
            color: COLORS.emerald,
            background: COLORS.emeraldSoft,
        };
    }

    if (type === 'negative') {
        return {
            icon: AlertTriangle,
            color: COLORS.red,
            background: COLORS.redSoft,
        };
    }

    return {
        icon: MessageSquare,
        color: COLORS.brown,
        background: COLORS.brownSoft,
    };
}

const styles = StyleSheet.create({
    card: {
        marginTop: 18,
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
        gap: 4,
    },
    title: {
        color: COLORS.navy,
        fontSize: 22,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    subtitle: {
        color: '#574237',
        fontSize: 13,
        fontWeight: '700',
        lineHeight: 18,
    },
    divider: {
        marginTop: 16,
        height: 1,
        backgroundColor: 'rgba(153,71,0,0.16)',
    },
    list: {
        marginTop: 18,
        gap: 20,
    },
    topicRow: {
        flexDirection: 'row',
        gap: 12,
    },
    topicIcon: {
        width: 48,
        height: 48,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    topicContent: {
        flex: 1,
    },
    topicTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
    },
    topicTitle: {
        flex: 1,
        color: COLORS.navy,
        fontSize: 15,
        fontWeight: '900',
    },
    sentimentLabel: {
        fontSize: 11,
        fontWeight: '900',
    },
    topicDescription: {
        marginTop: 4,
        color: '#574237',
        fontSize: 13,
        fontWeight: '700',
        lineHeight: 18,
    },
    progressTrack: {
        marginTop: 10,
        height: 6,
        borderRadius: 999,
        backgroundColor: 'rgba(203,213,225,0.75)',
        overflow: 'hidden',
        flexDirection: 'row',
    },
    positiveBar: {
        height: '100%',
        borderRadius: 999,
        backgroundColor: COLORS.emerald,
    },
    negativeBar: {
        height: '100%',
        borderRadius: 999,
        backgroundColor: COLORS.red,
    },
});
