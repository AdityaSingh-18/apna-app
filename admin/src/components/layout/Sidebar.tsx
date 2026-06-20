import {
    NavLink,
    useNavigate,
} from 'react-router-dom';

import {
    LucideHeartPulse,
    LayoutGrid,
    LogOut,
    ShieldCheck,
    UsersRound,
    Store,
    X,
} from 'lucide-react';

const NAV_ITEMS = [
    {
        label: 'Dashboard',
        path: '/dashboard',
        icon: LayoutGrid,
    },
    {
        label: 'War Room',
        path: '/war-room',
        icon: ShieldCheck,
    },
    {
        label: 'Voters',
        path: '/voters',
        icon: UsersRound,
    },
    {
        label: 'Booths',
        path: '/booths',
        icon: Store,
    },
    {
        label: 'Sentiments',
        path: '/sentiments',
        icon: LucideHeartPulse,
    },
];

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
            <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 bg-slate-900 lg:block">
                <SidebarContent onClose={onClose} />
            </aside>

            {isOpen ? (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label="Close sidebar"
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    <aside className="absolute left-0 top-0 h-full w-64 bg-slate-900 shadow-2xl">
                        <SidebarContent
                            showCloseButton
                            onClose={onClose}
                        />
                    </aside>
                </div>
            ) : null}
        </>
    );
}

type SidebarContentProps = {
    showCloseButton?: boolean;
    onClose: () => void;
};

function SidebarContent({
    showCloseButton = false,
    onClose,
}: SidebarContentProps) {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('admin_token');
        navigate('/login', { replace: true,});
    };

    return (
        <div className="flex h-full flex-col">
            <div className="flex h-16 items-center justify-between border-b border-slate-800 px-4">
                <div>
                    <h1 className="text-base font-bold tracking-tight text-white">
                        Apna App
                    </h1>

                    <p className="text-xs font-medium text-slate-400">
                        Admin Panel
                    </p>
                </div>

                {showCloseButton ? (
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 cursor-pointer hover:bg-slate-800 hover:text-white"
                    >
                        <X size={18} />
                    </button>
                ) : null}
            </div>

            <nav className="flex-1 space-y-1 px-3 py-4">
                {NAV_ITEMS.map(item => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={onClose}
                            className={({ isActive }) =>
                                [
                                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-base font-semibold transition-colors',
                                    isActive
                                        ? 'bg-slate-800 text-white'
                                        : 'text-slate-400 hover:bg-slate-800 hover:text-white',
                                ].join(' ')
                            }
                        >
                            <Icon
                                size={20}
                                strokeWidth={2.4}
                            />
                            {item.label}
                        </NavLink>
                    );
                })}
            </nav>

            <div className="border-t border-slate-800 p-3">
                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-400 cursor-pointer transition-colors hover:bg-red-700 hover:text-white"
                >
                    <LogOut
                        size={18}
                        strokeWidth={2.4}
                    />

                    Logout
                </button>
            </div>
        </div>
    );
}
