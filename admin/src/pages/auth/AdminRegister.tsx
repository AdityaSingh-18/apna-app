import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { motion } from "framer-motion";

import { useRegister } from "@/hooks/useRegister";

import {
    AlertCircle,
    ArrowLeft,
    Eye,
    EyeOff,
    Loader2,
    Lock,
    Mail,
    Pencil,
    Phone,
    ShieldCheck,
    User,
} from "lucide-react";

export const AdminRegister = () => {
    const navigate = useNavigate();

    const {
        step,
        setStep,
        
        loading,
        error,

        form,
        updateField,

        profileImagePreview,
        handleImageChange,

        verifyEmail,
        register,
    } = useRegister();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleEmailDisabled = () => {
        if (loading || !emailRegex.test(form.email.trim())) {
            return true;
        } else     return false;
    };
        
    const handleProfileDisabled = () => {
        if (
            loading ||
            !form.name.trim() ||
            (form.contact.trim().length !== 10) ||
            !(form.password.trim().length >= 8) ||
            !(form.confirmPassword.trim().length >= 8) || 
            (form.password.trim() !== form.confirmPassword.trim())
        ) {
            return true;
        } 
        else {
            return false;
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-200 p-4 font-sans relative overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="w-full max-w-md z-10"
            >
                {step === 2 && (
                    <button
                        onClick={() => setStep(1)}
                        className="absolute top-4 flex gap-1 items-center left-5 text-slate-600 shadow-sm shadow-slate-300
                            hover:shadow-lg cursor-pointer bg-white p-2 rounded-lg"
                    >
                        <ArrowLeft size={16} />
                        <span className="text-sm font-semibold">Back</span>
                    </button>
                )}
                <div className="bg-white/90 backdrop-blur-xl px-8 py-6 border border-slate-200/60 rounded-2xl shadow-lg overflow-hidden shadow-slate-200">
                    <div className="text-center mb-4">
                        {step === 1 ? (
                            <div className="mx-auto w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-4 border border-slate-100 shadow shadow-slate-300">
                                <ShieldCheck
                                    size={40}
                                    className="text-blue-600"
                                />
                            </div>
                        ) : null}
                        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight mb-2">
                            {step === 1 ? "Verify Email" : "Create Account"}
                        </h1>

                        <p className="text-sm text-slate-500">
                            {step === 1
                                ? "Enter your authorized email address to continue."
                                : "Complete your profile and create a password."}
                        </p>
                    </div>

                    {error && (
                        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl mb-6 border border-red-200 flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                            <p>{error}</p>
                        </div>
                    )}

                    {step === 1 ? (
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                verifyEmail();
                            }}
                        >
                            <div className="mb-4">
                                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                                    Email
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={18}
                                        className="absolute left-3 top-3 text-slate-400"
                                    />

                                    <input
                                        type="email"
                                        required
                                        value={form.email}
                                        onChange={(e) => updateField('email', e.target.value)}
                                        placeholder="Enter your email"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 
                                            py-2.5 pr-4 pl-10 outline-slate-300"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={handleEmailDisabled()}
                                className="flex w-full items-center justify-center rounded-xl bg-slate-900 
                                    py-2.5 disabled:opacity-80 disabled:hover:bg-slate-900
                                    font-medium text-white cursor-pointer transition hover:bg-slate-800"
                            >
                                {loading ? (
                                    <>
                                        <Loader2
                                            size={18}
                                            className="animate-spin"
                                        />
                                        Signing In...
                                    </>
                                ) : (
                                    "Verify Email"
                                )}
                            </button>
                        </form>
                    ) : (
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                register();
                            }}
                            className="space-y-4"
                        >
                            <div className="flex justify-center">
                                <div className="relative group">
                                    {profileImagePreview ? (
                                        <img
                                            src={profileImagePreview}
                                            alt="Profile"
                                            className="h-20 w-20 rounded-full object-cover border-4 border-white shadow-lg"
                                        />
                                    ) : (
                                        <div className="h-20 w-20 rounded-full border-4 border-white bg-slate-100 shadow-lg flex items-center justify-center">
                                            <User className="h-12 w-12 text-slate-400" />
                                        </div>
                                    )}

                                    <label
                                        htmlFor="profile-image"
                                        className="absolute inset-0 flex items-center justify-center rounded-full
                                            bg-black/30 opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity"
                                    >
                                        <Pencil className="h-5 w-5 text-white" />
                                    </label>

                                    <input
                                        id="profile-image"
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImageChange}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                                    Full Name
                                </label>

                                <div className="relative">
                                    <User
                                        size={22}
                                        className="absolute left-3 top-3 text-slate-400"
                                    />

                                    <input
                                        type="text"
                                        required
                                        value={form.name}
                                        onChange={(e) => updateField('name', e.target.value)}
                                        placeholder="Enter your name"
                                        className="w-full rounded-xl border border-slate-300/80 bg-slate-50 
                                            placeholder-slate-400 py-2.5 pr-4 pl-10 focus:outline-slate-300"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                                    Contact
                                </label>

                                <div className="relative">
                                    <Phone
                                        size={20}
                                        className="absolute left-3 top-3 text-slate-400"
                                    />

                                    <input
                                        type="text"
                                        required
                                        value={form.contact}
                                        onChange={(e) => updateField('contact', e.target.value)}
                                        placeholder="Enter your phone number"
                                        className="w-full rounded-xl border border-slate-300/80 bg-slate-50 
                                            placeholder-slate-400 py-2.5 pr-4 pl-10 focus:outline-slate-300"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-xs font-semibold tracking-wide text-slate-600">
                                    PASSWORD (Minimum 8 characters)
                                </label>

                                <div className="relative">
                                    <Lock
                                        size={18}
                                        className="absolute left-3 top-3.5 text-slate-400"
                                    />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        value={form.password}
                                        onChange={(e) => updateField('password', e.target.value)}
                                        placeholder="Enter you password"
                                        className="w-full rounded-xl border border-slate-300/80 bg-slate-50 
                                            placeholder-slate-400 py-2.5 pr-10 pl-10 focus:outline-slate-300"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute top-3.5 right-3 text-slate-400 cursor-pointer"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                                    Confirm Password
                                </label>

                                <div className="relative">
                                    <Lock
                                        size={18}
                                        className="absolute left-3 top-3.5 text-slate-400"
                                    />

                                    <input
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        required
                                        value={form.confirmPassword}
                                        onChange={(e) => updateField('confirmPassword', e.target.value)}
                                        placeholder="Confirm password"
                                        className="w-full rounded-xl border border-slate-300/80 bg-slate-50 
                                            placeholder-slate-400 py-2.5 px-10 focus:outline-slate-300"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword,)}
                                        className="absolute top-3.5 right-3 text-slate-400 cursor-pointer"
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={handleProfileDisabled()}
                                className="w-full py-2.5 cursor-pointer bg-indigo-600 text-white rounded-xl 
                                    hover:bg-indigo-700 transition-colors flex justify-center items-center font-medium 
                                    disabled:opacity-80 disabled:hover:bg-indigo-600 mt-2"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Registering...
                                    </>
                                ) : (
                                    "Register"
                                )}
                            </button>
                        </form>
                    )}

                    <div className="mt-3 cursor-pointer text-center">
                        <span
                            onClick={() => navigate("/login")}
                            className="text-sm text-slate-500 hover:text-slate-900"
                        >
                            Return to Login
                        </span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
