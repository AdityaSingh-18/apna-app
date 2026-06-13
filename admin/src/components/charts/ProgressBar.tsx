import { motion } from 'framer-motion';

type ProgressBarProps = {
    value: number;
    bgColor: string;
}

export const ProgressBar = ({
    value,
    bgColor,
}: ProgressBarProps) => {
    return (
        <div className="h-2 rounded-full bg-slate-100">
            <motion.div
                initial={{
                    width: 0,
                }}
                animate={{
                    width: `${value}%`,
                }}
                transition={{
                    duration: 1,
                    ease: 'easeOut',
                }}
                className={`h-2 rounded-full ${bgColor}`}
            />
        </div>
    )
};