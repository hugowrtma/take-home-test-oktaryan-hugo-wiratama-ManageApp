import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, useForm } from '@inertiajs/react';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();

        post(route('verification.send'));
    };

    return (
        <div className="flex flex-col justify-center min-h-screen py-12 bg-gray-50 dark:bg-gray-900 sm:px-6 lg:px-8">
            <Head title="Email Verification - ManageApp" />

            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                {/* Logo */}
                <div className="flex justify-center">
                    <div className="p-3 bg-blue-500 rounded-lg">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                </div>

                <h2 className="mt-6 text-3xl font-bold text-center text-gray-900 dark:text-white">
                    Verify Your Email
                </h2>
                <p className="mt-2 text-sm text-center text-gray-600 dark:text-gray-400">
                    We've sent you a verification link
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="px-4 py-8 bg-white border border-gray-200 shadow-sm dark:bg-gray-800 sm:rounded-lg sm:px-10 dark:border-gray-700">

                    <div className="mb-6 text-center">
                        <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-blue-100 rounded-full dark:bg-blue-900/30">
                            <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Thanks for signing up! Before getting started, please verify your email address
                            by clicking on the link we just emailed to you.
                        </p>
                    </div>

                    {status === 'verification-link-sent' && (
                        <div className="p-3 mb-6 bg-green-100 border border-green-200 rounded-lg dark:bg-green-900/30 dark:border-green-800">
                            <p className="text-sm text-center text-green-600 dark:text-green-400">
                                A new verification link has been sent to your email address.
                            </p>
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-6">
                        <div>
                            <PrimaryButton
                                className="flex justify-center w-full px-4 py-2 font-medium text-white transition duration-150 ease-in-out bg-blue-500 rounded-lg hover:bg-blue-600"
                                disabled={processing}
                            >
                                {processing ? 'Sending...' : 'Resend Verification Email'}
                            </PrimaryButton>
                        </div>

                        <div className="text-center">
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="text-sm font-medium text-gray-600 hover:text-gray-500 dark:text-gray-400 dark:hover:text-gray-300"
                            >
                                Sign Out
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
