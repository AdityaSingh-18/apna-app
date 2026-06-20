import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminLogin } from './pages/AdminLogin';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Dashboard } from '@/pages/Dashboard';
import { WarRoom } from './pages/WarRoom';
import { Voters } from './pages/Voters';
import { Booths } from './pages/Booths';
import { Sentiments } from './pages/Sentiments';
import { Settings } from './pages/Settings';
import { AdminRegister } from './pages/AdminRegister';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path={"/login"} element={<AdminLogin />} />
                <Route path="/register" element={<AdminRegister />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
                <Route element={<AdminLayout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/war-room" element={<WarRoom />} />
                    <Route path="/voters" element={<Voters />} />
                    <Route path="/booths" element={<Booths />} />
                    <Route path="/sentiments" element={<Sentiments />} />
                    <Route path="/settings" element={<Settings />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
