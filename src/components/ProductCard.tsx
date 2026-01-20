import { useState } from 'react';
import { Button } from './ui/button';
import { DeleteProduct } from '../hooks/Product';
import EditCard from './EditCard';

export default function ProductCard({ id, name, price, category, quantity, edit, onDelete, onEdit }: { id: number; name: string; price: number; category?: string; quantity?: number; edit?: boolean; onDelete?: (id: number) => void; onEdit?: () => void }) {
    const [showEditCard, setShowEditCard] = useState(false);

    const handleDelete = () => {
        DeleteProduct(id);
        if (onDelete) {
            onDelete(id);
        }
    };

    const handleEditSave = () => {
        if (onEdit) {
            onEdit();
        }
    };

    return (
        <>
            {showEditCard && (
                <EditCard
                    id={id}
                    name={name}
                    price={price}
                    category={category}
                    quantity={quantity}
                    onClose={() => setShowEditCard(false)}
                    onSave={handleEditSave}
                />
            )}
            <div className="w-80 bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow border border-black">
                <div className="p-4">
                    <h3 className="text-lg font-semibold mb-2">{name}</h3>
                    <p className="text-green-600 font-bold mb-2">${price}</p>
                    <p className="text-gray-600 mb-1">Category: {category}</p>
                    {quantity !== undefined && <p className="text-gray-600 mb-3">Quantity: {quantity}</p>}
                </div>

                {edit ?
                    <div className="flex gap-2 px-4 pb-4">
                        <Button onClick={() => setShowEditCard(true)} className="flex-1">Edit Product</Button>
                        <Button variant={'destructive'} onClick={handleDelete} className="flex-1">Delete Product</Button>
                    </div>
                    :
                    <div className="p-4">
                        {quantity === 0 ? <p className="text-red-600 mb-1">Out of Stock</p> : (quantity !== undefined && quantity < 5) ? <p className="text-red-600 mb-1">Low Stock</p> : null}
                        {price > 500 ? <p className="text-yellow-500">Premium Product</p> : null}
                    </div>
                }
            </div>
        </>
    );
}