'use client';

import React, { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import {
  DEFAULT_MAP_ID,
  DEFAULT_MAP_ZOOM,
  MAPS_ATTRIBUTION_ID,
  buildGoogleMapsExternalUrl,
  getEffectiveMapAddress,
  isValidCoordinates,
  type MapCoordinates,
} from '@/lib/maps-helpers';
import { SITE_CONFIG } from '@/lib/site-data';

interface FacilityLocationMapProps {
  initialApiKey?: string;
  initialAddress?: string;
  initialCoordinates?: MapCoordinates | null;
  initialFormattedAddress?: string | null;
  initialQuotaExceeded?: boolean;
  facilityName?: string;
  hours?: string;
}

function FacilityPinAndInfoWindow({
  position,
  facilityName,
  displayAddress,
  hours,
  externalMapUrl,
}: {
  position: MapCoordinates;
  facilityName: string;
  displayAddress: string;
  hours: string;
  externalMapUrl: string | null;
}) {
  const [infoWindowOpen, setInfoWindowOpen] = useState(false);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={`${facilityName} — ${displayAddress}`}
        onClick={() => setInfoWindowOpen((prev) => !prev)}
      >
        <Pin
          background="#4d7c0f"
          borderColor="#365314"
          glyphColor="#ffffff"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoWindowOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={250}
          onCloseClick={() => setInfoWindowOpen(false)}
          headerContent={
            <span className="font-display text-sm font-bold text-slate-900">
              {facilityName}
            </span>
          }
        >
          <div className="pr-1 pb-0.5 text-slate-900">
            <p className="text-xs font-medium text-slate-700">
              {displayAddress}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-slate-500">{hours}</p>
            {externalMapUrl && (
              <a
                href={externalMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-lime-700 hover:text-lime-800 hover:underline"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function FacilityLocationMap({
  initialApiKey = '',
  initialAddress,
  initialCoordinates = null,
  initialFormattedAddress = null,
  initialQuotaExceeded = false,
  facilityName = SITE_CONFIG.name,
  hours = SITE_CONFIG.hours,
}: FacilityLocationMapProps) {
  const seededKey =
    initialApiKey.trim() || (process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '').trim();
  const hasSeededCoords = Boolean(seededKey) && isValidCoordinates(initialCoordinates);

  const [fetchedConfig, setFetchedConfig] = useState<{
    apiKey: string;
    address: string;
    coordinates: MapCoordinates | null;
    formattedAddress: string | null;
    quotaExceeded: boolean;
  } | null>(null);
  const [configSettled, setConfigSettled] = useState(false);
  const [mapLoadFailed, setMapLoadFailed] = useState(false);

  useEffect(() => {
    if (initialQuotaExceeded) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  }, [initialQuotaExceeded]);

  useEffect(() => {
    if (hasSeededCoords) {
      return;
    }

    const controller = new AbortController();

    fetch('/api/maps-config', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            apiKey?: string;
            address?: string;
            coordinates?: MapCoordinates | null;
            formattedAddress?: string | null;
            quotaExceeded?: boolean;
          } | null
        ) => {
          if (data && !controller.signal.aborted) {
            if (data.quotaExceeded) {
              window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
            }
            setFetchedConfig({
              apiKey: (data.apiKey || '').trim(),
              address: getEffectiveMapAddress(data.address),
              coordinates: isValidCoordinates(data.coordinates) ? data.coordinates : null,
              formattedAddress: data.formattedAddress || null,
              quotaExceeded: Boolean(data.quotaExceeded),
            });
          }
        }
      )
      .catch(() => {
        // Fallback card handles unavailable config gracefully
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setConfigSettled(true);
        }
      });

    return () => controller.abort();
  }, [hasSeededCoords]);

  useEffect(() => {
    const handleQuota = () => {
      setMapLoadFailed(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const apiKey = seededKey || fetchedConfig?.apiKey || '';
  const address = getEffectiveMapAddress(initialAddress || fetchedConfig?.address);
  const coordinates = hasSeededCoords
    ? initialCoordinates
    : fetchedConfig?.coordinates ?? null;
  const displayAddress =
    initialFormattedAddress || fetchedConfig?.formattedAddress || address;
  const loadingConfig = !hasSeededCoords && !configSettled;
  const externalMapUrl = buildGoogleMapsExternalUrl(address);

  const canRenderMap =
    Boolean(apiKey) && isValidCoordinates(coordinates) && !mapLoadFailed;

  return (
    <div
      data-testid="facility-location-map"
      className="mt-12 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm"
    >
      {canRenderMap && coordinates ? (
        <div className="relative h-[350px] w-full md:h-[440px] lg:h-[500px]">
          <APIProvider
            apiKey={apiKey}
            language="en"
            region="US"
            onError={() => setMapLoadFailed(true)}
          >
            <GoogleMap
              mapId={DEFAULT_MAP_ID}
              defaultCenter={coordinates}
              defaultZoom={DEFAULT_MAP_ZOOM}
              gestureHandling="greedy"
              controlSize={32}
              zoomControl={true}
              mapTypeControl={true}
              streetViewControl={false}
              fullscreenControl={true}
              internalUsageAttributionIds={[MAPS_ATTRIBUTION_ID]}
              className="h-full w-full"
            >
              <FacilityPinAndInfoWindow
                position={coordinates}
                facilityName={facilityName}
                displayAddress={displayAddress}
                hours={hours}
                externalMapUrl={externalMapUrl}
              />
            </GoogleMap>
          </APIProvider>
        </div>
      ) : loadingConfig ? (
        <div
          aria-busy="true"
          aria-label={`Loading interactive map for ${facilityName}`}
          className="flex h-[350px] w-full items-center justify-center bg-slate-100 md:h-[440px] lg:h-[500px]"
        >
          <div className="flex flex-col items-center gap-3 px-6 text-center">
            <MapPin className="h-7 w-7 animate-pulse text-lime-700" />
            <p className="text-sm font-medium text-slate-600">
              Loading map for {address}...
            </p>
          </div>
        </div>
      ) : (
        <div
          data-testid="facility-location-map-fallback"
          className="flex h-[350px] w-full flex-col items-center justify-center bg-slate-50 px-6 text-center md:h-[440px] lg:h-[500px]"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-100 text-lime-700">
            <MapPin className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
            {facilityName}
          </h3>
          <p className="mt-1.5 text-base font-medium text-slate-700">{address}</p>
          <p className="mt-1 text-sm text-slate-500">{hours}</p>
          {externalMapUrl && (
            <a
              href={externalMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-lime-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lime-800"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}
