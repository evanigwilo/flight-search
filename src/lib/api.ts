// Real Amadeus Self-Service API integration (thin client)
// Requires VITE_AMADEUS_CLIENT_ID and VITE_AMADEUS_CLIENT_SECRET in env

const AMADEUS_BASE = "https://test.api.amadeus.com";
const clientId = import.meta.env.VITE_AMADEUS_CLIENT_ID;
const clientSecret = import.meta.env.VITE_AMADEUS_CLIENT_SECRET;

// Fail fast if env vars are missing (local + CI safety)
if (!clientId || !clientSecret) {
  throw new Error(
    "Missing Amadeus credentials. Please set VITE_AMADEUS_CLIENT_ID and VITE_AMADEUS_CLIENT_SECRET in your environment."
  );
}

let tokenCache: { accessToken: string; expiresAt: number } | null = null;

async function getAccessToken() {
  if (tokenCache && Date.now() < tokenCache.expiresAt)
    return tokenCache.accessToken;

  const body = new URLSearchParams({
    grant_type: "client_credentials",
    client_id: clientId,
    client_secret: clientSecret,
  });

  const res = await fetch(`${AMADEUS_BASE}/v1/security/oauth2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  if (!res.ok) throw new Error("Amadeus auth failed");
  const json = await res.json();

  tokenCache = {
    accessToken: json.access_token,
    expiresAt: Date.now() + json.expires_in * 1000,
  };
  return tokenCache.accessToken;
}

export type FlightOffer = {
  id: string;
  itineraries: {
    duration: string;
    segments: {
      carrierCode: string;
      departure: {
        at: string;
      };
    }[];
  }[];
  price: {
    total: string;
  };
};

export type AmadeusFlight = {
  id: string;
  airline: string;
  price: number;
  stops: number;
  durationMin: number;
  departure: string;
};

export async function searchFlights(params: {
  origin: string;
  destination: string;
  date: Date;
}): Promise<AmadeusFlight[]> {
  const token = await getAccessToken();

  const q = new URLSearchParams({
    originLocationCode: params.origin,
    destinationLocationCode: params.destination,
    departureDate: params.date.toISOString().split("T")[0],
    adults: "1",
  });

  const res = await fetch(`${AMADEUS_BASE}/v2/shopping/flight-offers?${q}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Failed to fetch flights from Amadeus");
  const json = await res.json();

  // Normalize into thin domain model
  return (json.data || []).map(
    (f: FlightOffer): AmadeusFlight => ({
      id: f.id,
      airline: f.itineraries[0].segments[0].carrierCode,
      departure: f.itineraries[0].segments[0].departure.at,
      price: Number(f.price.total),
      stops: f.itineraries[0].segments.length - 1,
      durationMin: f.itineraries[0].duration
        .replace("PT", "")
        .split("H")
        .reduce(
          (a: number, p: string, i: number) =>
            a + (i === 0 ? Number(p) * 60 : Number(p.replace("M", ""))),
          0
        ),
    })
  );
}
