import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { authApi } from '@/api/authApi';

import { showSuccess, showError } from '@/lib/toast';

export const useRegister = () => {
    const navigate = useNavigate();

    const [step, setStep] = useState(1);

    const [email, setEmail] = useState('');

    const [profileImage, setProfileImage] = useState<File | null>(null);
    const [profileImagePreview, setProfileImagePreview] = useState('');

    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState('');

    useEffect(() => {
        return () => {
            if (profileImagePreview) {
                URL.revokeObjectURL(profileImagePreview);
            }
        };
    }, [profileImagePreview]);

    const verifyEmail = async () => {
        try {
            setLoading(true);
            setError('');

            const res = await authApi.checkInvitation(email);

            console.log(res.result.exists);

            if (!res.result.exists) {
                showError('This email has not been invited by the super admin');

                return;
            }

            if (res.result.registered) {
                showError('An account already exists for this email');

                return;
            }

            showSuccess('Email verified successfully');
            setStep(2);
        }
        catch (error: any) {
            setError(error?.response?.data?.message ?? 'Verification failed');
        }
        finally {
            setLoading(false);
        }
    };

    const register = async () => {
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (password.length < 8) {
            setError('Password must be at least 8 characters');
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();

            formData.append('name', name);
            formData.append('email', email);
            formData.append('password', password);

            if (profileImage) {
                formData.append('profileImage', profileImage);
            }

            await authApi.register(formData);

            showSuccess('Registration successful');
            setTimeout(() => {
                navigate('/login');
            }, 1500);
        }
        catch (error: any) {
            setError(error?.response?.data?.message ?? 'Registration failed');
        }
        finally {
            setLoading(false);
        }
    };

    const canVerifyEmail = email.trim().length > 0;

    const canRegister =
        name.trim().length > 0 &&
        password.length >= 8 &&
        confirmPassword.length >= 8 &&
        password === confirmPassword;

    const handleImageChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setError('');

        const file = event.target.files?.[0];

        if (!file)   return;

        if (!file.type.startsWith('image/')) {
            setError('Please select a valid image');

            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError('Profile image must be less than 5MB');

            return;
        }

        setProfileImage(file);
        setProfileImagePreview(URL.createObjectURL(file));
    };

    return {
        step,
        setStep,
        loading,

        email,
        setEmail,

        profileImagePreview,
        handleImageChange,

        name,
        setName,

        password,
        setPassword,

        confirmPassword,
        setConfirmPassword,

        error,

        canVerifyEmail,
        canRegister,

        verifyEmail,
        register,
    };
};
