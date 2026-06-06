import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '../components/shared/AppHeader';
import { BottomNav } from '../components/shared/BottomNav';
import { ProfileCard } from '../components/war-room/ProfileCard';

const COLORS = {
    background: '#FFF8F2',
};

export function WarRoom() {
    return (
        <SafeAreaView style={styles.root}>
            <AppHeader />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <ProfileCard />
            </ScrollView>

            <BottomNav activeTab="warroom" />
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
        paddingTop: 10,
        paddingBottom: 30,
    },
});