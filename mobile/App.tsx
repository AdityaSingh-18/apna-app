import { useEffect, useState } from "react";

import { StatusBar } from "expo-status-bar";    
import { SafeAreaProvider } from "react-native-safe-area-context";

import { SplashScreen } from "@/screens/SplashScreen";
import { WarRoom } from "@/screens/WarRoom";
import { Voters } from "@/screens/Voters";
import { Booths } from "@/screens/Booths";
import { Sentiment } from "@/screens/Sentiment";

import type { BottomTabKey } from '@/components/shared/BottomNav';

import "./global.css";

export default function App() {
    const [showSplash, setShowSplash] = useState(true);
    const [activeTab, setActiveTab] = useState<BottomTabKey>('warRoom');

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSplash(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    if(showSplash) {
        return (
            <SafeAreaProvider>
                <StatusBar style="dark" />
                <SplashScreen />
            </SafeAreaProvider>
        );
    }

    return (
        <SafeAreaProvider>
            <StatusBar style="auto" />
            {activeTab === 'warRoom' && <WarRoom activeTab={activeTab} setActiveTab={setActiveTab} onTabPress={setActiveTab} />}
            {activeTab === 'voters' && <Voters activeTab={activeTab} onTabPress={setActiveTab} />}
            {activeTab === 'booths' && <Booths activeTab={activeTab} onTabPress={setActiveTab} />}
            {activeTab === 'sentiment' && <Sentiment activeTab={activeTab} onTabPress={setActiveTab} />}
        </SafeAreaProvider>
    );
}
