export async function getSingleProduct(id) {
  try {
    const baseUrl = process.env.NEXTAUTH_URL || ""; 
    const res = await fetch(`${baseUrl}/api/products/${id}`, {
      next: { revalidate: 120 }, // ISR: refetch every 120 seconds
    });

    if (!res.ok) {
      console.log("failed to fetch");
      return null;
    }

    return res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}
