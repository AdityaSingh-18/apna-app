import { useNavigate, useLocation } from 'react-router-dom';
import { useManageUserStore } from "@/store/useManageUserStore";
import { showSuccess } from '@/lib/toast';
import {
    LucideHeartPulse,
    LayoutGrid,
    LogOut,
    ShieldCheck,
    UsersRound,
    Store,
    X,
    UserCog,
    User
} from 'lucide-react';
import appLogo from "@/assets/apna-logo-icon.png";

type SidebarProps = {
    isOpen: boolean;
    onClose: () => void;
};

export const Sidebar = ({ 
    isOpen,
    onClose,
}: SidebarProps) => {
    return (
        <>
            <aside className="fixed left-0 top-0 z-50 hidden h-screen w-64 bg-slate-100 lg:block">
                <SidebarContent 
                    onClose={onClose}
                />
            </aside>

            {isOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label="Close sidebar"
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                        onClick={onClose}
                    />
                    <aside className="absolute left-0 top-0 h-full w-64 bg-slate-100 shadow-2xl">
                        <SidebarContent 
                            showCloseButton 
                            onClose={onClose}
                        />
                    </aside>
                </div>
            )}
        </>
    );
};

function SidebarContent({
    showCloseButton = false,
    onClose,
}: {
    showCloseButton?: boolean;
    onClose: () => void;
}) {
    const { 
        manageUser, 
        clearManageUser 
    } = useManageUserStore();
    
    const navigate = useNavigate();
    const { pathname } = useLocation();
    
    const admin = JSON.parse(localStorage.getItem('admin') ?? '{}');

    const handleLogout = () => {
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin');``

        clearManageUser();

        showSuccess('Logged out successfully');

        navigate('/login', { replace: true });
    };

    return (
        <div className="flex h-full flex-col border-r border-slate-300">
            <div className="flex h-18.5 items-center justify-between border-b border-b-slate-300 mx-4">
                <div className="flex gap-4 items-center justify-center">
                    <img src={appLogo} alt="Apna Yath logo" className="w-18 h-12" />
                    <div className="flex flex-col">
                        <h1 className="text-lg font-bold tracking-tight">Apna Yath</h1>
                        <p className="text-[10px] font-medium tracking-wider text-slate-600 uppercase">
                            Admin Panel
                        </p>
                    </div>
                </div>
                {showCloseButton && (
                    <button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-400 cursor-pointer hover:bg-slate-800 hover:text-white">
                        <X size={18} />
                    </button>
                )}
            </div>

            <nav className="flex-1 space-y-6 p-4 overflow-y-auto">
                {manageUser ? (
                    <div className="space-y-1">
                        <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            User Center
                        </p>
                        {[
                            { label: 'Dashboard', path: `/${manageUser.id}/dashboard`, icon: LayoutGrid },
                            { label: 'War Room', path: `/${manageUser.id}/war-room`, icon: ShieldCheck },
                            { label: 'User Voters', path: `/${manageUser.id}/voters`, icon: UsersRound },
                            { label: 'User Booths', path: `/${manageUser.id}/booths`, icon: Store },
                            { label: 'Sentiments', path: `/${manageUser.id}/sentiments`, icon: LucideHeartPulse },
                        ].map(item => {
                            const Icon = item.icon;
                            const isActive = pathname === item.path;
                            return (
                                <button
                                    key={item.path}
                                    onClick={() => { navigate(item.path); onClose(); }}
                                    className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors cursor-pointer ${isActive ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-800 hover:text-white'}`}
                                >
                                    <Icon size={20} strokeWidth={2.5} />
                                    <span className="font-semibold">{item.label}</span>
                                </button>
                            );
                        })}
                    </div>
                ) : (
                    <div className="space-y-1">
                        {[
                            { label: 'Dashboard', path: '/dashboard', icon: LayoutGrid },
                            { label: 'Voters', path: '/voters', icon: UsersRound },
                            { label: 'Booths', path: '/booths', icon: Store },
                            { label: 'Manage Users', path: '/manage-users', icon: User },
                        ].map(item => {
                            const Icon = item.icon;
                            const isActive = pathname === item.path;
                            return (
                                <button
                                    key={item.path}
                                    onClick={() => { navigate(item.path); onClose(); }}
                                    className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors cursor-pointer ${isActive ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-800 hover:text-white'}`}
                                >
                                    <Icon size={20} strokeWidth={2.5} />
                                    <span className="font-semibold">{item.label}</span>
                                </button>
                            );
                        })}

                        {admin.role === 'Super Admin' && (
                            <div className="pt-4 mt-4 border-t border-slate-300 space-y-1">
                                <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                    System Management
                                </p>
                                <button
                                    onClick={() => { navigate('/system-admins'); onClose(); }}
                                    className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors cursor-pointer ${pathname === '/admin/system-admins' ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-800 hover:text-white'}`}
                                >
                                    <UserCog size={20} strokeWidth={2.5} />
                                    <span className="font-semibold">Admins</span>
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </nav>

            <div className="border-t border-slate-300 mx-4 py-2">
                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-slate-600 cursor-pointer transition-colors hover:bg-red-700 hover:text-white"
                >
                    <LogOut size={18} strokeWidth={2.4} />
                    <span className="font-semibold">Logout</span>
                </button>
            </div>
        </div>
    );
}
