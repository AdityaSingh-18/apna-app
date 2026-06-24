import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { authApi } from '@/api/authApi';

import { showSuccess, showError } from '@/lib/toast';

export const useLogin = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const login = async () => {
        try {
            setLoading(true);
            setError('');

            const data = await authApi.login(email, password);

            localStorage.setItem('admin_token', JSON.stringify(data.result.token));
            localStorage.setItem('admin', JSON.stringify(data.result.admin));
            
            showSuccess('Logged in successfully');
            setEmail('');
            navigate('/dashboard');
        }
        catch (err: any) {
             showError(
                err?.response?.data?.message ??
                'Login failed'
            );
        }
        finally {
            setLoading(false);
        }
    };

    return {
        email,
        setEmail,

        password,
        setPassword,

        showPassword,
        setShowPassword,

        loading,
        error,

        login,
    };
};