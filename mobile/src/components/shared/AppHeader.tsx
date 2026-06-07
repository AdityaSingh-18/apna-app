import { Pressable, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { Bell, MoreVertical } from 'lucide-react-native';

const COLORS = {
    navy: '#0D1B2A',
    border: '#E2E8F0',
};

type AppHeaderProps = {
    onNotificationPress?: () => void;
    onMenuPress?: () => void;
};

export function AppHeader({
    onNotificationPress,
    onMenuPress,
}: AppHeaderProps) {
    return (
        <View style={styles.header}>
            <Image
                source={require('../../assets/apna-logo-icon.svg')}
                style={styles.logo}
                contentFit="contain"
            />

            <View style={styles.headerActions}>
                <Pressable
                    style={styles.iconButton}
                    onPress={onNotificationPress}
                >
                    <Bell
                        size={24}
                        color={COLORS.navy}
                        strokeWidth={2.5}
                    />

                    <View style={styles.notificationDot} />
                </Pressable>

                <Pressable
                    style={styles.iconButton}
                    onPress={onMenuPress}
                >
                    <MoreVertical
                        size={26}
                        color={COLORS.navy}
                        strokeWidth={2.5}
                    />
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        height: 70,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(240,240,240,0.9)',
    },
    logo: {
        width: 50,
        height: 50,
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    iconButton: {
        width: 24,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    notificationDot: {
        position: 'absolute',
        top: 9,
        right: 4,
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: '#DC2626',
    },
});
