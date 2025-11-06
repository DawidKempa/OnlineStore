const API_URL = "https://localhost:7103/api/orders";

export async function fetchOrders() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Błąd pobierania zamówień");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}
