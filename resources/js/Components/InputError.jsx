export default function InputError({ message, className = '', ...props }) {
    return message ? (
        <div className="flex items-center mt-1">
            <svg className="flex-shrink-0 w-4 h-4 mr-1 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p
                {...props}
                className={'text-sm text-red-600 dark:text-red-400 ' + className}
            >
                {message}
            </p>
        </div>
    ) : null;
}
