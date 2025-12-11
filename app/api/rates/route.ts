export async function GET() {
  try {
    const response = await fetch("https://api.frankfurter.app/latest?from=USD&to=EUR,RUB", {
      next: { revalidate: 120 },
    })

    if (!response.ok) {
      throw new Error("API error")
    }

    const data = await response.json()

    // If API fails, return mock data so UI still shows something
    return Response.json({
      usd: 1,
      eur: data.rates?.EUR || 0.92,
      rub: data.rates?.RUB || 102.5,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Rates API error:", error)
    return Response.json({
      usd: 1,
      eur: 0.92,
      rub: 102.5,
      timestamp: new Date().toISOString(),
    })
  }
}
