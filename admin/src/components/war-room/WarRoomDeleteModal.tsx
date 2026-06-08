import { Modal } from '../../components/ui/Modal';
import type { WarRoomDeleteModalState } from '../../types/warRoom';

type WarRoomDeleteModalProps = {
    modal: WarRoomDeleteModalState;
    onClose: () => void;
    onDelete: () => void;
};

export function WarRoomDeleteModal({
    modal,
    onClose,
    onDelete,
}: WarRoomDeleteModalProps) {
    if (!modal) {
        return null;
    }

    return (
        <Modal
            open
            title="Delete Item"
            onClose={onClose}
        >
            <p className="text-sm leading-6 text-slate-500">
                Are you sure you want to delete{' '}
                <span className="font-semibold text-slate-900">
                    {modal.title}
                </span>
                ?
            </p>

            <div className="mt-5 flex justify-end gap-2 border-t border-slate-200 pt-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="text-slate-700 rounded-lg font-semibold hover:bg-slate-100 transition-colors px-4 py-2"
                >
                    Cancel
                </button>

                <button
                    type="button"
                    onClick={onDelete}
                    className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
                >
                    Delete
                </button>
            </div>
        </Modal>
    );
}
