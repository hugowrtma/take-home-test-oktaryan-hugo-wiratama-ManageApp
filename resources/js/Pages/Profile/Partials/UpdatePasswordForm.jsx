import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';

export default function UpdatePasswordForm({ className = '' }) {
    const [hoverButton, setHoverButton] = useState(null);
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    return (
        <section className={className}>
            <form onSubmit={updatePassword} className="space-y-6">
                {/* Current Password */}
                <div>
                    <InputLabel
                        htmlFor="current_password"
                        value="Current Password"
                        className="font-medium text-gray-700 dark:text-gray-300"
                    />
                    <TextInput
                        id="current_password"
                        ref={currentPasswordInput}
                        value={data.current_password}
                        onChange={(e) =>
                            setData('current_password', e.target.value)
                        }
                        type="password"
                        className="block w-full mt-2 transition-colors duration-200 border-gray-300 rounded-lg shadow-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                        autoComplete="current-password"
                        placeholder="Enter your current password"
                    />
                    <InputError
                        message={errors.current_password}
                        className="mt-2"
                    />
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* New Password */}
                    <div>
                        <InputLabel
                            htmlFor="password"
                            value="New Password"
                            className="font-medium text-gray-700 dark:text-gray-300"
                        />
                        <TextInput
                            id="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            type="password"
                            className="block w-full mt-2 transition-colors duration-200 border-gray-300 rounded-lg shadow-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                            autoComplete="new-password"
                            placeholder="Enter new password"
                        />
                        <InputError message={errors.password} className="mt-2" />
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Use at least 8 characters with a mix of letters, numbers, and symbols
                        </p>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <InputLabel
                            htmlFor="password_confirmation"
                            value="Confirm New Password"
                            className="font-medium text-gray-700 dark:text-gray-300"
                        />
                        <TextInput
                            id="password_confirmation"
                            value={data.password_confirmation}
                            onChange={(e) =>
                                setData('password_confirmation', e.target.value)
                            }
                            type="password"
                            className="block w-full mt-2 transition-colors duration-200 border-gray-300 rounded-lg shadow-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                            autoComplete="new-password"
                            placeholder="Confirm new password"
                        />
                        <InputError
                            message={errors.password_confirmation}
                            className="mt-2"
                        />
                    </div>
                </div>

                {/* Password Security Tips */}
                <div className="p-4 border border-blue-200 rounded-lg bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800">
                    <div className="flex items-start">
                        <div className="p-1 bg-blue-100 rounded-full dark:bg-blue-900/30 mr-3 mt-0.5">
                            <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="mb-2 text-sm font-medium text-blue-800 dark:text-blue-200">
                                Password Security Tips
                            </h4>
                            <ul className="space-y-1 text-xs text-blue-700 dark:text-blue-300">
                                <li>• Use a unique password that you don't use elsewhere</li>
                                <li>• Include uppercase and lowercase letters, numbers, and symbols</li>
                                <li>• Avoid using personal information like your name or birthday</li>
                                <li>• Consider using a password manager to generate and store secure passwords</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Submit Button and Success Message */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-600">
                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out duration-300"
                        enterFrom="opacity-0 transform scale-95"
                        enterTo="opacity-100 transform scale-100"
                        leave="transition ease-in-out duration-300"
                        leaveTo="opacity-0 transform scale-95"
                    >
                        <div className="flex items-center text-sm">
                            <svg className="w-4 h-4 mr-2 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="font-medium text-green-600 dark:text-green-400">
                                Password updated successfully!
                            </span>
                        </div>
                    </Transition>

                    <button
                        type="submit"
                        disabled={processing}
                        className={`px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-medium rounded-lg transition-all duration-200 ${
                            hoverButton === "save" && !processing ? "transform scale-105" : ""
                        } ${processing ? "cursor-not-allowed" : ""}`}
                        onMouseEnter={() => !processing && setHoverButton("save")}
                        onMouseLeave={() => setHoverButton(null)}
                    >
                        {processing ? (
                            <div className="flex items-center space-x-2">
                                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <span>Updating...</span>
                            </div>
                        ) : (
                            "Update Password"
                        )}
                    </button>
                </div>
            </form>
        </section>
    );
}
