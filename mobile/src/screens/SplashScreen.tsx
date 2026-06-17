import { useEffect, type ReactNode } from 'react';
import { Dimensions, StatusBar, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
    BarChart3,
    MapPin,
    ShieldCheck,
    Sparkles,
    UsersRound,
} from 'lucide-react-native';
import Animated, {
    Easing,
    interpolate,
    type SharedValue,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withRepeat,
    withSequence,
    withTiming,
} from 'react-native-reanimated';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const COLORS = {
    navy: '#0D1B2A',
    navy2: '#06172A',
    amber: '#F28C18',
    amberSoft: '#FFB347',
    emerald: '#10B981',
    white: '#FFFFFF',
    muted: '#CBD5E1',
};

type FloatingIconProps = {
    x: number;
    y: number;
    delayScale?: number;
    icons: SharedValue<number>;
    glow: SharedValue<number>;
    children: ReactNode;
    variant?: 'box' | 'sparkle';
};

function FloatingIcon({
    x,
    y,
    delayScale = 0,
    icons,
    glow,
    children,
    variant = 'box',
}: FloatingIconProps) {
    const animatedStyle = useAnimatedStyle(() => ({
        opacity: icons.value,
        transform: [
            {
                translateX: x,
            },
            {
                translateY:
                    y + interpolate(glow.value, [0, 1], [0, -8 - delayScale]),
            },
            {
                scale: interpolate(icons.value, [0, 1], [0.75, 1]),
            },
        ],
    }));

    return (
        <Animated.View
            style={[
                variant === 'box' ? styles.floatingIcon : styles.sparkle,
                animatedStyle,
            ]}
        >
            {children}
        </Animated.View>
    );
}

export const SplashScreen = () => {
    const logo = useSharedValue(0);
    const rings = useSharedValue(0);
    const icons = useSharedValue(0);
    const progress = useSharedValue(0);
    const glow = useSharedValue(0);

    useEffect(() => {
        logo.value = withTiming(1, {
            duration: 850,
            easing: Easing.out(Easing.back(1.4)),
        });

        rings.value = withDelay(
            350,
            withRepeat(
                withTiming(1, {
                    duration: 1700,
                    easing: Easing.out(Easing.cubic),
                }),
                -1,
                false
            )
        );

        icons.value = withDelay(
            650,
            withTiming(1, {
                duration: 900,
                easing: Easing.out(Easing.cubic),
            })
        );

        progress.value = withDelay(
            300,
            withTiming(1, {
                duration: 2000,
                easing: Easing.inOut(Easing.quad),
            })
        );

        glow.value = withRepeat(
            withSequence(
                withTiming(1, {
                    duration: 1200,
                    easing: Easing.inOut(Easing.quad),
                }),
                withTiming(0, {
                    duration: 1200,
                    easing: Easing.inOut(Easing.quad),
                })
            ),
            -1,
            true
        );
    }, [glow, icons, logo, progress, rings]);

    const logoStyle = useAnimatedStyle(() => ({
        opacity: logo.value,
        transform: [
            {
                scale: interpolate(logo.value, [0, 1], [0.72, 1]),
            },
            {
                translateY: interpolate(logo.value, [0, 1], [22, 0]),
            },
        ],
    }));

    const ringOneStyle = useAnimatedStyle(() => ({
        opacity: interpolate(rings.value, [0, 0.5, 1], [0.55, 0.22, 0]),
        transform: [
            {
                scale: interpolate(rings.value, [0, 1], [0.55, 1.75]),
            },
        ],
    }));

    const ringTwoStyle = useAnimatedStyle(() => ({
        opacity: interpolate(rings.value, [0, 0.6, 1], [0.35, 0.16, 0]),
        transform: [
            {
                scale: interpolate(rings.value, [0, 1], [0.75, 2.2]),
            },
        ],
    }));

    const progressStyle = useAnimatedStyle(() => ({
        width: `${interpolate(progress.value, [0, 1], [10, 100])}%`,
    }));

    return (
        <SafeAreaView style={styles.root}>
            <StatusBar barStyle="light-content" />

            <LinearGradient
                colors={[COLORS.navy2, COLORS.navy, '#17324A', '#0F766E']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            <View style={styles.gridGlow} />

            <View style={styles.centerStage}>
                <Animated.View
                    style={[
                        styles.ring,
                        styles.ringOne,
                        ringOneStyle,
                    ]}
                />

                <Animated.View
                    style={[
                        styles.ring,
                        styles.ringTwo,
                        ringTwoStyle,
                    ]}
                />

                <FloatingIcon
                    x={-width * 0.28}
                    y={-150}
                    delayScale={2}
                    icons={icons}
                    glow={glow}
                >
                    <BarChart3
                        size={24}
                        color={COLORS.emerald}
                        strokeWidth={2.4}
                    />
                </FloatingIcon>

                <FloatingIcon
                    x={width * 0.24}
                    y={-132}
                    delayScale={4}
                    icons={icons}
                    glow={glow}
                >
                    <MapPin
                        size={24}
                        color={COLORS.emerald}
                        strokeWidth={2.4}
                    />
                </FloatingIcon>

                <FloatingIcon
                    x={-width * 0.32}
                    y={-10}
                    delayScale={1}
                    icons={icons}
                    glow={glow}
                >
                    <ShieldCheck
                        size={25}
                        color={COLORS.white}
                        strokeWidth={2.3}
                    />
                </FloatingIcon>

                <FloatingIcon
                    x={width * 0.28}
                    y={-8}
                    delayScale={6}
                    icons={icons}
                    glow={glow}
                >
                    <UsersRound
                        size={25}
                        color={COLORS.amberSoft}
                        strokeWidth={2.3}
                    />
                </FloatingIcon>

                <FloatingIcon
                    x={width * 0.18}
                    y={-206}
                    delayScale={3}
                    icons={icons}
                    glow={glow}
                    variant="sparkle"
                >
                    <Sparkles
                        size={18}
                        color={COLORS.amberSoft}
                    />
                </FloatingIcon>

                <Animated.View style={[styles.logoWrap, logoStyle]}>
                    <Image
                        source={require('../assets/apna-logo-icon.png')}
                        style={styles.logoImage}
                        contentFit="contain"
                    />

                    <Text style={styles.title}>
                        Apna <Text style={styles.titleAccent}>App</Text>
                    </Text>
                </Animated.View>
            </View>

            <View style={styles.bottomArea}>
                <View style={styles.progressTrack}>
                    <Animated.View
                        style={[
                            styles.progressFill,
                            progressStyle,
                        ]}
                    />
                </View>

                <Text style={styles.loadingText}>
                    Preparing your war room...
                </Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    gridGlow: {
        position: 'absolute',
        bottom: -80,
        width: width * 1.35,
        height: 190,
        borderTopLeftRadius: 260,
        borderTopRightRadius: 260,
        backgroundColor: 'rgba(16,185,129,0.16)',
    },
    centerStage: {
        width,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoWrap: {
        alignItems: 'center',
    },
    title: {
        marginTop: 10,
        color: COLORS.white,
        fontSize: 42,
        fontWeight: '800',
        letterSpacing: -1.2,
    },
    titleAccent: {
        color: COLORS.amberSoft,
    },
    ring: {
        position: 'absolute',
        width: 230,
        height: 230,
        borderRadius: 115,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.45)',
    },
    ringOne: {
        borderColor: 'rgba(242,140,24,0.45)',
    },
    ringTwo: {
        width: 300,
        height: 300,
        borderRadius: 150,
        borderColor: 'rgba(16,185,129,0.35)',
    },
    floatingIcon: {
        position: 'absolute',
        width: 52,
        height: 52,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255,255,255,0.11)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.14)',
    },
    sparkle: {
        position: 'absolute',
    },
    bottomArea: {
        position: 'absolute',
        bottom: 72,
        width: '76%',
        alignItems: 'center',
    },
    progressTrack: {
        width: '100%',
        height: 4,
        borderRadius: 99,
        backgroundColor: 'rgba(255,255,255,0.18)',
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 99,
        backgroundColor: COLORS.emerald,
    },
    loadingText: {
        marginTop: 18,
        color: COLORS.white,
        fontSize: 14,
        fontWeight: '700',
        letterSpacing: 0.4,
    },
    logoImage: {
        width: 140,
        height: 140,
    },
});
