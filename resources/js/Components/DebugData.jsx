import { usePage } from '@inertiajs/react';

export default function DebugData() {
    const { auth, ...props } = usePage().props;

    if (process.env.NODE_ENV !== 'production') {
        return (
            <div className="p-4 mt-4 bg-white border border-gray-200 rounded-lg dark:bg-gray-800 dark:border-gray-700">
                <div className="flex items-center mb-3">
                    <svg className="w-5 h-5 mr-2 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Debug Information
                    </h3>
                </div>
                <div className="p-3 overflow-x-auto rounded-lg bg-gray-50 dark:bg-gray-900">
                    <pre className="text-xs text-gray-600 whitespace-pre-wrap dark:text-gray-400">
                        {JSON.stringify({ auth }, null, 2)}
                    </pre>
                </div>
            </div>
        );
    }

    return null; // Don't render in production
}
