import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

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
 * Live weather for a city. The lookup runs in a backend function so browser
 * network and CORS restrictions cannot hide it, then caches for ten minutes.
 */
export function useWeather(city: string, country: string) {
  const [snapshot, setSnapshot] = useState<WeatherSnapshot>(EMPTY);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!city.trim()) {
      setLoading(false);
      return;
    }

    const cacheKey = `${city.trim()}|${country.trim()}`;
    const cached = memory.get(cacheKey);
    if (cached && Date.now() - cached.at < CACHE_MS) {
      setSnapshot(cached.snapshot);
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);

    (async () => {
      const { data, error } = await supabase.functions.invoke("weather-lookup-76b8d4cea638", {
        body: { city: city.trim(), country: country.trim() },
      });
      if (error || !data || data.error || data.temperature == null) return;

      const code = Number(data.code ?? 0);
      const next: WeatherSnapshot = {
        temperature: Number(data.temperature),
        code,
        isDay: Boolean(data.isDay),
        label: weatherLabel(code),
      };
      memory.set(cacheKey, { snapshot: next, at: Date.now() });
      if (active) setSnapshot(next);
    })()
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [city, country]);

  return { ...snapshot, loading };
}
