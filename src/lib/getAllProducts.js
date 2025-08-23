export default async function getAllProducts(limit = 0) {
  try {
    const res = await fetch(`http://localhost:3000/api/products?limit=${limit}`, {
      next: { revalidate: 10 },
    });
    if (!res.ok) console.log("failed to fetch");;
    return res.json();
  } catch (error) {
    console.error(error);
    return []; 
  }
}
