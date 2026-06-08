import { Modal } from '@/components/ui/Modal';
import type { SentimentDeleteModalState } from '@/types/sentiment';

type SentimentDeleteModalProps = {
    modal: SentimentDeleteModalState;
    onClose: () => void;
    onDelete: () => void;
};

export function SentimentDeleteModal({
    modal,
    onClose,
    onDelete,
}: SentimentDeleteModalProps) {
    if (!modal) {
        return null;
    }

    return (
        <Modal
            open
            title="Delete Topic"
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
