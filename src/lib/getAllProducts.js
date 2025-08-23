export default async function getAllProducts(limit = 0) {
  try {
    const baseUrl = process.env.NEXTAUTH_URL || ""; // fallback to relative path
    const res = await fetch(`${baseUrl}/api/products?limit=${limit}`, {
      next: { revalidate: 10 },
    });

    if (!res.ok) {
      console.log("failed to fetch");
      return [];
    }

    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}
