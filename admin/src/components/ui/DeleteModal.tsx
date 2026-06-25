import { Modal } from './Modal';
import type { DeleteModalState } from '@/types/index';

type DeleteItemType = 'Voter' | 'Booth' | 'Topic' | 'Item' | 'Admin' | 'Pending Admin';

type DeleteModalProps = {
    modal: DeleteModalState;
    itemType: DeleteItemType;
    onClose: () => void;
    onDelete: () => void;
};

export const DeleteModal = ({
    modal,
    itemType,
    onClose,
    onDelete,
}: DeleteModalProps) => {
    if (!modal) {
        return null;
    }

    const itemTypeLabel = itemType.toLowerCase();

    return (
        <Modal
            open
            title={`Delete ${itemType}`}
            onClose={onClose}
            variant="center"
        >
            <p className="leading-4 text-slate-600">
                Are you sure you want to delete {itemTypeLabel}{' '}
                <span className="font-semibold text-slate-900">
                    {modal.title}
                </span>
                ?
            </p>

            <div className="mt-8 flex justify-end gap-2">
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
};
