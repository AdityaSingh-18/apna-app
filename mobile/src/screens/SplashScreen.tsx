import React, { useEffect } from "react";
import {
    View,
    Image,
    StyleSheet,
} from "react-native";

import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
} from "react-native-reanimated";

export const SplashScreen = () => {
    const opacity = useSharedValue(0);
    const scale = useSharedValue(0.8);

    useEffect(() => {
        opacity.value = withTiming(1, {
            duration: 1200,
        });

        scale.value = withTiming(1, {
            duration: 1200,
        });
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [
            {
                scale: scale.value,
            },
        ],
    }));

    return (
        <View style={styles.container}>
            <Animated.Image
                source={require("../assets/apna-logo-icon.png")}
                style={[
                    styles.logo,
                    animatedStyle,
                ]}
                resizeMode="contain"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
    },

    logo: {
        width: 220,
        height: 220,
    },
});
