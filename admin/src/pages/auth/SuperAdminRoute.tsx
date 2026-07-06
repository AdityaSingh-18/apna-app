import { Navigate, Outlet } from 'react-router-dom';

export const SuperAdminRoute = () => {
    const admin = JSON.parse(
        localStorage.getItem('admin') ?? '{}'
    );

    if (admin.role !== 'Super Admin') {
        return (
            <Navigate to="/dashboard" replace />
        );
    }

    return <Outlet />;
};
