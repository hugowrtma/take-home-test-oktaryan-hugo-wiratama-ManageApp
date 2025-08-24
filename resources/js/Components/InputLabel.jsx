export default function InputLabel({
    value,
    className = '',
    children,
    required = false,
    ...props
}) {
    return (
        <label
            {...props}
            className={
                `block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 ` +
                className
            }
        >
            {value ? value : children}
            {required && (
                <span className="ml-1 text-red-500" aria-label="required">
                    *
                </span>
            )}
        </label>
    );
}
