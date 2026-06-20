import { useNavigate } from 'react-router-dom';
import { motion } from "framer-motion";
import {
    ShieldCheck,
    Mail,
    Lock,
    AlertCircle,
    Eye,
    EyeOff,
    LogIn,
    Loader2,
} from 'lucide-react';

import { useLogin } from '@/hooks/useLogin'

export const AdminLogin = () => {
    const navigate = useNavigate();

    const {
        email,
        setEmail,

        password,
        setPassword,

        showPassword,
        setShowPassword,

        loading,
        error,

        login,
    } = useLogin();

    const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleDisabled = () => {
        if(loading || !emailRegex.test(email.trim()) || !(password.trim().length >= 8)) {
            return  true;
        }
        else     return false;
    }

    const handleSubmit = async (event: React.SyntheticEvent) => {
        event.preventDefault();

        if (!email || !password) {
            return;
        }

        await login();
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-200 p-4 font-sans relative overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="w-full max-w-md z-10"
            >
                <div className="bg-white/90 backdrop-blur-xl px-8 py-6 border border-slate-200/60 rounded-2xl shadow-lg overflow-hidden shadow-slate-200">
                    <div className="text-center mb-6">
                        <div className="mx-auto w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4 border border-blue-100">
                            <ShieldCheck size={40} className="text-blue-600" />
                        </div>
                        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight mb-2">
                            Admin Login
                        </h1>
                        <p className="text-slate-500 text-sm">
                            Login securely to manage your dashboard
                        </p>
                    </div>

                    <div>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="bg-red-50 border border-red-200 rounded-xl px-3 py-2 flex items-center gap-3"
                                >
                                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                                    <p className="text-sm text-red-600 leading-tight">
                                        {error}
                                    </p>
                                </motion.div>
                            )}

                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <label
                                        htmlFor="email"
                                        className="text-xs font-medium text-slate-600 ml-1"
                                    >
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                            <Mail className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <input
                                            id="email"
                                            type="email"
                                            autoComplete="email"
                                            required
                                            value={email}
                                            onChange={e => setEmail(e.target.value)}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 outline-slate-300 py-3 pr-4 pl-11"
                                            placeholder="admin@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <div className="flex items-center justify-between ml-1">
                                        <label
                                            htmlFor="password"
                                            className="text-xs font-medium text-slate-600"
                                        >
                                            Password
                                        </label>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                                            <Lock className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            autoComplete="current-password"
                                            required
                                            value={password}
                                            onChange={e => setPassword(e.target.value)}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 px-10 outline-slate-300"
                                            placeholder="Enter password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-4 text-slate-400"
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-5 w-5" />
                                            ) : (
                                                <Eye className="h-5 w-5" />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={handleDisabled()}
                                className="w-full relative flex items-center justify-center gap-1 bg-blue-600 
                                    text-white hover:bg-blue-700 font-medium py-3 px-4 rounded-xl transition-all 
                                    duration-300 disabled:opacity-80 disabled:hover:bg-blue-600 
                                    mt-2 overflow-hidden cursor-pointer group shadow-sm"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={18} className="animate-spin" />
                                        Signing In...
                                    </>
                                ) : (
                                    <>
                                        <span>Login</span>
                                        <LogIn size={16} strokeWidth={2.5} />
                                    </>
                                )}
                            </button>

                             <div className="text-sm text-center">
                                Not registered yet?{" "}
                                <span onClick={() => navigate("/register")}
                                    className="cursor-pointer text-blue-600 hover:underline"
                                >
                                    Register Here
                                </span>
                            </div>
                        </form>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
