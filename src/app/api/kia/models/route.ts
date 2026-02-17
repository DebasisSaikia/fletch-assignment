export async function GET(request: Request): Promise<Response> {
   //  Models are Seltos, Carens, Sonet
    const { searchParams } = new URL(request.url);
    const brand = searchParams.get("brand");
    if (brand === "KIA") {
        return Response.json({ models: ["Seltos", "Carens", "Sonet"] });
    }
    return Response.json({ models: [] }, { status: 404 } );
}