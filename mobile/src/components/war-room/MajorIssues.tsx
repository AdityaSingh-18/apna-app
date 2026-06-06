import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
    AlertTriangle,
    BriefcaseBusiness,
    ChevronDown,
    Droplets,
    HeartPulse,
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
    red: '#C81E1E',
    redSoft: '#FFF1F2',
    redBorder: '#FCA5A5',
    border: '#E2E8F0',
    white: '#FFFFFF',
};

type IssueId = 'water' | 'employment' | 'healthcare';

type Issue = {
    id: IssueId;
    title: string;
    percentage: number;
    mentions: string;
    description: string;
    icon: React.ComponentType<{
        size?: number;
        color?: string;
        strokeWidth?: number;
    }>;
};

const ISSUES: Issue[] = [
    {
        id: 'water',
        title: 'Water Scarcity',
        percentage: 95,
        mentions: '12.4K mentions',
        description: 'Severe lack of drinking water in rural areas during summer months.',
        icon: Droplets,
    },
    {
        id: 'employment',
        title: 'Youth Unemployment',
        percentage: 82,
        mentions: '8.9K mentions',
        description: 'Lack of local industries driving youth migration to other districts.',
        icon: BriefcaseBusiness,
    },
    {
        id: 'healthcare',
        title: 'Healthcare Infrastructure',
        percentage: 78,
        mentions: '5.2K mentions',
        description: 'Insufficient medical facilities and shortage of doctors in primary healthcare centers.',
        icon: HeartPulse,
    },
];

export const MajorIssues = () => {
    const [activeIssue, setActiveIssue] = useState<IssueId | null>('water');

    return (
        <View style={styles.section}>
            <View style={styles.header}>
                <View style={styles.headerIcon}>
                    <AlertTriangle
                        size={18}
                        color={COLORS.red}
                        strokeWidth={2.6}
                    />
                </View>

                <Text style={styles.title}>
                    Major Issues & Concerns
                </Text>
            </View>

            <View style={styles.list}>
                {ISSUES.map(issue => (
                    <IssueItem
                        key={issue.id}
                        issue={issue}
                        isActive={activeIssue === issue.id}
                        onPress={() => {
                            setActiveIssue(currentIssue =>
                                currentIssue === issue.id ? null : issue.id
                            );
                        }}
                    />
                ))}
            </View>
        </View>
    );
};

type IssueItemProps = {
    issue: Issue;
    isActive: boolean;
    onPress: () => void;
};

function IssueItem({
    issue,
    isActive,
    onPress,
}: IssueItemProps) {
    const Icon = issue.icon;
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
        width: `${interpolate(progress.value, [0, 1], [0, issue.percentage])}%`,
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
                styles.issueCard,
                isActive && styles.issueCardActive,
            ]}
        >
            <View style={styles.issueTop}>
                <View
                    style={[
                        styles.issueIcon,
                        isActive && styles.issueIconActive,
                    ]}
                >
                    <Icon
                        size={18}
                        color={isActive ? COLORS.white : COLORS.red}
                        strokeWidth={2.6}
                    />
                </View>

                <Text
                    style={styles.issueTitle}
                    numberOfLines={1}
                >
                    {issue.title}
                </Text>

                <View style={styles.issueRight}>
                    <Text style={styles.percentage}>
                        {issue.percentage}%
                    </Text>

                    <Animated.View style={chevronStyle}>
                        <ChevronDown
                            size={18}
                            color={COLORS.red}
                            strokeWidth={2.6}
                        />
                    </Animated.View>
                </View>
            </View>

            <Animated.View style={[styles.issueContent, contentStyle]}>
                <Text style={styles.description}>
                    {issue.description}
                </Text>

                <View style={styles.metaRow}>
                    <Text style={styles.metaText}>
                        Severity Analysis
                    </Text>

                    <View style={styles.metaDot} />

                    <Text style={styles.metaText}>
                        {issue.mentions}
                    </Text>
                </View>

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
        backgroundColor: '#FEE2E2',
    },
    title: {
        color: COLORS.red,
        fontSize: 20,
        fontWeight: '900',
        letterSpacing: -0.4,
    },
    list: {
        marginTop: 18,
        gap: 12,
    },
    issueCard: {
        padding: 12,
        borderRadius: 20,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    issueCardActive: {
        backgroundColor: COLORS.redSoft,
        borderColor: COLORS.redBorder,
        shadowColor: COLORS.red,
        shadowOpacity: 0.16,
        shadowRadius: 14,
        shadowOffset: {
            width: 0,
            height: 8,
        },
        elevation: 4,
    },
    issueTop: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    issueIcon: {
        width: 40,
        height: 40,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#EEF4FF',
    },
    issueIconActive: {
        backgroundColor: COLORS.red,
    },
    issueTitle: {
        flex: 1,
        color: COLORS.navy,
        fontSize: 14,
        fontWeight: '800',
    },
    issueRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    percentage: {
        color: COLORS.red,
        fontSize: 18,
        fontWeight: '900',
        letterSpacing: -0.4,
    },
    issueContent: {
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
    metaRow: {
        marginTop: 12,
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 7,
    },
    metaText: {
        color: COLORS.red,
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.7,
    },
    metaDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: COLORS.red,
    },
    progressTrack: {
        marginTop: 12,
        width: '100%',
        height: 7,
        borderRadius: 999,
        backgroundColor: 'rgba(200,30,30,0.12)',
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 999,
        backgroundColor: COLORS.red,
    },
});
