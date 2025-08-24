import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Create({ auth }) {
    const [hoverButton, setHoverButton] = useState(null);
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        description: '',
        price: '',
        stock: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post(route('products.store'));
    }

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 rounded-lg dark:bg-blue-900/30">
                        <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                        Create New Product
                    </h2>
                </div>
            }
        >
            <Head title="Create Product" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white border border-gray-200 shadow-sm dark:bg-gray-800 sm:rounded-lg dark:border-gray-700">
                        <div className="p-6 lg:p-8">
                            <div className="mb-6">
                                <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                                    Product Information
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Fill in the details below to add a new product to your inventory.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Product Name */}
                                <div>
                                    <InputLabel htmlFor="name" value="Product Name" className="font-medium text-gray-700 dark:text-gray-300" />
                                    <TextInput
                                        id="name"
                                        type="text"
                                        name="name"
                                        value={data.name}
                                        className="block w-full mt-2 transition-colors duration-200 border-gray-300 rounded-lg shadow-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                                        onChange={e => setData('name', e.target.value)}
                                        placeholder="Enter product name"
                                        required
                                    />
                                    <InputError message={errors.name} className="mt-2" />
                                </div>

                                {/* Product Description */}
                                <div>
                                    <InputLabel htmlFor="description" value="Description" className="font-medium text-gray-700 dark:text-gray-300" />
                                    <textarea
                                        id="description"
                                        name="description"
                                        value={data.description}
                                        onChange={e => setData('description', e.target.value)}
                                        rows="4"
                                        className="block w-full mt-2 transition-colors duration-200 border-gray-300 rounded-lg shadow-sm resize-none dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                                        placeholder="Describe your product..."
                                        required
                                    />
                                    <InputError message={errors.description} className="mt-2" />
                                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                        Provide a detailed description of the product
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    {/* Price */}
                                    <div>
                                        <InputLabel htmlFor="price" value="Price" className="font-medium text-gray-700 dark:text-gray-300" />
                                        <div className="relative mt-2">
                                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                                <span className="text-sm text-gray-500 dark:text-gray-400">$</span>
                                            </div>
                                            <TextInput
                                                id="price"
                                                type="number"
                                                step="0.01"
                                                min="0"
                                                name="price"
                                                value={data.price}
                                                className="block w-full pl-8 transition-colors duration-200 border-gray-300 rounded-lg shadow-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                                                onChange={e => setData('price', e.target.value)}
                                                placeholder="0.00"
                                                required
                                            />
                                        </div>
                                        <InputError message={errors.price} className="mt-2" />
                                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                            Set the price in USD
                                        </p>
                                    </div>

                                    {/* Stock */}
                                    <div>
                                        <InputLabel htmlFor="stock" value="Stock Quantity" className="font-medium text-gray-700 dark:text-gray-300" />
                                        <TextInput
                                            id="stock"
                                            type="number"
                                            min="0"
                                            name="stock"
                                            value={data.stock}
                                            className="block w-full mt-2 transition-colors duration-200 border-gray-300 rounded-lg shadow-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                                            onChange={e => setData('stock', e.target.value)}
                                            placeholder="0"
                                            required
                                        />
                                        <InputError message={errors.stock} className="mt-2" />
                                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                            Available quantity in stock
                                        </p>
                                    </div>
                                </div>

                                {/* Submit Buttons */}
                                <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-600">
                                    <Link
                                        href={route('products.index')}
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
                                            hoverButton === "create" && !processing ? "transform scale-105" : ""
                                        } ${processing ? "cursor-not-allowed" : ""}`}
                                        onMouseEnter={() => !processing && setHoverButton("create")}
                                        onMouseLeave={() => setHoverButton(null)}
                                    >
                                        {processing ? (
                                            <div className="flex items-center space-x-2">
                                                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                <span>Creating...</span>
                                            </div>
                                        ) : (
                                            "Create Product"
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
