import { FileSpreadsheet } from 'lucide-react';

import { Modal } from '@/components/ui/Modal';

type VoterUploadModalProps = {
    open: boolean;
    onClose: () => void;
};

export const VoterUploadModal = ({
    open,
    onClose,
}: VoterUploadModalProps) => {
    if (!open)    return null;

    return (
        <Modal
            open
            title="Upload Voters XLS"
            onClose={onClose}
        >
            <div className="space-y-5">
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600">
                        <FileSpreadsheet
                            size={24}
                            strokeWidth={2.5}
                        />
                    </div>

                    <p className="mt-4 text-sm font-semibold text-slate-900">
                        Select an Excel file
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                        Supported formats: .xls and .xlsx
                    </p>

                    <input
                        type="file"
                        accept=".xls,.xlsx"
                        className="mt-4 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
                    />
                </div>

                <div className="rounded-lg bg-slate-50 p-4">
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-tight">
                        Required Columns
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        Name, Age, Gender, Contact, Address, Category
                    </p>
                </div>

                <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-700 rounded-lg font-semibold hover:bg-slate-100 transition-colors 
                        cursor-pointer px-4 py-2"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        className="bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 shadow-sm 
                        cursor-pointer transition-colors px-4 py-2"
                    >
                        Upload
                    </button>
                </div>
            </div>
        </Modal>
    );
}
