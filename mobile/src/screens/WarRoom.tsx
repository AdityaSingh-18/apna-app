import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/shared/AppHeader';
import { BottomNav, BottomTabKey } from '@/components/shared/BottomNav';
import { ProfileCard } from '@/components/war-room/ProfileCard';
import { SocialLinks } from '@/components/war-room/SocialLinks';
import { SocialAnalytics } from '@/components/war-room/SocialAnalytics';
import { VoteDistribution } from '@/components/war-room/VoterDistribution';
import { MajorIssues } from '@/components/war-room/MajorIssues';
import { KeyStrategies } from '@/components/war-room/KeyStrategies';
import { VotersTable } from '@/components/war-room/VotersTable';
import { useWarRoom } from '@/hooks/useWarRoom';

const COLORS = {
    background: '#FFF8F2',
};

type WarRoomProps = {
    activeTab: BottomTabKey;
    setActiveTab: (tab: BottomTabKey) => void; 
    onTabPress: (tab: BottomTabKey) => void;
};

export function WarRoom({activeTab, setActiveTab, onTabPress}: WarRoomProps) {
    const {
        loading,

        majorIssues,
        keyStrategies,
        recentVoters,
    } = useWarRoom();
    
    return (
        <SafeAreaView style={styles.root}>
            <AppHeader />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <ProfileCard />
                <SocialLinks />
                <SocialAnalytics />
                <VoteDistribution />
                <MajorIssues data={majorIssues} />
                <KeyStrategies data={keyStrategies} />
                <VotersTable data={recentVoters} setActiveTab={setActiveTab} />
            </ScrollView>

            <BottomNav activeTab={activeTab} onTabPress={onTabPress}/>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        paddingHorizontal: 12,
        paddingTop: 16,
        paddingBottom: 100,
    },
});
