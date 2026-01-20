import { useState, useEffect } from 'react';
import 'react-dropdown/style.css';
import ProductCard from '../components/ProductCard';


export default function EditProduct() {
    const [products, setProducts] = useState([]);
    const [Product, setProduct] = useState({ name: '', price: 0, category: '', quantity: 0 });
    const options = ['Electronics', 'Clothing', 'Books', 'Home Appliances'];
    const [edit, setEdit] = useState(false);

    useEffect(() => {
        const productsData = localStorage.getItem('products');
        if (productsData) {
            setProducts(JSON.parse(productsData));
        }
    }, []);

    const handleDelete = (id: number) => {
        setProducts(products.filter(product => product.id !== id));
    };

    const handleEdit = () => {
        const productsData = localStorage.getItem('products');
        if (productsData) {
            setProducts(JSON.parse(productsData));
        }
    };

    if (products.length === 0) return <p>No products available.</p>;

    return (
        <>
            <div className='centerflex items-center justify-center'>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                    {products.map((product: { id: number; name: string; price: number; category?: string; quantity?: number }) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            name={product.name}
                            price={product.price}
                            category={product.category}
                            quantity={product.quantity}
                            edit={true}
                            onDelete={handleDelete}
                            onEdit={handleEdit}
                        />

                    ))}
                </div>

            </div>
        </>
    )
}
