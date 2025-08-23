export async function getSingleProduct(id) {
  try {
    const res = await fetch(`http://localhost:3000/api/products/${id}`, {
      next: { revalidate: 120 }, // ISR: refetch every 120 seconds
    });

    if (!res.ok) console.log("failed to fetch");;

    return res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}
