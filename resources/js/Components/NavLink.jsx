import { Link } from '@inertiajs/react';

export default function NavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={
                'inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium leading-5 transition duration-200 ease-in-out focus:outline-none hover:transform hover:scale-105 ' +
                (active
                    ? 'border-blue-500 text-gray-900 dark:text-white focus:border-blue-600'
                    : 'border-transparent text-gray-500 dark:text-gray-300 hover:border-blue-300 hover:text-gray-700 dark:hover:text-white focus:border-blue-300 focus:text-gray-700 dark:focus:text-white') +
                ' ' + className
            }
        >
            {children}
        </Link>
    );
}
