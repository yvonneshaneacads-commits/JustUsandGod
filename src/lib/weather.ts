import { useEffect, useState } from "react";

export interface WeatherSnapshot {
  temperature: number | null;
  code: number | null;
  isDay: boolean;
  label: string;
}

const EMPTY: WeatherSnapshot = { temperature: null, code: null, isDay: true, label: "" };
const CACHE_MS = 10 * 60 * 1000;
const memory = new Map<string, { snapshot: WeatherSnapshot; at: number }>();

const WEATHER_LABELS: Record<number, string> = {
  0: "Clear",
  1: "Mostly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Foggy",
  48: "Foggy",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  56: "Freezing drizzle",
  57: "Freezing drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  66: "Freezing rain",
  67: "Freezing rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Light showers",
  81: "Showers",
  82: "Heavy showers",
  85: "Snow showers",
  86: "Snow showers",
  95: "Thunderstorm",
  96: "Storm with hail",
  99: "Storm with hail",
};

export function weatherLabel(code: number | null): string {
  if (code === null) return "";
  return WEATHER_LABELS[code] ?? "Weather";
}

/**
 * Live weather for a city, from Open-Meteo (no key required).
 * Coordinates are cached locally and readings for ten minutes.
 */
export function useWeather(city: string, country: string) {
  const [snapshot, setSnapshot] = useState<WeatherSnapshot>(EMPTY);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!city.trim()) {
      setLoading(false);
      return;
    }
    let active = true;
    const controller = new AbortController();
    const cacheKey = `${city.trim()}|${country.trim()}`;

    const cached = memory.get(cacheKey);
    if (cached && Date.now() - cached.at < CACHE_MS) {
      setSnapshot(cached.snapshot);
      setLoading(false);
      return;
    }

    setSnapshot(EMPTY);
    setLoading(true);

    (async () => {
      let coords: { latitude: number; longitude: number } | null = null;
      const coordKey = `weather-coords:${cacheKey}`;
      try {
        const raw = localStorage.getItem(coordKey);
        if (raw) coords = JSON.parse(raw) as { latitude: number; longitude: number };
      } catch {
        /* ignore */
      }

      if (!coords) {
        const geoResponse = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            city.trim(),
          )}&count=5&language=en&format=json`,
          { signal: controller.signal },
        );
        const geo = await geoResponse.json().catch(() => null);
        const results: Array<{ latitude: number; longitude: number; country?: string }> =
          Array.isArray(geo?.results) ? geo.results : [];
        const wanted = country.trim().toLowerCase();
        const match =
          results.find((item) => String(item.country ?? "").toLowerCase() === wanted) ?? results[0];
        if (!match) return;
        coords = { latitude: Number(match.latitude), longitude: Number(match.longitude) };
        try {
          localStorage.setItem(coordKey, JSON.stringify(coords));
        } catch {
          /* ignore */
        }
      }

      const forecastResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m,weather_code,is_day&timezone=auto`,
        { signal: controller.signal },
      );
      const forecast = await forecastResponse.json().catch(() => null);
      const current = forecast?.current;
      if (!current || current.temperature_2m == null) return;

      const code = Number(current.weather_code ?? 0);
      const next: WeatherSnapshot = {
        temperature: Number(current.temperature_2m),
        code,
        isDay: Number(current.is_day ?? 1) !== 0,
        label: weatherLabel(code),
      };

      memory.set(cacheKey, { snapshot: next, at: Date.now() });
      if (active) setSnapshot(next);
    })()
      .catch((error: unknown) => {
        if ((error as { name?: string })?.name === "AbortError") return;
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [city, country]);

  return { ...snapshot, loading };
}
