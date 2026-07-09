import { useNavigate } from 'react-router-dom';

import {
    ArrowLeft,
    Bell,
    Menu,
    Settings,
} from 'lucide-react';

import { useProfile } from '@/hooks/useProfile';
import { formatName, getInitials } from '@/utils';
import { useManageUserStore } from '@/store/useManageUserStore';

import appLogo from "@/assets/apna-logo-icon.png";
import { useState } from 'react';
import { SwitchUserModal } from '../global/manage-users/SwitchUserModal';

type TopbarProps = {
    onMenuPress: () => void;
};

export const Topbar = ({
    onMenuPress,
}: TopbarProps) => {
    const navigate = useNavigate();
    const [switchModalOpen, setSwitchModalOpen] = useState(false);
    
    const { 
        manageUser, 
        clearManageUser,
    } = useManageUserStore();

    const { profile } = useProfile();
    const nameLines = formatName(profile?.name);

    return (
        <header className="z-50 bg-white border-b border-slate-200 shadow-sm shadow-slate-200">
            <div className="flex items-center justify-between px-4 py-3 sm:px-6 border-b border-slate-200">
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

                {manageUser && (
                    <div className="hidden lg:flex items-center gap-6 flex-1">
                        <button
                            onClick={() => { 
                                clearManageUser(); 
                                navigate('/manage-users'); 
                            }}
                            className="flex items-center bg-slate-200 p-2 gap-1 rounded-full text-slate-700 cursor-pointer border border-slate-200"
                        >
                            <ArrowLeft size={16} />
                        </button>
                        <div className='flex items-center gap-3 border-l border-slate-300 pl-6'>
                            {manageUser.profileImage ? (
                                <img
                                    src={manageUser.profileImage}
                                    alt={manageUser.name}
                                    className="h-12 w-12 rounded-full object-cover"
                                />
                            ) : (
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-700">
                                    {getInitials(manageUser.name)}
                                </div>
                            )}
                            <div className="leading-tight">
                                <p className="max-w-44 truncate text-lg font-medium text-slate-700">
                                    {manageUser.name}
                                </p>
                                <p className="max-w-44 truncate text-[13px] text-slate-500">
                                    {[manageUser.title, manageUser.party, manageUser.location]
                                        .filter(Boolean)
                                        .join(" • ")}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSwitchModalOpen(true)}
                                className="ml-4 px-3 py-1 cursor-pointer shadow hover:shadow-lg rounded border border-amber-200 hover:border-amber-500 text-amber-500 transition-colors hover:bg-amber-500 hover:text-white"
                            >
                                <span className="text-sm font-semibold">
                                    Switch
                                </span>    
                            </button>
                        </div>
                    </div>
                )}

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

                    <div className="flex items-center gap-2">
                        {profile?.profileImage ? (
                            <img
                                src={profile.profileImage}
                                alt={profile.name}
                                className="h-10 w-10 rounded-full object-cover border border-slate-200"
                            />
                        ) : (
                            <div
                                className="flex h-10 w-10 items-center justify-center rounded-full
                                    bg-slate-900 text-sm font-bold text-white"
                            >
                                {profile?.name.charAt(0).toUpperCase()}
                            </div>
                        )}

                        <div className="hidden sm:block">
                            <p className="max-w-40 font-semibold text-slate-900">
                                {nameLines.map((line, idx) => (
                                    <span key={idx} className="block">
                                        {line}
                                    </span>
                                ))}
                            </p>

                            <p className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">
                                {profile?.role}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {manageUser && (
                <div className="lg:hidden px-4 py-3 sm:px-6 border-t border-slate-200">
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => { 
                                clearManageUser(); 
                                navigate('/manage-users'); 
                            }}
                            className="flex items-center bg-slate-200 p-1.5 gap-1 rounded-full text-slate-700 
                                cursor-pointer border border-slate-200 flex-shrink-0"
                        >
                            <ArrowLeft size={16} />
                        </button>
                        <div className='flex items-center gap-3 flex-1 min-w-0'>
                            {manageUser.profileImage ? (
                                <img
                                    src={manageUser.profileImage}
                                    alt={manageUser.name}
                                    className="h-12 w-12 rounded-full object-cover flex-shrink-0"
                                />
                            ) : (
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 
                                    text-lg font-bold text-amber-700 flex-shrink-0">
                                    {getInitials(manageUser.name)}
                                </div>
                            )}
                            <div className="leading-tight min-w-0">
                                <p className="truncate font-semibold text-slate-700">
                                    {manageUser.name}
                                </p>
                                <p className="truncate text-sm text-slate-500">
                                    {[manageUser.title, manageUser.party, manageUser.location]
                                        .filter(Boolean)
                                        .join(" • ")}
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setSwitchModalOpen(true)}
                            className="px-3 py-1 cursor-pointer shadow hover:shadow-lg rounded border border-amber-200 hover:border-amber-500 text-amber-500 transition-colors hover:bg-amber-500 hover:text-white"
                        >
                            <span className="text-sm font-semibold">
                                Switch
                            </span>    
                        </button>
                    </div>
                </div>
            )}

            <SwitchUserModal
                open={switchModalOpen}
                onClose={() => setSwitchModalOpen(false)}
            />
        </header>
    );
}
