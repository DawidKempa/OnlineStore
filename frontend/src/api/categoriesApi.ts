const API_URL = "https://localhost:7103/api/categories";

export async function fetchCategories() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Błąd pobierania kategorii");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function addCategory(categoryData: { name: string }) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(categoryData),
    });

    if (!response.ok) {
      throw new Error("Błąd dodawania kategorii");
    }
    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}
