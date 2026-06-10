import { Modal } from '@/components/ui/Modal';
import type { BoothDeleteModalState } from '@/types/booths';

type BoothDeleteModalProps = {
    modal: BoothDeleteModalState;
    onClose: () => void;
    onDelete: () => void;
};

export function BoothDeleteModal({
    modal,
    onClose,
    onDelete,
}: BoothDeleteModalProps) {
    if (!modal) {
        return null;
    }

    return (
        <Modal
            open
            title="Delete Booth"
            onClose={onClose}
        >
            <p className="leading-6 text-slate-600">
                Are you sure you want to delete booth{' '}
                <span className="font-semibold text-slate-900">
                    #{modal.boothNumber}
                </span>
                ?
            </p>

            <div className="my-4 flex justify-end gap-2">
                <button
                    type="button"
                    onClick={onClose}
                    className="text-slate-600 px-4 py-2 hover:bg-slate-200 cursor-pointer rounded-lg transition-colors"
                >
                    <span className="font-semibold">Cancel</span>
                </button>

                <button
                    type="button"
                    onClick={onDelete}
                    className="text-white px-4 py-2 bg-red-600 hover:bg-red-700 cursor-pointer rounded-lg transition-colors"
                >
                    <span className="font-semibold">Delete</span>
                </button>
            </div>
        </Modal>
    );
}
