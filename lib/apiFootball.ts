const API_HOST = process.env.API_FOOTBALL_HOST || "v3.football.api-sports.io";
const BASE_URL = `https://${API_HOST}`;

export async function fetchFootballApi<T>(path: string, searchParams?: Record<string, string>) {
  const key = process.env.API_FOOTBALL_KEY;
  const useMock = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";

  if (!key || useMock) {
    return null;
  }

  const url = new URL(path, BASE_URL);
  Object.entries(searchParams ?? {}).forEach(([name, value]) => url.searchParams.set(name, value));

  const response = await fetch(url, {
    headers: {
      "x-rapidapi-host": API_HOST,
      "x-rapidapi-key": key,
    },
    next: { revalidate: 30 },
  });

  if (!response.ok) {
    throw new Error(`API-Football request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}
