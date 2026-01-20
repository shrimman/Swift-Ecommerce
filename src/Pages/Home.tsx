import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import StatsCard from '../components/StatsCard';
import { Input } from '../components/ui/input';

function Home() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const Products = localStorage.getItem('products');
    if (Products) {
      setProducts(JSON.parse(Products));
    }
  }, []);

  const filteredProducts = products.filter((product: { id: number; name: string; price: number; category?: string; quantity?: number }) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (products.length === 0) return <p>No products available.</p>;

  return (
    <>
      <StatsCard />
      <div style={{ marginBottom: '20px' }}>
        <Input
          type="text"
          placeholder="Search products by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ maxWidth: '400px' }}
        />
      </div>
      {filteredProducts.length === 0 && (
        <p>No products match your search.</p>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {filteredProducts.map((product: { id: number; name: string; price: number; category?: string; quantity?: number }) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
            quantity={product.quantity}
            edit={false}
          />
        ))}
      </div>
    </>
  )
}

export default Home