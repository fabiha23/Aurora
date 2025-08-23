export default async function getAllProducts() {
  try {
    const res = await fetch("http://localhost:3000/api/products", {
      next: { revalidate: 10 },
    });
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
  } catch (error) {
    console.error(error);
    return []; 
  }
}
