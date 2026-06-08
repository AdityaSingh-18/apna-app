import {
    Bell,
    Menu,
    Search,
} from 'lucide-react';

type TopbarProps = {
    onMenuPress: () => void;
};

export function Topbar({
    onMenuPress,
}: TopbarProps) {
    return (
        <header className="h-16 flex items-center border-b border-slate-200 bg-white px-4 sm:px-6">
            <button
                type="button"
                onClick={onMenuPress}
                className="mr-3 rounded-lg p-2 text-slate-700 hover:bg-slate-100 transition-colors lg:hidden"
            >
                <Menu
                    size={22}
                    strokeWidth={2.4}
                />
            </button>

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
                    className="relative rounded-lg p-2 text-slate-700 hover:bg-slate-100 transition-colors"
                >
                    <Bell
                        size={20}
                        strokeWidth={2.4}
                    />

                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
                </button>

                <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-1.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white">
                        A
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-sm font-semibold leading-4 text-slate-900">
                            Admin
                        </p>

                        <p className="text-xs text-slate-500">
                            Control Access
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}
