import { useState } from 'react';
import { Button } from './ui/button';
import { EditProduct } from '../hooks/Product';

interface EditCardProps {
  id: number;
  name: string;
  price: number;
  category?: string;
  quantity?: number;
  onClose: () => void;
  onSave: () => void;
}

const options = ['Electronics', 'Clothing', 'Books', 'Home Appliances'];

export default function EditCard({ id, name, price, category, quantity, onClose, onSave }: EditCardProps) {
  const [editData, setEditData] = useState({
    name,
    price,
    category: category || options[0],
    quantity: quantity || 0,
  });

  const handleSave = () => {
    EditProduct(id, editData);
    onSave();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-lg p-6 w-96 shadow-lg" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-4">Edit Product</h2>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Name</label>
          <input
            type="text"
            value={editData.name}
            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Price</label>
          <input
            type="number"
            min="0"
            value={editData.price}
            onChange={(e) => setEditData({ ...editData, price: Math.max(0, parseFloat(e.target.value) || 0) })}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Category</label>
          <select
            value={editData.category}
            onChange={(e) => setEditData({ ...editData, category: e.target.value })}
            className="w-full border rounded px-3 py-2"
          >
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Quantity</label>
          <input
            type="number"
            min="0"
            value={editData.quantity}
            onChange={(e) => setEditData({ ...editData, quantity: Math.max(0, parseInt(e.target.value) || 0) })}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div className="flex gap-2 justify-end">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave}>Save</Button>
        </div>
      </div>
    </div>
  );
}
