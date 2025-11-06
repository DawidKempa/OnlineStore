import React from "react";
import ProductsList from "./components/ProductsList";
import Navbar from "./components/Navbar";
import CategoriesList from "./components/CategoriesList";
import OrdersList from "./components/OrdersList";
import CategoryAdd from "./components/CategoryAdd";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductAdd from "./components/ProductAdd";

function App() {
  return (
    <div className="flex flex-col items-center ">
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <div className=" p-4 ">
            <Routes>
              <Route path="/" element={<ProductsList />} />
              <Route path="/produkty" element={<ProductsList />} />
              <Route path="/kategorie" element={<CategoriesList />} />
              <Route path="/zamowienia" element={<OrdersList />} />
              <Route
                path="/kategorie/dodajkategorie"
                element={<CategoryAdd />}
              />
              <Route path="/produkty/dodajprodukt" element={<ProductAdd />} />
            </Routes>
          </div>
        </div>
      </Router>
    </div>
  );
}

export default App;
