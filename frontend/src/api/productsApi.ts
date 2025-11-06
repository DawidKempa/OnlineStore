const API_URL = "https://localhost:7103/api/products";

export async function fetchProducts() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Błąd pobierania produktów");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function addProduct(productData: {
  name: string;
  price: number;
  categoryId: number;
}) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    });
    if (!response.ok) {
      throw new Error("Błąd dodawania produktu");
    }
    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function fetchCategories() {
  try {
    const response = await fetch("https://localhost:7103/api/categories");
    if (!response.ok) {
      throw new Error("Błąd pobierania kategorii");
    }
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}
