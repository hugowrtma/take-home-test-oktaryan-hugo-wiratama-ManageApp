import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, usePage } from "@inertiajs/react";

export default function Dashboard({ totalProducts, yourProducts, totalUsers }) {
    // Get auth from global shared props
    const { auth } = usePage().props;

    if (!auth) {
        console.error("Auth is not defined");
        return <div>Error: Auth is not defined</div>;
    }

    const isAdmin = auth.user.role === "admin";

    return (
        <AuthenticatedLayout
        >
            <Head title="Dashboard - ManageApp" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">

                    {/* Welcome Section */}
                    <div className="mb-8 overflow-hidden bg-white shadow-sm dark:bg-gray-800 sm:rounded-lg">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h1 className="mb-2 text-2xl font-bold">
                                        Welcome back, {auth?.user?.name}!
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Here's what's happening with your {isAdmin ? 'system' : 'account'} today.
                                    </p>
                                </div>
                                <div className="hidden sm:block">
                                    <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        <span className="capitalize">{auth.user.role}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-3">

                        {/* Your Products */}
                        <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                            <div className="p-6">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="p-3 bg-blue-100 rounded-lg dark:bg-blue-900/30">
                                            <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                            </svg>
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                                            Your Products
                                        </h3>
                                        <div className="flex items-baseline">
                                            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                                                {yourProducts || 0}
                                            </p>
                                            <p className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                                                items
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Total Products */}
                        <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                            <div className="p-6">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="p-3 bg-green-100 rounded-lg dark:bg-green-900/30">
                                            <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                            </svg>
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                                            All Products
                                        </h3>
                                        <div className="flex items-baseline">
                                            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                                                {totalProducts || 0}
                                            </p>
                                            <p className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                                                total
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Total Users - Admin Only */}
                        {isAdmin && (
                            <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                                <div className="p-6">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0">
                                            <div className="p-3 bg-purple-100 rounded-lg dark:bg-purple-900/30">
                                                <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="ml-4">
                                            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                                                Total Users
                                            </h3>
                                            <div className="flex items-baseline">
                                                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                                                    {totalUsers || 0}
                                                </p>
                                                <p className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                                                    users
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>

                    {/* Quick Actions */}
                    <div className="overflow-hidden bg-white shadow-sm dark:bg-gray-800 sm:rounded-lg">
                        <div className="p-6">
                            <h3 className="mb-4 text-lg font-medium text-gray-900 dark:text-white">
                                Quick Actions
                            </h3>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

                                <Link
                                    href={route('products.create')}
                                    className="flex items-center p-4 transition-colors duration-200 border border-blue-200 rounded-lg bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 dark:border-blue-800"
                                >
                                    <svg className="w-6 h-6 mr-3 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                    </svg>
                                    <div>
                                        <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100">Add Product</h4>
                                        <p className="text-xs text-blue-600 dark:text-blue-400">Create new item</p>
                                    </div>
                                </Link>

                                <Link
                                    href={route('products.index')}
                                    className="flex items-center p-4 transition-colors duration-200 border border-green-200 rounded-lg bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30 dark:border-green-800"
                                >
                                    <svg className="w-6 h-6 mr-3 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                    <div>
                                        <h4 className="text-sm font-medium text-green-900 dark:text-green-100">View Products</h4>
                                        <p className="text-xs text-green-600 dark:text-green-400">Manage items</p>
                                    </div>
                                </Link>

                                {isAdmin && (
                                    <>
                                        <Link
                                            href={route('users.index')}
                                            className="flex items-center p-4 transition-colors duration-200 border border-purple-200 rounded-lg bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/30 dark:border-purple-800"
                                        >
                                            <svg className="w-6 h-6 mr-3 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                                            </svg>
                                            <div>
                                                <h4 className="text-sm font-medium text-purple-900 dark:text-purple-100">Manage Users</h4>
                                                <p className="text-xs text-purple-600 dark:text-purple-400">User roles</p>
                                            </div>
                                        </Link>

                                        <Link
                                            href={route('profile.edit')}
                                            className="flex items-center p-4 transition-colors duration-200 border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:border-gray-600"
                                        >
                                            <svg className="w-6 h-6 mr-3 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            <div>
                                                <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">Settings</h4>
                                                <p className="text-xs text-gray-600 dark:text-gray-400">Profile setup</p>
                                            </div>
                                        </Link>
                                    </>
                                )}

                                {!isAdmin && (
                                    <Link
                                        href={route('profile.edit')}
                                        className="flex items-center p-4 transition-colors duration-200 border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:border-gray-600"
                                    >
                                        <svg className="w-6 h-6 mr-3 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        <div>
                                            <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">Profile</h4>
                                            <p className="text-xs text-gray-600 dark:text-gray-400">Edit account</p>
                                        </div>
                                    </Link>
                                )}

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
