import { useNavigate } from 'react-router-dom';

import {
    Bell,
    Menu,
    Search,
    Settings,
} from 'lucide-react';

import appLogo from "@/assets/apna-logo-icon.png";
import { useProfile } from '@/hooks/useProfile';
import { formatName } from '@/utils';

type TopbarProps = {
    onMenuPress: () => void;
};

export const Topbar = ({
    onMenuPress,
}: TopbarProps) => {
    const navigate = useNavigate();

    const { profile } = useProfile();

    const nameLines = formatName(profile?.name);

    return (
        <header className="flex items-center z-40 border-b border-slate-200 shadow-sm shadow-slate-200 bg-white px-4 py-3 sm:px-6 md:py-4">
            <div className="flex items-center lg:hidden">
                <button
                    type="button"
                    onClick={onMenuPress}
                    className="mr-3 rounded-lg p-2 text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors"
                >
                    <Menu size={22} strokeWidth={2.4} />
                </button>

                <img src={appLogo} alt="Apna Yath logo" 
                    className="w-18 h-12"
                />
            </div>

            <div className="hidden w-full max-w-md items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 md:flex">
                <Search
                    size={17}
                    className="text-slate-400"
                    strokeWidth={2.4}
                />

                <input
                    type="text"
                    placeholder="Search voters, booths, issues..."
                    className="h-10 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
            </div>

            <div className="ml-auto flex items-center gap-3">
                <button
                    type="button"
                    className="relative rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-slate-700 hover:text-black cursor-pointer hover:bg-slate-200 transition-colors"
                >
                    <Bell size={22} strokeWidth={2} />

                    <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-red-300 animate-ping [animation-duration:2s]" />
                    
                    <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">2</span>
                </button>
                <button
                    type="button"
                    onClick={() => navigate("settings")}
                    className="relative rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-slate-700 hover:text-black cursor-pointer hover:bg-slate-200 transition-colors"
                >
                    <Settings size={22} strokeWidth={2} />
                </button>

                <div className="flex items-center gap-3">
                    {profile?.profileImage ? (
                        <img
                            src={profile.profileImage}
                            alt={profile.name}
                            className="h-9 w-9 rounded-full object-cover border border-slate-200"
                        />
                    ) : (
                        <div
                            className="flex h-9 w-9 items-center justify-center rounded-full
                                bg-slate-900 text-xs font-bold text-white"
                        >
                            {profile?.name.charAt(0).toUpperCase()}
                        </div>
                    )}

                    <div className="hidden sm:block">
                        <p className="max-w-40 text-sm font-semibold text-slate-900">
                            {nameLines.map((line, idx) => (
                                <span key={idx} className="block">
                                    {line}
                                </span>
                            ))}
                        </p>

                        <p className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">
                            {profile?.role === 'admin'
                                ? 'ADMIN'
                                : 'SUPER ADMIN'}
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}
