import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  return (
    <div className="min-w-screen bg-gray-50">
      <nav className="bg-white shadow-md ">
        <div className="flex items-center px-8 gap-8">
          <h1>Sklep</h1>
          <div className="flex gap-4 ">
            <Link to="/produkty">Produkty</Link>
            <Link to="/kategorie">Kategorie</Link>
            <Link to="/zamowienia">Zamówienia</Link>
          </div>
        </div>
      </nav>
    </div>
  );
}
