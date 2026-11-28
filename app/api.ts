const BASE = 'https://api.example.com';

export async function fetchOrderStatus(orderId: string): Promise<string> {
  const res = await fetch(`${BASE}/orders/${encodeURIComponent(orderId)}/status`);
  return (await res.json()).status;
}

export async function searchProducts(query: string): Promise<{ id: string; title: string }[]> {
  const res = await fetch(`${BASE}/products?q=${encodeURIComponent(query)}`);
  return (await res.json()).items;
}
