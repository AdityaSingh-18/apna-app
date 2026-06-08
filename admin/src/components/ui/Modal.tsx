import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

type ModalProps = {
    open: boolean;
    title: string;
    children: ReactNode;
    onClose: () => void;
};

export function Modal({
    open,
    title,
    children,
    onClose,
}: ModalProps) {
    return (
        <AnimatePresence>
            {open ? (
                <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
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
                        className="relative z-50 flex max-h-[90vh] w-full flex-col bg-white shadow-2xl rounded-t-2xl sm:mt-0 sm:max-w-lg sm:rounded-2xl"
                    >
                        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                            <h2 className="text-lg font-bold tracking-tight text-slate-900">
                                {title}
                            </h2>

                            <button
                                type="button"
                                onClick={onClose}
                                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="overflow-y-auto p-5">
                            {children}
                        </div>
                    </motion.div>
                </div>
            ) : null}
        </AnimatePresence>
    );
}
