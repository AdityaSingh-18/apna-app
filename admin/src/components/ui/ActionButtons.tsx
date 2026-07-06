import { Edit, Trash2 } from "lucide-react";

type ActionButtonsProps = {
    onEdit: () => void;
    onDelete: () => void;
}

export const ActionButtons = ({
    onEdit,
    onDelete,
}: ActionButtonsProps
) => {
    return (
        <div className="flex justify-center gap-2">
            <button
                type="button"
                onClick={onEdit}
                className="rounded-lg p-1.5 text-blue-500 hover:text-white hover:bg-blue-600 cursor-pointer transition-colors"
            >
                <Edit size={16} />
            </button>

            <button
                type="button"
                onClick={onDelete}
                className="rounded-lg p-1.5 text-red-500 hover:text-white hover:bg-red-500 cursor-pointer transition-colors"
            >
                <Trash2 size={16} />
            </button>
        </div>
    );
}
