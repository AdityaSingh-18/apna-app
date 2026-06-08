import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export function AdminLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <div className="lg:pl-64">
                <div className="flex h-screen flex-col">
                    <Topbar onMenuPress={() => setIsSidebarOpen(true)} />

                    <main className="flex-1 overflow-y-auto p-4 sm:px-6 sm:py-4">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    );
}
