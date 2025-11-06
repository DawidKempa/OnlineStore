import React, { useEffect, useState } from "react";
import { fetchProducts } from "../api/productsApi.ts";
import type { Product } from "../types"; // <- Tylko typ
import { Link } from "react-router-dom";

export default function ProductsList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      const data = await fetchProducts();
      setProducts(data);
      setLoading(false);
    }

    loadProducts();
  }, []);

  if (loading) return <p>Ładowanie produktów...</p>;
  if (products.length === 0) return <p>Brak produktów.</p>;

  return (
    <div>
      <Link to="/produkty/dodajprodukt">Dodaj Produkt</Link>
      <div className="flex flex-col items-center">
        <h1>Lista produktów</h1>
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              {product.name} - {product.price?.toFixed(2)} zł
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
