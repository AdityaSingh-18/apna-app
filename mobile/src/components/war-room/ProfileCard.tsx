import type { ComponentType } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import {
    Award,
    BriefcaseBusiness,
    Check,
    MapPin,
    UsersRound,
} from 'lucide-react-native';

const COLORS = {
    navy: '#0D1B2A',
    brown: '#994700',
    amber: '#F28C18',
    emerald: '#10B981',
    border: '#E2E8F0',
    white: '#FFFFFF',
};

const PROFILE = {
    name: 'Ravindra Singh Bhati',
    role: 'MLA',
    location: 'Sheo',
    age: '26',
    experience: '1st Time MLA',
    type: 'Independent',
};

export const ProfileCard = () => {
    return (
        <View style={styles.profileCard}>
            <View style={styles.profileInfo}>
                <View style={styles.verifiedRow}>
                    <Text style={styles.name}>
                        {PROFILE.name}
                    </Text>

                    <View style={styles.verifiedBadge}>
                        <Check
                            size={13}
                            color={COLORS.white}
                            strokeWidth={3}
                        />
                    </View>
                </View>

                <Text style={styles.role}>
                    {PROFILE.role}
                </Text>

                <View style={styles.pillsWrap}>
                    <InfoPill
                        icon={MapPin}
                        text={PROFILE.location}
                        color={COLORS.emerald}
                    />

                    <InfoPill
                        icon={UsersRound}
                        text={`Age ${PROFILE.age}`}
                        color={COLORS.brown}
                    />

                    <InfoPill
                        icon={BriefcaseBusiness}
                        text={PROFILE.experience}
                        color={COLORS.navy}
                    />

                    <InfoPill
                        icon={Award}
                        text={PROFILE.type}
                        color={COLORS.amber}
                    />
                </View>
            </View>

            <Image
                source={require('../../assets/candidate.png')}
                style={styles.candidateImage}
                contentFit="contain"
            />
        </View>
    );
}

type InfoPillProps = {
    icon: ComponentType<{
        size?: number;
        color?: string;
        strokeWidth?: number;
    }>;
    text: string;
    color: string;
};

function InfoPill({
    icon: Icon,
    text,
    color,
}: InfoPillProps) {
    return (
        <View style={styles.infoPill}>
            <Icon
                size={14}
                color={color}
                strokeWidth={2.6}
            />

            <Text style={styles.infoPillText}>
                {text.toUpperCase()}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    profileCard: {
        minHeight: 350,
        borderRadius: 30,
        overflow: 'hidden',
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'rgba(226,232,240,0.95)',
        shadowColor: COLORS.navy,
        shadowOpacity: 0.1,
        shadowRadius: 24,
        shadowOffset: {
            width: 0,
            height: 14,
        },
        elevation: 5,
    },
    profileInfo: {
        width: '58%',
        minHeight: 350,
        paddingLeft: 20,
        paddingRight: 12,
        paddingTop: 10,
        paddingBottom: 10,
        justifyContent: 'center',
        zIndex: 3,
    },
    verifiedRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    name: {
        flexShrink: 1,
        color: COLORS.navy,
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: -0.8,
        lineHeight: 28,
    },
    verifiedBadge: {
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.emerald,
    },
    role: {
        marginTop: 8,
        color: COLORS.brown,
        fontSize: 16,
        fontWeight: '800',
    },
    pillsWrap: {
        marginTop: 20,
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 9,
    },
    infoPill: {
        minHeight: 34,
        paddingHorizontal: 12,
        borderRadius: 18,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#FFF8F2',
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.12)',
    },
    infoPillText: {
        color: '#574237',
        fontSize: 11,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    candidateImage: {
        position: 'absolute',
        right: -6,
        bottom: -6,
        width: '55%',
        height: '100%',
        zIndex: 2,
    },
});
