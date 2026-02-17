export async function GET(request: Request): Promise<Response> {
    // Landcruiser, Innova, Fortuner.
    const { searchParams } = new URL(request.url);
    const brand = searchParams.get("brand");
    if (brand === "TOYOTA") {
        return Response.json({ models: ["Landcruiser", "Innova", "Fortuner"] });
    }
    return Response.json({ models: [] }, { status: 404 } );
}