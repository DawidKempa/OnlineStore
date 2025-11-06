import React from "react";
import { fetchOrders } from "../api/ordersApi";
import type { Order } from "../types";
import { useEffect, useState } from "react";

export default function OrdersList() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function LoadOrders() {
      const data = await fetchOrders();
      setOrders(data);
      setLoading(false);
    }
    LoadOrders();
  }, []);

  if (loading) return <p>Ładowanie zamówień...</p>;
  if (orders.length === 0) return <p>Brak zamówień.</p>;

  return (
    <div className="flex flex-col items-center">
      <h1>Lista zamówień</h1>
      <ul>
        {orders.map((order) => (
          <li key={order.id}>
            {order.id} - {order.totalAmount?.toFixed(2)} zł
          </li>
        ))}
      </ul>
    </div>
  );
}
