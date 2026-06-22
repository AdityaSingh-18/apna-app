import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './pages/auth/ProtectedRoute';
import { PublicRoute } from './pages/auth/PublicRoute';
import { AdminLogin } from './pages/auth/AdminLogin';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Dashboard } from '@/pages/Dashboard';
import { WarRoom } from './pages/WarRoom';
import { Voters } from './pages/Voters';
import { Booths } from './pages/Booths';
import { Sentiments } from './pages/Sentiments';
import { Settings } from './pages/Settings';
import { AdminRegister } from './pages/auth/AdminRegister';
import { Admins } from './pages/Admins';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { SuperAdminRoute } from './pages/auth/SuperAdminRoute';

export default function App() {
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                closeOnClick
                pauseOnHover
                theme="light"
                toastStyle={{
                    width: '280px',
                }}
            />
             
            <BrowserRouter>
                <Routes>
                    <Route element={<PublicRoute />}>
                        <Route path={"/login"} element={<AdminLogin />} />
                        <Route path="/register" element={<AdminRegister />} />
                    </Route>
                    <Route element={<ProtectedRoute />}>
                        <Route element={<AdminLayout />}>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/war-room" element={<WarRoom />} />
                            <Route path="/voters" element={<Voters />} />
                            <Route path="/booths" element={<Booths />} />
                            <Route path="/sentiments" element={<Sentiments />} />
                            
                            <Route element={<SuperAdminRoute />}>
                                <Route path="/admins" element={<Admins />} />
                            </Route>

                            <Route path="/settings" element={<Settings />} />
                        </Route>
                    </Route>
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </>
    );
}
