import { useState } from 'react';
import { Button } from '../components/ui/button';
import { AddNewProduct } from '../hooks/Product';
import { toast, ToastContainer } from 'react-toastify';


export default function AddProduct() {
    const options = ['Electronics', 'Clothing', 'Books', 'Home Appliances'];
    const defaultOption = options[0];
    const [Product, setProduct] = useState({ name: '', price: 0, category: defaultOption, quantity: 0 });

    function ButtonClick() {
        AddNewProduct(Product);
        setProduct({ name: '', price: 0, category: defaultOption, quantity: 0 });
        toast("New Product Added");
    }

    return (
        <>
            <ToastContainer />
            <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
                <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md border border-black">
                    <h1 className="text-3xl font-bold mb-2 text-center">Add New Product</h1>
                    <p className="text-gray-600 text-center mb-6">Fill in the details below to add a new product to the catalog.</p>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Product Name</label>
                            <input
                                type="text"
                                placeholder="Enter product name"
                                value={Product.name}
                                onChange={(e) => setProduct({ ...Product, name: e.target.value })}
                                className="w-full border border-gray-300 rounded px-3 py-2 "
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Product Price</label>
                            <input
                                type="number"
                                placeholder="Enter product price"
                                min="0"
                                value={Product.price}
                                onChange={(e) => setProduct({ ...Product, price: Math.max(0, parseFloat(e.target.value) || 0) })}
                                className="w-full border border-gray-300 rounded px-3 py-2 "
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Category</label>
                            <select
                                value={Product.category}
                                onChange={(e) => setProduct({ ...Product, category: e.target.value })}
                                className="w-full border border-gray-300 rounded px-3 py-2 "
                            >
                                {options.map((opt) => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Product Quantity</label>
                            <input
                                type="number"
                                placeholder="Enter product quantity"
                                min="0"
                                value={Product.quantity}
                                onChange={(e) => setProduct({ ...Product, quantity: Math.max(0, parseInt(e.target.value) || 0) })}
                                className="w-full border border-gray-300 rounded px-3 py-2 "
                            />
                        </div>
                    </div>

                    <Button onClick={ButtonClick} className="w-full mt-6">ADD PRODUCT</Button>
                </div>
            </div>
        </>
    )
}
