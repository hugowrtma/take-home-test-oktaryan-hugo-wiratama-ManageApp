import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';
import TextInput from '@/Components/TextInput';
import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';

export default function DeleteUserForm({ className = '' }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const [hoverButton, setHoverButton] = useState(null);
    const passwordInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: '',
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser = (e) => {
        e.preventDefault();

        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);
        clearErrors();
        reset();
    };

    return (
        <section className={`space-y-6 ${className}`}>
            {/* Warning Section */}
            <div className="p-4 border border-red-200 rounded-lg bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                <div className="flex items-start">
                    <div className="p-1 bg-red-100 rounded-full dark:bg-red-900/30 mr-3 mt-0.5">
                        <svg className="w-4 h-4 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="mb-2 text-sm font-medium text-red-800 dark:text-red-200">
                            This action cannot be undone
                        </h4>
                        <div className="space-y-1 text-xs text-red-700 dark:text-red-300">
                            <p>Once your account is deleted, all of its resources and data will be permanently removed, including:</p>
                            <ul className="mt-2 space-y-1 list-disc list-inside">
                                <li>Your profile information and settings</li>
                                <li>All products you've created</li>
                                <li>Your account history and activity</li>
                                <li>Any associated files or data</li>
                            </ul>
                            <p className="mt-2 font-medium">
                                Please download any data or information you wish to retain before proceeding.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <button
                onClick={confirmUserDeletion}
                className={`inline-flex items-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-all duration-200 ${
                    hoverButton === "delete" ? "transform scale-105" : ""
                }`}
                onMouseEnter={() => setHoverButton("delete")}
                onMouseLeave={() => setHoverButton(null)}
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span>Delete Account</span>
            </button>

            <Modal show={confirmingUserDeletion} onClose={closeModal}>
                <form onSubmit={deleteUser} className="p-6">
                    {/* Modal Header */}
                    <div className="flex items-center mb-4 space-x-3">
                        <div className="p-2 bg-red-100 rounded-full dark:bg-red-900/30">
                            <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                        </div>
                        <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                            Delete Account Confirmation
                        </h2>
                    </div>

                    {/* Warning Message */}
                    <div className="p-4 mb-6 border border-red-200 rounded-lg bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                        <p className="text-sm text-red-800 dark:text-red-200">
                            <span className="font-semibold">Are you absolutely sure?</span> This action cannot be undone.
                            This will permanently delete your account and remove all of your data from our servers.
                        </p>
                    </div>

                    <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">
                        Please enter your password to confirm you would like to permanently delete your account.
                    </p>

                    {/* Password Input */}
                    <div className="mb-6">
                        <InputLabel
                            htmlFor="password"
                            value="Password"
                            className="sr-only"
                        />

                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) =>
                                setData('password', e.target.value)
                            }
                            className="block w-full transition-colors duration-200 border-gray-300 rounded-lg shadow-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-red-500 focus:ring-red-500"
                            isFocused
                            placeholder="Enter your password to confirm"
                        />

                        <InputError
                            message={errors.password}
                            className="mt-2"
                        />
                    </div>

                    {/* Modal Actions */}
                    <div className="flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={closeModal}
                            className="px-4 py-2 font-medium text-white transition-colors duration-200 bg-gray-600 rounded-lg hover:bg-gray-700"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className={`px-6 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-medium rounded-lg transition-all duration-200 ${
                                processing ? "cursor-not-allowed" : ""
                            }`}
                        >
                            {processing ? (
                                <div className="flex items-center space-x-2">
                                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>Deleting...</span>
                                </div>
                            ) : (
                                "Delete Account"
                            )}
                        </button>
                    </div>
                </form>
            </Modal>
        </section>
    );
}
