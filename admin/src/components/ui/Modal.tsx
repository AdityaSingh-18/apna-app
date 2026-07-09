import type { ReactNode } from 'react';

import { AnimatePresence, motion } from 'framer-motion';

import { X } from 'lucide-react';

type ModalProps = {
    open: boolean;
    title: string;
    children: ReactNode;
    onClose: () => void;
    variant?: 'default' | 'center';
    size?: string;
};

export const Modal = ({
    open,
    title,
    children,
    onClose,
    variant,
    size,
}: ModalProps) => {
    return (
        <AnimatePresence>
            {open ? (
                <div
                    className={`
                        ${variant === 'center'
                            ? "fixed inset-0 z-50 flex items-center justify-center"
                            : "fixed inset-0 z-50 flex items-end justify-center sm:items-center"}
                        `
                    }
                >
                    <motion.button
                        type="button"
                        aria-label="Close modal"
                        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        exit={{
                            opacity: 0,
                        }}
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 24,
                            scale: 0.98,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                        }}
                        exit={{
                            opacity: 0,
                            y: 16,
                            scale: 0.98,
                        }}
                        transition={{
                            duration: 0.2,
                            ease: 'easeOut',
                        }}
                        className={`relative z-50 flex min-h-[80vh] max-h-[90vh] w-full flex-col bg-white px-6 py-4 space-y-4 
                            shadow-2xl sm:mt-0 ${size ?? "sm:max-w-xl"} sm:rounded-2xl 
                            ${variant === 'center' ? 'rounded-2xl mx-4' : 'rounded-t-2xl'}`}
                    >
                        <div className="flex items-center justify-between pl-2">
                            <h2 className="text-lg font-bold tracking-tight text-slate-900">
                                {title}
                            </h2>

                            <button
                                type="button"
                                onClick={onClose}
                                className="text-slate-500 p-2 cursor-pointer rounded-lg hover:bg-slate-200 
                                    hover:text-slate-900 transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="overflow-y-auto">
                            {children}
                        </div>
                    </motion.div>
                </div>
            ) : null}
        </AnimatePresence>
    );
}
