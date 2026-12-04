import React from 'react'

interface ConfirmProps {
    confirmText: string;
    onConfirm: () => void;
    onCancel: () => void;
    isLoading: boolean;
}

const ConfirmDialogBox = ({
    confirmText,
    onConfirm,
    onCancel,
    isLoading
}: ConfirmProps) => {
    return (
        <div className="absolute rounded-xl inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-sm rounded-xl border border-blue-200 bg-white p-4 text-center">
                <h2 className="text-lg font-semibold text-gray-900">Confirm</h2>
                <p className="mt-2 text-sm text-gray-600">
                    {confirmText}
                </p>

                <div className="mt-6 flex items-center justify-center gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        disabled={isLoading}
                        onClick={onConfirm}
                        className="flex-1 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmDialogBox