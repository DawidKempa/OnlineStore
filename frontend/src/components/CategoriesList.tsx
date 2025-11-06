import React from "react";
import { fetchCategories } from "../api/categoriesApi";
import type { Category } from "../types";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function CategoriesList() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function LoadCategories() {
      const data = await fetchCategories();
      setCategories(data);
      setLoading(false);
    }
    LoadCategories();
  }, []);

  if (loading) return <p>Ładowanie kategorii...</p>;
  if (categories.length === 0) return <p>Brak kategorii.</p>;

  return (
    <div>
      <Link to="/kategorie/dodajkategorie">Dodaj Kategorię</Link>
      <div className="flex flex-col items-center">
        <h1>Lista kategorii</h1>
        <ul>
          {categories.map((category) => (
            <li key={category.id}>{category.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
