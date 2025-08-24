import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Edit({ auth, user }) {
    const [hoverButton, setHoverButton] = useState(null);
    const { data, setData, put, processing, errors } = useForm({
        name: user.name || '',
        email: user.email || '',
        role: user.role || 'user',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('users.update', user.id));
    };

    const isEditingSelf = auth.user.id === user.id;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 rounded-lg dark:bg-blue-900/30">
                        <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                        Edit User - {user.name}
                    </h2>
                </div>
            }
        >
            <Head title="Edit User" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white border border-gray-200 shadow-sm dark:bg-gray-800 sm:rounded-lg dark:border-gray-700">
                        <div className="p-6 lg:p-8">
                            <div className="mb-6">
                                <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                                    Update User Information
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Modify the user details below. Leave password fields empty to keep current password.
                                </p>
                            </div>

                            {/* Warning for self-edit */}
                            {isEditingSelf && (
                                <div className="p-4 mb-6 border border-yellow-200 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-800">
                                    <div className="flex items-center">
                                        <div className="p-2 mr-3 bg-yellow-100 rounded-lg dark:bg-yellow-900/30">
                                            <svg className="w-5 h-5 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                                Self-Edit Warning
                                            </h4>
                                            <p className="mt-1 text-sm text-yellow-700 dark:text-yellow-300">
                                                You are editing your own account. Changing your role may affect your access privileges.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    {/* Name */}
                                    <div>
                                        <InputLabel htmlFor="name" value="Full Name" className="font-medium text-gray-700 dark:text-gray-300" />
                                        <TextInput
                                            id="name"
                                            type="text"
                                            name="name"
                                            value={data.name}
                                            className="block w-full mt-2 transition-colors duration-200 border-gray-300 rounded-lg shadow-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                                            onChange={(e) => setData('name', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.name} className="mt-2" />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <InputLabel htmlFor="email" value="Email Address" className="font-medium text-gray-700 dark:text-gray-300" />
                                        <TextInput
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={data.email}
                                            className="block w-full mt-2 transition-colors duration-200 border-gray-300 rounded-lg shadow-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                                            onChange={(e) => setData('email', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.email} className="mt-2" />
                                    </div>
                                </div>

                                {/* Role */}
                                <div>
                                    <InputLabel htmlFor="role" value="User Role" className="font-medium text-gray-700 dark:text-gray-300" />
                                    <select
                                        id="role"
                                        name="role"
                                        value={data.role}
                                        className="block w-full mt-2 transition-colors duration-200 border-gray-300 rounded-lg shadow-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                                        onChange={(e) => setData('role', e.target.value)}
                                    >
                                        <option value="user">User</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                    <InputError message={errors.role} className="mt-2" />
                                </div>

                                {/* Password Section */}
                                <div className="pt-6 space-y-6 border-t border-gray-200 dark:border-gray-600">
                                    <div>
                                        <h4 className="mb-2 font-medium text-gray-900 text-md dark:text-white">
                                            Change Password (Optional)
                                        </h4>
                                        <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                                            Leave these fields empty if you don't want to change the password.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        {/* New Password */}
                                        <div>
                                            <InputLabel htmlFor="password" value="New Password" className="font-medium text-gray-700 dark:text-gray-300" />
                                            <TextInput
                                                id="password"
                                                type="password"
                                                name="password"
                                                value={data.password}
                                                className="block w-full mt-2 transition-colors duration-200 border-gray-300 rounded-lg shadow-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                                                onChange={(e) => setData('password', e.target.value)}
                                                placeholder="Enter new password"
                                            />
                                            <InputError message={errors.password} className="mt-2" />
                                        </div>

                                        {/* Confirm New Password */}
                                        <div>
                                            <InputLabel htmlFor="password_confirmation" value="Confirm New Password" className="font-medium text-gray-700 dark:text-gray-300" />
                                            <TextInput
                                                id="password_confirmation"
                                                type="password"
                                                name="password_confirmation"
                                                value={data.password_confirmation}
                                                className="block w-full mt-2 transition-colors duration-200 border-gray-300 rounded-lg shadow-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                                placeholder="Confirm new password"
                                            />
                                            <InputError message={errors.password_confirmation} className="mt-2" />
                                        </div>
                                    </div>
                                </div>

                                {/* Submit Buttons */}
                                <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-600">
                                    <Link
                                        href={route('users.index')}
                                        className={`px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition-all duration-200 ${
                                            hoverButton === "cancel" ? "transform scale-105" : ""
                                        }`}
                                        onMouseEnter={() => setHoverButton("cancel")}
                                        onMouseLeave={() => setHoverButton(null)}
                                    >
                                        Cancel
                                    </Link>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className={`px-8 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-medium rounded-lg transition-all duration-200 ${
                                            hoverButton === "update" && !processing ? "transform scale-105" : ""
                                        } ${processing ? "cursor-not-allowed" : ""}`}
                                        onMouseEnter={() => !processing && setHoverButton("update")}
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
                                            "Update User"
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
