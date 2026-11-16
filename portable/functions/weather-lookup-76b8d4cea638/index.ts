const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const city = String(body.city ?? "").trim();
    const country = String(body.country ?? "").trim();
    if (!city) return json({ error: "A city is needed" }, 400);

    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        city,
      )}&count=5&language=en&format=json`,
    );
    const geo = await geoResponse.json().catch(() => null);
    const results: Array<{ latitude: number; longitude: number; country?: string; name?: string }> =
      Array.isArray(geo?.results) ? geo.results : [];
    const wanted = country.toLowerCase();
    const match =
      results.find((item) => String(item.country ?? "").toLowerCase() === wanted) ?? results[0];
    if (!match) return json({ error: "city_not_found" }, 404);

    const forecastResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${match.latitude}&longitude=${match.longitude}&current=temperature_2m,weather_code,is_day&timezone=auto`,
    );
    const forecast = await forecastResponse.json().catch(() => null);
    const current = forecast?.current;
    if (!current || current.temperature_2m == null) {
      return json({ error: "weather_unavailable" }, 502);
    }

    return json({
      temperature: Number(current.temperature_2m),
      code: Number(current.weather_code ?? 0),
      isDay: Number(current.is_day ?? 1) !== 0,
      place: match.name ?? city,
    });
  } catch (error) {
    return json(
      { error: error instanceof Error ? error.message : "Weather did not answer" },
      502,
    );
  }
});
