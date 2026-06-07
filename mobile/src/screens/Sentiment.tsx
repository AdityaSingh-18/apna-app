import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    Activity,
    Sparkles,
} from 'lucide-react-native';

import { AppHeader } from '@/components/shared/AppHeader';
import {
    BottomNav,
    type BottomTabKey,
} from '@/components/shared/BottomNav';
import { SentimentChart } from '@/components/sentiment/SentimentChart';
import { TrendingTopics } from '@/components/sentiment/TrendingTopics';

const COLORS = {
    navy: '#0D1B2A',
    brown: '#994700',
    emerald: '#10B981',
    emeraldSoft: '#D1FAE5',
    bg: '#FFF8F2',
    white: '#FFFFFF',
};

type SentimentProps = {
    activeTab: BottomTabKey;
    onTabPress: (tab: BottomTabKey) => void;
};

export function Sentiment({
    activeTab,
    onTabPress,
}: SentimentProps) {
    return (
        <SafeAreaView style={styles.root}>
            <AppHeader />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <View style={styles.titleRow}>
                    <View style={styles.titleIcon}>
                        <Activity
                            size={28}
                            color={COLORS.emerald}
                            strokeWidth={2}
                        />
                    </View>

                    <View style={styles.titleTextBlock}>
                        <Text style={styles.title}>
                            Public Sentiment AI
                        </Text>

                        <Text style={styles.subtitle}>
                            Live tracking of social mood and local news impact
                        </Text>
                    </View>
                </View>
                <View style={styles.liveBadge}>
                    <Sparkles
                        size={14}
                        color={COLORS.emerald}
                        strokeWidth={2.6}
                    />

                    <Text style={styles.liveBadgeText}>
                        Live Analysis Active
                    </Text>
                </View>

                <SentimentChart />

                <TrendingTopics />
            </ScrollView>

            <BottomNav
                activeTab={activeTab}
                onTabPress={onTabPress}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: COLORS.bg,
    },
    scrollContent: {
        paddingHorizontal: 12,
        paddingTop: 16,
        paddingBottom: 100,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    titleIcon: {
        width: 50,
        height: 50,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.emeraldSoft,
    },
    titleTextBlock: {
        flex: 1,
    },
    title: {
        color: COLORS.navy,
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    subtitle: {
        marginTop: 3,
        color: '#574237',
        fontSize: 12,
        fontWeight: '700',
        lineHeight: 18,
    },
    liveBadge: {
        alignSelf: 'flex-start',
        minHeight: 34,
        paddingHorizontal: 12,
        marginTop: 16,
        borderRadius: 999,
        backgroundColor: COLORS.emeraldSoft,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
    },
    liveBadgeText: {
        color: COLORS.emerald,
        fontSize: 12,
        fontWeight: '900',
    },
});
