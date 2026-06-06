import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
    HeartPulse,
    Home,
    UsersRound,
    Vote,
} from 'lucide-react-native';

const COLORS = {
    navy: '#0D1B2A',
    brown: '#994700',
    brownSoft: '#FCE8D5',
    slate: '#64748B',
    white: '#FFFFFF',
};

export type BottomTabKey = 'warRoom' | 'voters' | 'booths' | 'sentiment';

type BottomNavProps = {
    activeTab: BottomTabKey;
    onTabPress?: (tab: BottomTabKey) => void;
};

const NAV_ITEMS = [
    {
        key: 'warRoom',
        label: 'WarRoom',
        icon: Home,
    },
    {
        key: 'voters',
        label: 'Voters',
        icon: UsersRound,
    },
    {
        key: 'booths',
        label: 'Booths',
        icon: Vote,
    },
    {
        key: 'sentiment',
        label: 'Sentiment',
        icon: HeartPulse,
    },
] satisfies {
    key: BottomTabKey;
    label: string;
    icon: React.ComponentType<{
        size?: number;
        color?: string;
        strokeWidth?: number;
    }>;
}[];

export const BottomNav = ({
    activeTab,
    onTabPress,
}: BottomNavProps) => {
    return (
        <View style={styles.bottomNav}>
            {NAV_ITEMS.map(item => {
                const Icon = item.icon;
                const isActive = item.key === activeTab;

                return (
                    <Pressable
                        key={item.key}
                        style={[
                            styles.navItem,
                            isActive && styles.navItemActive,
                        ]}
                        onPress={() => onTabPress?.(item.key)}
                    >
                        <Icon
                            size={21}
                            color={isActive ? COLORS.brown : COLORS.slate}
                            strokeWidth={2.5}
                        />

                        <Text
                            style={[
                                styles.navText,
                                isActive && styles.navTextActive,
                            ]}
                        >
                            {item.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    bottomNav: {
        position: 'absolute',
        left: 10,
        right: 10,
        bottom: 12,
        height: 70,
        padding: 8,
        borderRadius: 32,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'rgba(226,232,240,0.95)',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        shadowColor: COLORS.navy,
        shadowOpacity: 0.14,
        shadowRadius: 20,
        shadowOffset: {
            width: 0,
            height: 10,
        },
        elevation: 9,
    },
    navItem: {
        flex: 1,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
    },
    navItemActive: {
        backgroundColor: COLORS.brownSoft,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.16)',
    },
    navText: {
        color: COLORS.slate,
        fontSize: 12,
        fontWeight: '900',
    },
    navTextActive: {
        color: COLORS.brown,
    },
});
