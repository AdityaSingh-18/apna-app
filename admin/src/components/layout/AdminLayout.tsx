import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export const AdminLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="mx-auto min-h-screen max-w-[1500px] bg-slate-100 text-slate-900">
            <div className="flex min-h-screen">
                <Sidebar
                    isOpen={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                />

                <div className="flex flex-1 flex-col">
                    <Topbar onMenuPress={() => setIsSidebarOpen(true)} />

                    <main className="flex-1 overflow-y-auto p-4 sm:px-6">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    );
};