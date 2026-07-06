import { ArrowRight } from "lucide-react"

type NavigateButtonProps = {
    navigateTo: () => void;
    text: string;
}

export const NavigateButton = ({
    navigateTo,
    text,
}: NavigateButtonProps
) => {
    return (
        <button
            onClick={navigateTo}
            className="inline-flex items-center gap-1 text-white px-3 py-2 bg-blue-600 group-hover:bg-blue-700 
                cursor-pointer rounded-lg transition-colors"
        >
            <span className="text-sm font-semibold">
                {text}
            </span>
            <ArrowRight size={16} strokeWidth={2.5} className="group-hover:translate-x-1 duration-300" />
        </button>
    )
}
