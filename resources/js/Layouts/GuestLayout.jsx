import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex flex-col items-center min-h-screen pt-6 bg-gray-50 dark:bg-gray-900 sm:justify-center sm:pt-0">
            <div>
                <Link href="/" className="flex flex-col items-center">
                    <ApplicationLogo className="w-5 h-5 mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">ManageApp</h2>
                </Link>
            </div>

            <div className="w-full px-6 py-8 mt-6 overflow-hidden bg-white border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700 sm:max-w-md sm:rounded-lg">
                {children}
            </div>
        </div>
    );
}
