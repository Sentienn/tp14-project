const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export async function fetchStatus() {
  const res = await fetch(API_URL);
  return res.json();
}
