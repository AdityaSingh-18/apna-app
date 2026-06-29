import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Image,
} from "react-native";

export default function LoginScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <View style={styles.container}>

            <Image
                source={require("../assets/apna-logo-icon.png")}
                style={styles.logo}
            />

            <Text style={styles.title}>
                Welcome Back
            </Text>

            <Text style={styles.subtitle}>
                Login to continue
            </Text>

            <TextInput
                placeholder="Email"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
            />

            <TextInput
                placeholder="Password"
                secureTextEntry
                style={styles.input}
                value={password}
                onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>
                    Login
                </Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 30,
        justifyContent: "center",
        backgroundColor: "#fff",
    },

    logo: {
        width: 130,
        height: 130,
        alignSelf: "center",
        marginBottom: 35,
    },

    title: {
        fontSize: 30,
        fontWeight: "700",
        color: "#111827",
        textAlign: "center",
    },

    subtitle: {
        fontSize: 16,
        color: "#6B7280",
        textAlign: "center",
        marginBottom: 40,
    },

    input: {
        borderWidth: 1,
        borderColor: "#E5E7EB",
        borderRadius: 12,
        padding: 16,
        marginBottom: 18,
        fontSize: 16,
    },

    button: {
        backgroundColor: "#4F46E5",
        padding: 18,
        borderRadius: 12,
        marginTop: 10,
    },

    buttonText: {
        color: "#fff",
        textAlign: "center",
        fontSize: 18,
        fontWeight: "600",
    },
});
