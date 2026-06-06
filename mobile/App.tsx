import { useEffect, useState } from "react";

import { StatusBar } from "expo-status-bar";    
import { SafeAreaProvider } from "react-native-safe-area-context";

import { SplashScreen } from "@/screens/SplashScreen";
import { WarRoom } from "@/screens/WarRoom";

import "./global.css";

export default function App() {
    const [showSplash, setShowSplash] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSplash(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    if(showSplash) {
        return (
            <>
                <StatusBar style="dark" backgroundColor="white" />
                <SplashScreen />
            </>
        );
    }

    return (
        <SafeAreaProvider>
            <StatusBar style="dark" backgroundColor="white"/>
            <WarRoom />
        </SafeAreaProvider>
    );
}
