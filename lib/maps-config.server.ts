import {
  extractPlaceLocationFromPlacesResponse,
  getEffectiveMapAddress,
  isPlacesQuotaErrorPayload,
  type MapCoordinates,
} from './maps-helpers';

export interface ServerMapsConfig {
  apiKey: string;
  address: string;
  coordinates: MapCoordinates | null;
  formattedAddress: string | null;
  quotaExceeded: boolean;
}

const CACHE_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours in-memory cache
const locationCache = new Map<
  string,
  {
    coordinates: MapCoordinates;
    formattedAddress: string | null;
    expiresAt: number;
  }
>();

export async function getServerMapsConfig(): Promise<ServerMapsConfig> {
  const apiKey = (
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();

  const address = getEffectiveMapAddress(
    process.env.NCHC_MAP_ADDRESS || process.env.NEXT_PUBLIC_NCHC_MAP_ADDRESS
  );

  if (!apiKey || !address) {
    return {
      apiKey,
      address,
      coordinates: null,
      formattedAddress: null,
      quotaExceeded: false,
    };
  }

  const cacheKey = address.toLowerCase();
  const cached = locationCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return {
      apiKey,
      address,
      coordinates: cached.coordinates,
      formattedAddress: cached.formattedAddress,
      quotaExceeded: false,
    };
  }

  try {
    const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'places.formattedAddress,places.location',
      },
      body: JSON.stringify({
        textQuery: address,
        languageCode: 'en',
        regionCode: 'US',
      }),
      cache: 'no-store',
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        apiKey,
        address,
        coordinates: null,
        formattedAddress: null,
        quotaExceeded: isPlacesQuotaErrorPayload(response.status, payload),
      };
    }

    const extracted = extractPlaceLocationFromPlacesResponse(payload);
    if (!extracted) {
      return {
        apiKey,
        address,
        coordinates: null,
        formattedAddress: null,
        quotaExceeded: false,
      };
    }

    const resolvedFormatted = extracted.formattedAddress || address;
    locationCache.set(cacheKey, {
      coordinates: extracted.coordinates,
      formattedAddress: resolvedFormatted,
      expiresAt: Date.now() + CACHE_TTL_MS,
    });

    return {
      apiKey,
      address,
      coordinates: extracted.coordinates,
      formattedAddress: resolvedFormatted,
      quotaExceeded: false,
    };
  } catch {
    return {
      apiKey,
      address,
      coordinates: null,
      formattedAddress: null,
      quotaExceeded: false,
    };
  }
}
