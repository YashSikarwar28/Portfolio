export async function GET() {
  try {
    const response = await fetch(
      "https://github-contributions-api.jogruber.de/v4/YashSikarwar28?y=last",
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(10000),
      },
    );
    if (!response.ok) throw Error();
    const { contributions } = await response.json();
    if (!Array.isArray(contributions) || !contributions.length) throw Error();
    return Response.json(contributions);
  } catch {
    return new Response(null, { status: 503 });
  }
}
