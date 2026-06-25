import React, {
    useEffect,
    useState,
} from 'react';

import { FileSpreadsheet } from 'lucide-react';

import { Modal } from '@/components/ui/Modal';

import type {
    VoterUploadPreview,
} from '@/types/voters';

type VoterUploadModalProps = {
    open: boolean;
    onClose: () => void;
    preview: VoterUploadPreview | null;
    onPreview: (file: File) => Promise<VoterUploadPreview>
    uploadProgress: number;
    onUpload: () => Promise<void>;
};

export const VoterUploadModal = ({
    open,
    onClose,
    preview,
    onPreview,
    uploadProgress,
    onUpload,
}: VoterUploadModalProps) => {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        if (!open) {
            setFile(null);
        }
    }, [open]);

    if (!open)      return null;

    const handleFileChange = async (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const selected = event.target.files?.[0];

        if (!selected)      return;

        setFile(selected);
        setLoading(true);

        try {
            await onPreview(selected);
        }
        catch (error) {
            console.error(error);
        }
        finally {
            setLoading(false);
        }
    };

    const handleUpload = async () => {
        if (!preview?.uploadable?.length) return;

        try {
            setUploading(true);

            await onUpload();

            onClose();
        } 
        finally {
            setUploading(false);
        }
    };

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
                        onChange={handleFileChange}
                        className="mt-4 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
                    />

                    {loading && (
                        <p className="mt-3 text-sm text-blue-600">
                            Validating file...
                        </p>
                    )}

                    {uploadProgress > 0 && (
                        <div className="mt-4">
                            <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                                <div
                                    className="h-full bg-blue-600 transition-all"
                                    style={{
                                        width: `${uploadProgress}%`,
                                    }}
                                />
                            </div>

                            <p className="mt-1 text-xs text-slate-500">
                                {uploadProgress}% uploaded
                            </p>
                        </div>
                    )}
                </div>

                <div className="rounded-lg bg-slate-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-tight text-slate-600">
                        Required Columns
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        Name, Age, Gender, Contact, Address, Category
                    </p>
                </div>

                {preview && (
                    <div className="space-y-3 rounded-lg border border-slate-200 p-4">
                        <p className="font-semibold">
                            Upload Summary
                        </p>

                        <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                                Total: {preview.total}
                            </div>

                            <div>
                                Valid: {preview.validCount}
                            </div>

                            <div>
                                Invalid: {preview.invalidCount}
                            </div>

                            <div>
                                Duplicates: {preview.duplicateCount}
                            </div>
                        </div>
                    </div>
                )}

                {Array.isArray(preview?.invalid) &&
                    preview.invalid.length > 0 && (
                    <div className="max-h-60 overflow-auto rounded-lg border border-red-200">
                        <table className="w-full text-sm">
                            <thead>
                                <tr>
                                    <th className="p-2 text-left">
                                        Row
                                    </th>

                                    <th className="p-2 text-left">
                                        Errors
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {preview.invalid.map(item => (
                                    <tr
                                        key={item.row}
                                        className="border-t"
                                    >
                                        <td className="p-2">
                                            {item.row}
                                        </td>

                                        <td className="p-2 text-red-600">
                                            {item.errors.join(', ')}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer rounded-lg px-4 py-2 font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={handleUpload}
                        disabled={
                            uploading ||
                            loading ||
                            !file ||
                            !preview ||
                            preview.validCount === 0
                        }
                        className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {uploading
                            ? 'Uploading...'
                            : 'Upload'}
                    </button>
                </div>
            </div>
        </Modal>
    );
};
