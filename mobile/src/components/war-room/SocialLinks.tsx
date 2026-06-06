import { Pressable, StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const COLORS = {
    navy: '#0D1B2A',
    brown: '#994700',
    slate: '#64748B',
    white: '#FFFFFF',
};

const SOCIAL_LINKS = [
    {
        label: 'FACEBOOK',
        type: 'fa' as const,
        icon: 'facebook',
        color: '#1877F2',
    },
    {
        label: 'INSTAGRAM',
        type: 'fa' as const,
        icon: 'instagram',
        color: '#E1306C',
    },
    {
        label: 'YOUTUBE',
        type: 'fa' as const,
        icon: 'youtube-play',
        color: '#FF0000',
    },
    {
        label: 'X',
        type: 'fa6' as const,
        icon: 'x-twitter',
        color: '#0D1B2A',
    },
];

export const SocialLinks = () => {
    return (
        <View style={styles.card}>
            <View style={styles.socialRow}>
                {SOCIAL_LINKS.map(item => (
                    <Pressable
                        key={item.label}
                        style={styles.socialButton}
                    >
                        <View
                            style={[
                                styles.iconCircle,
                                {
                                    backgroundColor: `${item.color}14`,
                                },
                            ]}
                        >
                            {item.type === 'fa6' ? (
                                <FontAwesome6
                                    name={item.icon as any}
                                    size={24}
                                    color={item.color}
                                />
                            ) : (
                                <FontAwesome
                                    name={item.icon as any}
                                    size={24}
                                    color={item.color}
                                />
                            )}
                        </View>

                        <Text style={styles.socialLabel}>
                            {item.label}
                        </Text>
                    </Pressable>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        marginTop: 24,
        paddingVertical: 16,
        paddingHorizontal: 10,
        borderRadius: 30,
        backgroundColor: COLORS.white,
        shadowColor: COLORS.navy,
        shadowOpacity: 0.08,
        shadowRadius: 20,
        shadowOffset: {
            width: 0,
            height: 10,
        },
        elevation: 4,
    },
    socialRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 2,
    },
    socialButton: {
        flex: 1,
        minHeight: 82,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconCircle: {
        width: 50,
        height: 50,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    socialLabel: {
        marginTop: 8,
        color: '#574237',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
});
