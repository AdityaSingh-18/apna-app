import { StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import {
    TrendingUp,
    TrendingDown,
} from 'lucide-react-native';

const COLORS = {
    navy: '#0D1B2A',
    brown: '#994700',
    brownSoft: '#FCE8D5',
    emerald: '#10B981',
    red: '#EF4444',
    slate: '#64748B',
    border: '#E2E8F0',
    white: '#FFFFFF',
};

type SocialAnalyticsItem = {
    label: string;
    value: string;
    change: string;
    trend: 'up' | 'down' | 'neutral';
    color: string;
    iconType: 'fa' | 'fa6';
    icon: React.ComponentProps<typeof FontAwesome>['name'] | React.ComponentProps<typeof FontAwesome6>['name'];
};

const SOCIAL_ANALYTICS: SocialAnalyticsItem[] = [
    {
        label: 'Instagram',
        value: '1,199,844',
        change: '+4%',
        trend: 'up',
        color: '#E1306C',
        iconType: 'fa',
        icon: 'instagram',
    },
    {
        label: 'Facebook',
        value: '849,674',
        change: '+2%',
        trend: 'up',
        color: '#1877F2',
        iconType: 'fa',
        icon: 'facebook',
    },
    {
        label: 'YouTube',
        value: '499,742',
        change: 'Trending',
        trend: 'neutral',
        color: '#FF0000',
        iconType: 'fa',
        icon: 'youtube-play',
    },
    {
        label: 'X',
        value: '24,808',
        change: '+12%',
        trend: 'up',
        color: COLORS.brown,
        iconType: 'fa6',
        icon: 'x-twitter',
    },
];

export const SocialAnalytics = () => {
    return (
        <View style={styles.section}>
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                    Live Analytics
                </Text>

                <View style={styles.liveDot} />
            </View>

            <View style={styles.grid}>
                {SOCIAL_ANALYTICS.map(item => (
                    <SocialAnalyticsCard
                        key={item.label}
                        item={item}
                    />
                ))}
            </View>
        </View>
    );
}

function SocialAnalyticsCard({
    item,
}: {
    item: SocialAnalyticsItem;
}) {
    const isPositive = item.trend === 'up';
    const isNegative = item.trend === 'down';
    const changeColor = isNegative ? COLORS.red : COLORS.emerald;

    return (
        <View style={styles.card}>
            <View style={styles.cardTop}>
                <View
                    style={[
                        styles.iconWrap,
                        {
                            backgroundColor: `${item.color}12`,
                        },
                    ]}
                >
                    {item.iconType === 'fa6' ? (
                        <FontAwesome6
                            name={item.icon as React.ComponentProps<typeof FontAwesome6>['name']}
                            size={22}
                            color={item.color}
                        />
                    ) : (
                        <FontAwesome
                            name={item.icon as React.ComponentProps<typeof FontAwesome>['name']}
                            size={26}
                            color={item.color}
                        />
                    )}
                </View>
            </View>

            <Text style={styles.value}>
                {item.value}
            </Text>

            {item.trend === 'neutral' ? (
                <View style={styles.trendingBadge}>
                    <Text style={styles.trendingText}>
                        {item.change}
                    </Text>
                </View>
            ) : (
                <View style={styles.changeRow}>
                    {isPositive ? (
                        <TrendingUp
                            size={18}
                            color={changeColor}
                            strokeWidth={3}
                        />
                    ) : (
                        <TrendingDown
                            size={18}
                            color={changeColor}
                            strokeWidth={3}
                        />
                    )}

                    <Text
                        style={[
                            styles.change,
                            {
                                color: changeColor,
                            },
                        ]}
                    >
                        {item.change}
                    </Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    section: {
        marginTop: 24,
    },
    sectionHeader: {
        marginBottom: 10,
        paddingHorizontal: 4,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    sectionTitle: {
        color: COLORS.navy,
        fontSize: 16,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    liveDot: {
        width: 12,
        height: 12,
        borderRadius: 8,
        backgroundColor: COLORS.brown,
        borderWidth: 2,
        borderColor: COLORS.brownSoft,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: 12,
    },
    card: {
        width: '48%',
        minHeight: 100,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 18,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.12)',
        shadowColor: COLORS.navy,
        shadowOpacity: 0.06,
        shadowRadius: 14,
        shadowOffset: {
            width: 0,
            height: 8,
        },
        elevation: 3,
    },
    cardTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    iconWrap: {
        width: 42,
        height: 42,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    value: {
        marginTop: 8,
        color: COLORS.navy,
        fontSize: 22,
        fontWeight: '900',
        letterSpacing: -0.6,
    },
    changeRow: {
        marginTop: 6,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    change: {
        fontSize: 14,
        fontWeight: '900',
    },
    trendingBadge: {
        alignSelf: 'flex-start',
        marginTop: 8,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 7,
        backgroundColor: COLORS.brownSoft,
    },
    trendingText: {
        color: COLORS.brown,
        fontSize: 10,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.4,
    },
});
