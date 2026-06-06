import { useEffect, useState } from "react";

import { StatusBar } from "expo-status-bar";    
import { SafeAreaProvider } from "react-native-safe-area-context";

import { SplashScreen } from "@/screens/SplashScreen";
import "./global.css";

export default function App() {
    const [showSplash, setShowSplash] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSplash(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <SafeAreaProvider>
            <StatusBar style="auto" />
            {showSplash && <SplashScreen />}
        </SafeAreaProvider>
    );
}
