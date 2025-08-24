import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

// Helper function to format currency
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
};

export default function Index({ auth, products }) {
    const [hoverButton, setHoverButton] = useState(null);
    const [deleteHover, setDeleteHover] = useState(null);
    const { flash = {} } = usePage().props;

    const handleDelete = (id, productName) => {
        if (confirm(`Are you sure you want to delete "${productName}"? This action cannot be undone.`)) {
            router.delete(route('products.destroy', id));
        }
    };

    const getStockStatus = (stock) => {
        if (stock === 0) return { color: 'red', text: 'Out of Stock' };
        if (stock <= 10) return { color: 'yellow', text: 'Low Stock' };
        return { color: 'green', text: 'In Stock' };
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 rounded-lg dark:bg-blue-900/30">
                            <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                                Product Management
                            </h2>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                Manage your product inventory and pricing
                            </p>
                        </div>
                    </div>
                </div>
            }
        >
            <Head title="Products" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white border border-gray-200 shadow-sm dark:bg-gray-800 sm:rounded-lg dark:border-gray-700">
                        <div className="p-6 lg:p-8">
                            {/* Flash Messages */}
                            {flash.message && (
                                <div className="p-4 mb-6 border border-green-200 rounded-lg bg-green-50 dark:bg-green-900/20 dark:border-green-800">
                                    <div className="flex items-center">
                                        <div className="p-1 mr-3 bg-green-100 rounded-full dark:bg-green-900/30">
                                            <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-medium text-green-800 dark:text-green-200">
                                            {flash.message}
                                        </span>
                                    </div>
                                </div>
                            )}

                            {flash.error && (
                                <div className="p-4 mb-6 border border-red-200 rounded-lg bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                                    <div className="flex items-center">
                                        <div className="p-1 mr-3 bg-red-100 rounded-full dark:bg-red-900/30">
                                            <svg className="w-4 h-4 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-medium text-red-800 dark:text-red-200">
                                            {flash.error}
                                        </span>
                                    </div>
                                </div>
                            )}

                            {/* Header with Add Button and Stats */}
                            <div className="flex flex-col mb-6 lg:flex-row lg:items-center lg:justify-between">
                                <div>
                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                                        All Products
                                    </h3>
                                    <div className="flex items-center mt-2 space-x-6">
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            Total: {products.length} product{products.length !== 1 ? 's' : ''}
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            Low stock: {products.filter(p => p.stock <= 10 && p.stock > 0).length}
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            Out of stock: {products.filter(p => p.stock === 0).length}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-4 lg:mt-0">
                                    <Link
                                        href={route('products.create')}
                                        className={`inline-flex items-center space-x-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-all duration-200 ${
                                            hoverButton === "add" ? "transform scale-105" : ""
                                        }`}
                                        onMouseEnter={() => setHoverButton("add")}
                                        onMouseLeave={() => setHoverButton(null)}
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                        </svg>
                                        <span>Add New Product</span>
                                    </Link>
                                </div>
                            </div>

                            {/* Products Table */}
                            <div className="overflow-hidden rounded-lg bg-gray-50 dark:bg-gray-700/50">
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
                                        <thead className="bg-gray-100 dark:bg-gray-700">
                                            <tr>
                                                <th scope="col" className="px-6 py-4 text-xs font-medium tracking-wider text-left text-gray-500 uppercase dark:text-gray-300">
                                                    Product
                                                </th>
                                                <th scope="col" className="px-6 py-4 text-xs font-medium tracking-wider text-left text-gray-500 uppercase dark:text-gray-300">
                                                    Description
                                                </th>
                                                <th scope="col" className="px-6 py-4 text-xs font-medium tracking-wider text-left text-gray-500 uppercase dark:text-gray-300">
                                                    Price
                                                </th>
                                                <th scope="col" className="px-6 py-4 text-xs font-medium tracking-wider text-left text-gray-500 uppercase dark:text-gray-300">
                                                    Stock
                                                </th>
                                                {auth.user.role === 'admin' && (
                                                    <th scope="col" className="px-6 py-4 text-xs font-medium tracking-wider text-left text-gray-500 uppercase dark:text-gray-300">
                                                        Owner
                                                    </th>
                                                )}
                                                <th scope="col" className="px-6 py-4 text-xs font-medium tracking-wider text-center text-gray-500 uppercase dark:text-gray-300">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-600">
                                            {products.length > 0 ? (
                                                products.map((product) => {
                                                    const stockStatus = getStockStatus(product.stock);
                                                    return (
                                                        <tr key={product.id} className="transition-colors duration-150 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                <div className="flex items-center">
                                                                    <div className="flex-shrink-0 w-10 h-10">
                                                                        <div className="flex items-center justify-center w-10 h-10 bg-blue-500 rounded-lg">
                                                                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                                                            </svg>
                                                                        </div>
                                                                    </div>
                                                                    <div className="ml-4">
                                                                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                                                                            {product.name}
                                                                        </div>
                                                                        <div className="text-xs text-gray-500 dark:text-gray-400">
                                                                            ID: #{product.id}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="max-w-xs px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                                                                <div className="truncate" title={product.description}>
                                                                    {product.description}
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                <span className="text-sm font-medium text-gray-900 dark:text-white">
                                                                    {formatCurrency(product.price)}
                                                                </span>
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                <div className="flex items-center">
                                                                    <span className="mr-2 text-sm font-medium text-gray-900 dark:text-white">
                                                                        {product.stock}
                                                                    </span>
                                                                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                                                        stockStatus.color === 'red'
                                                                            ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                                                                            : stockStatus.color === 'yellow'
                                                                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                                                                            : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                                                                    }`}>
                                                                        {stockStatus.text}
                                                                    </span>
                                                                </div>
                                                            </td>
                                                            {auth.user.role === 'admin' && (
                                                                <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap dark:text-gray-400">
                                                                    {product.user?.name || 'Unknown'}
                                                                </td>
                                                            )}
                                                            <td className="px-6 py-4 text-center whitespace-nowrap">
                                                                <div className="flex items-center justify-center space-x-3">
                                                                    <Link
                                                                        href={route('products.edit', product.id)}
                                                                        className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 transition-colors duration-150 bg-white border border-gray-300 rounded-md dark:border-gray-600 dark:text-gray-300 dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                                                                        title="Edit product"
                                                                    >
                                                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                                        </svg>
                                                                        Edit
                                                                    </Link>
                                                                    <button
                                                                        onClick={() => handleDelete(product.id, product.name)}
                                                                        className={`inline-flex items-center px-3 py-2 border border-red-300 dark:border-red-600 rounded-md text-sm font-medium text-red-700 dark:text-red-300 bg-white dark:bg-gray-700 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-150 ${
                                                                            deleteHover === product.id ? "transform scale-105" : ""
                                                                        }`}
                                                                        onMouseEnter={() => setDeleteHover(product.id)}
                                                                        onMouseLeave={() => setDeleteHover(null)}
                                                                        title="Delete product"
                                                                    >
                                                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                                        </svg>
                                                                        Delete
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            ) : (
                                                <tr>
                                                    <td colSpan={auth.user.role === 'admin' ? "6" : "5"} className="px-6 py-12 text-center">
                                                        <div className="flex flex-col items-center">
                                                            <div className="p-3 mb-4 bg-gray-100 rounded-full dark:bg-gray-700">
                                                                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                                                </svg>
                                                            </div>
                                                            <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                                                                No products found
                                                            </h3>
                                                            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                                                                Get started by adding your first product to the inventory.
                                                            </p>
                                                            <Link
                                                                href={route('products.create')}
                                                                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white transition-colors duration-200 bg-blue-500 rounded-lg hover:bg-blue-600"
                                                            >
                                                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                                                </svg>
                                                                Add Product
                                                            </Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
