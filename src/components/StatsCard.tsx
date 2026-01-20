
const Products = localStorage.getItem('products');

const parsedProducts = Products ? JSON.parse(Products) : [];
const totalProducts = parsedProducts.length;
const totalQuantity = parsedProducts.reduce((sum: number, product: { quantity?: number }) => sum + (product.quantity || 0), 0);

export default function StateCard() {
    return (
        <div className="flex justify-center">
            <div className="bg-white border border-black rounded p-6 m-4 w-96">
                <h2 className="text-xl font-bold mb-4">Inventory Summary</h2>
                <p className="mb-2">Total Products: {totalProducts}</p>
                <p>Total Quantity: {totalQuantity}</p>
            </div>
        </div>
    )
}
