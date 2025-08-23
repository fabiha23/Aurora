import dbconnect from "@/lib/dbconnect";

export async function GET() {
  try {
    const productsCollection = dbconnect("products");
    const products = await productsCollection.find({}).toArray();
    return Response.json(products);
  } catch (error) {
    console.error(error);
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
