import React, { useState } from "react";
import { addCategory } from "../api/categoriesApi";
import { useNavigate } from "react-router-dom";

export default function CategoryAdd() {
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); //bloklada przeładowania strony

    if (!categoryName.trim()) return;

    setLoading(true);
    setError(null);

    try {
      await addCategory({ name: categoryName.trim() });
      navigate("/kategorie");
    } catch (err) {
      setError("Błąd dodawania kategorii");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div>
        <button onClick={() => navigate(-1)}>Powrót</button>

        <h1>Dodaj Kategorię</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-md"
        >
          <div className="flex gap-4">
            <label>Nazwa Kategorii</label>
            <input
              type="text"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              placeholder="nazwa kategorii"
              required
              autoFocus
            ></input>
          </div>
          <button
            className="bg-blue-500 hover:bg-blue-800 rounded-xl py-1 px-2"
            type="submit"
            disabled={loading}
          >
            Dodaj
          </button>
        </form>
      </div>
    </div>
  );
}
