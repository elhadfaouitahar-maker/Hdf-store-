// Complete Next.js + Tailwind template for an affiliate e-commerce store

// File structure suggestion:
// /pages/index.js -> Home page
// /pages/shop.js -> Shop page (all products)
// /pages/product/[id].js -> Product detail page
// /data/products.json -> Product list (100+ products from Amazon/Aliexpress)
// /components/ProductCard.js -> Product card component

// Sample products.json structure
/*
[
  {
    "id": 1,
    "name": "Smartwatch",
    "image": "https://example.com/smartwatch.jpg",
    "price": 45,
    "category": "electronics",
    "affiliate_link": "https://amazon.com/dp/example"
  },
  {
    "id": 2,
    "name": "Motorcycle Helmet",
    "image": "https://example.com/helmet.jpg",
    "price": 120,
    "category": "motos",
    "affiliate_link": "https://aliexpress.com/item/example"
  }
]
*/

// Example ProductCard component
import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg p-4 shadow-lg hover:shadow-xl transition">
      <img src={product.image} alt={product.name} className="w-full h-64 object-cover rounded" />
      <h2 className="text-xl font-bold mt-2">{product.name}</h2>
      <p className="text-gray-700 mt-1">${product.price}</p>
      <a href={product.affiliate_link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Buy Now</a>
    </div>
  );
}

// Example shop page (/pages/shop.js)
import products from '../data/products.json';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  return (
    <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}