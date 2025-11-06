import React from "react";
import { addProduct, fetchCategories } from "../api/productsApi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ProductAdd() {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [productDescription, setProductDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  return <div>tutaj mamy do dokończenia dodawanie produktów test</div>;
}
