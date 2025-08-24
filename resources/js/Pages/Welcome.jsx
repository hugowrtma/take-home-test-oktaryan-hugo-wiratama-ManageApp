import { Head, Link } from "@inertiajs/react";
import { useState } from "react";

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    const [hoverButton, setHoverButton] = useState(null);

    const isAuthenticated = auth?.user;

    return (
        <>
            <Head title="ManageApp" />
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                <div className="max-w-6xl p-6 mx-auto lg:p-8">

                    {/* Header with Logo */}
                    <div className="mb-16 text-center">
                        <div className="flex justify-center mb-6">
                            <div className="p-3 bg-blue-500 rounded-lg">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                        </div>
                        <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
                            ManageApp
                        </h1>
                        <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
                            Simple and efficient management system for your products and users.
                            Everything you need in one place.
                        </p>
                    </div>

                    {/* Features Section */}
                    <div className="grid gap-8 mb-16 md:grid-cols-2">
                        <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                            <div className="flex items-center mb-4">
                                <div className="p-2 mr-4 bg-blue-100 rounded-lg dark:bg-blue-900/30">
                                    <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                    Product Management
                                </h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300">
                                Easily add, edit, and organize your products. Track inventory,
                                manage categories, and keep everything organized in one dashboard.
                            </p>
                        </div>

                        <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                            <div className="flex items-center mb-4">
                                <div className="p-2 mr-4 bg-green-100 rounded-lg dark:bg-green-900/30">
                                    <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                    User Role Management
                                </h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300">
                                Control user access with role-based permissions. Admins can manage
                                everything, while users can only access their own data.
                            </p>
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="mb-16 text-center">
                        {isAuthenticated ? (
                            <div>
                                <p className="mb-6 text-lg text-gray-600 dark:text-gray-300">
                                    Welcome back, {auth.user.name}!
                                </p>
                                <Link
                                    href={route("dashboard")}
                                    className={`inline-block px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-all duration-200 ${
                                        hoverButton === "dashboard" ? "transform scale-105" : ""
                                    }`}
                                    onMouseEnter={() => setHoverButton("dashboard")}
                                    onMouseLeave={() => setHoverButton(null)}
                                >
                                    Go to Dashboard
                                </Link>
                            </div>
                        ) : (
                            <div>
                                <p className="mb-6 text-lg text-gray-600 dark:text-gray-300">
                                    Get started with ManageApp!
                                </p>
                                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                                    <Link
                                        href={route("register")}
                                        className={`px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-all duration-200 ${
                                            hoverButton === "register" ? "transform scale-105" : ""
                                        }`}
                                        onMouseEnter={() => setHoverButton("register")}
                                        onMouseLeave={() => setHoverButton(null)}
                                    >
                                        Register
                                    </Link>
                                    <Link
                                        href={route("login")}
                                        className={`px-8 py-3 bg-blue-600 hover:bg-blue-600 text-white font-medium rounded-lg transition-all duration-200 ${
                                            hoverButton === "login" ? "transform scale-105" : ""
                                        }`}
                                        onMouseEnter={() => setHoverButton("login")}
                                        onMouseLeave={() => setHoverButton(null)}
                                    >
                                        Sign In
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Simple Footer */}
                    <footer className="pt-8 text-sm text-center text-gray-500 border-t border-gray-200 dark:text-gray-400 dark:border-gray-700">
                        <p>ManageApp © 2025 • Built with Laravel v{laravelVersion}</p>
                    </footer>

                </div>
            </div>
        </>
    );
}
