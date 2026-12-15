import { SITE_CONFIG } from './site-data';

export const MAPS_ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
export const DEFAULT_MAP_ID = 'DEMO_MAP_ID';
export const DEFAULT_MAP_ZOOM = 16;

export interface MapCoordinates {
  lat: number;
  lng: number;
}

export interface ResolvedPlaceLocation {
  coordinates: MapCoordinates;
  formattedAddress: string;
}

export function getEffectiveMapAddress(configuredAddress?: string | null): string {
  const trimmed = typeof configuredAddress === 'string' ? configuredAddress.trim() : '';
  return trimmed.length > 0 ? trimmed : SITE_CONFIG.address;
}

export function isValidCoordinates(
  coords?: Partial<MapCoordinates> | null
): coords is MapCoordinates {
  if (!coords) return false;
  const { lat, lng } = coords;
  return (
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

export function extractPlaceLocationFromPlacesResponse(
  payload: unknown
): ResolvedPlaceLocation | null {
  if (!payload || typeof payload !== 'object') {
    return null;
  }

  const places = (payload as { places?: unknown }).places;
  if (!Array.isArray(places) || places.length === 0) {
    return null;
  }

  const first = places[0] as {
    formattedAddress?: unknown;
    location?: { latitude?: unknown; longitude?: unknown };
  };

  const lat = first?.location?.latitude;
  const lng = first?.location?.longitude;
  if (typeof lat !== 'number' || typeof lng !== 'number' || !isValidCoordinates({ lat, lng })) {
    return null;
  }

  const formattedAddress =
    typeof first.formattedAddress === 'string' && first.formattedAddress.trim().length > 0
      ? first.formattedAddress.trim()
      : '';

  return {
    coordinates: { lat, lng },
    formattedAddress,
  };
}

export function isPlacesQuotaErrorPayload(status: number, payload: unknown): boolean {
  if (status === 429) {
    return true;
  }
  if (!payload || typeof payload !== 'object') {
    return false;
  }
  const errorStatus = (payload as { error?: { status?: unknown } }).error?.status;
  return errorStatus === 'RESOURCE_EXHAUSTED';
}

export function buildGoogleMapsExternalUrl(address?: string | null): string | null {
  const cleanAddress = typeof address === 'string' ? address.trim() : '';
  if (!cleanAddress) {
    return null;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cleanAddress)}`;
}

export function shouldTriggerQuotaExceededEvent(consoleArgs: unknown[]): boolean {
  const combined = consoleArgs.map((arg) => String(arg)).join(' ');
  return combined.includes('OverQuotaMapError') || combined.includes('QuotaExceededError');
}
