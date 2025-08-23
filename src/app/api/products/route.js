import dbconnect from "@/lib/dbconnect";

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const limit = parseInt(url.searchParams.get("limit")) || 0;
    const collection = dbconnect("products");
    
    let productsQuery = collection.find({});
    if (limit > 0) productsQuery = productsQuery.limit(limit);

    const products = await productsQuery.toArray();

    return new Response(JSON.stringify(products), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}


export async function POST(req) {
  try {
    const body = await req.json();
    if (!body.name || !body.price || !body.image) {
      return new Response(JSON.stringify({ success: false, error: "Missing required fields" }), { status: 400 });
    }

    const collection = dbconnect("products");
    const result = await collection.insertOne(body);

    return new Response(JSON.stringify({ success: true, insertedId: result.insertedId }), { status: 201 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}
