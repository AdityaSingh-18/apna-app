type ModalActionsProps = {
    onClose: () => void;
    onSave: () => void;
    disabled: boolean;
}

export const ModalActions = ({
    onClose,
    onSave,
    disabled
}: ModalActionsProps) => {
    return (
        <div className="flex justify-end gap-2 border-t border-slate-200 py-4">
            <button
                type="button"
                onClick={onClose}
                className="text-slate-700 px-4 py-1.5 font-semibold hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
            >
                Cancel
            </button>

            <button
                type="button"
                onClick={onSave}
                disabled={disabled}
                className="text-white font-semibold px-4 py-1.5 bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer 
                    shadow-sm transition-colors disabled:opacity-80 disabled:hover:bg-blue-600"
            >
                Save
            </button>
        </div>
    );
}