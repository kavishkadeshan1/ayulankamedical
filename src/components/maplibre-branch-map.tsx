"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import type { Map as MapLibreMap, Marker as MapLibreMarker } from "maplibre-gl";
import { locations, type Location } from "@/content/locations";

type BranchMarker = {
  marker: MapLibreMarker;
  element: HTMLButtonElement;
};

type MapStatus = "loading" | "ready" | "error";

type MapLibreBranchMapProps = {
  selectedSlug: string;
  onSelect: (slug: string) => void;
};

const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/positron";

function createMarkerElement(
  location: Location,
  selectedSlug: string,
  onSelect: (slug: string) => void
) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "branch-map-marker";
  button.setAttribute("aria-label", `Show ${location.name}`);
  button.setAttribute("aria-pressed", String(location.slug === selectedSlug));

  const pin = document.createElement("span");
  pin.className = "branch-map-marker__pin";

  const label = document.createElement("span");
  label.className = "branch-map-marker__label";
  label.textContent = location.shortName;

  button.append(pin, label);
  button.addEventListener("click", () => onSelect(location.slug));
  return button;
}

export function MapLibreBranchMap({
  selectedSlug,
  onSelect,
}: MapLibreBranchMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelect);
  const mapRef = useRef<MapLibreMap | null>(null);
  const selectedSlugRef = useRef(selectedSlug);
  const markersRef = useRef(new Map<string, BranchMarker>());
  const [status, setStatus] = useState<MapStatus>("loading");

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    selectedSlugRef.current = selectedSlug;
    const map = mapRef.current;
    const location = locations.find(({ slug }) => slug === selectedSlug);

    if (map?.isStyleLoaded() && location) {
      map.flyTo({
        center: location.mapCoordinates,
        zoom: 9.2,
        duration: 700,
      });
    }
  }, [selectedSlug]);

  useEffect(() => {
    let disposed = false;
    let mapLoaded = false;
    let map: MapLibreMap | undefined;
    setStatus("loading");

    const initializeMap = async () => {
      try {
        const maplibre = await import("maplibre-gl");
        if (disposed || !containerRef.current) return;

        maplibre.setWorkerUrl("/maplibre-gl-worker.mjs");
        map = new maplibre.Map({
          container: containerRef.current,
          style: MAP_STYLE_URL,
          center: [80.45, 7.8],
          zoom: 6.9,
          minZoom: 5.8,
          maxZoom: 17,
          scrollZoom: false,
          dragRotate: false,
          attributionControl: { compact: false },
        });
        mapRef.current = map;
        map.addControl(
          new maplibre.NavigationControl({ showCompass: false }),
          "top-right"
        );

        map.once("load", () => {
          mapLoaded = true;
          if (selectedSlugRef.current !== selectedSlug) {
            const selectedLocation = locations.find(
              ({ slug }) => slug === selectedSlugRef.current
            );
            if (selectedLocation) {
              map?.flyTo({
                center: selectedLocation.mapCoordinates,
                zoom: 9.2,
                duration: 700,
              });
            }
          }
          if (!disposed) setStatus("ready");
        });
        map.on("error", (event) => {
          if (!mapLoaded && !disposed) {
            console.error("MapLibre branch map failed to load:", event.error);
            setStatus("error");
          }
        });

        for (const location of locations) {
          const element = createMarkerElement(
            location,
            selectedSlug,
            (slug) => onSelectRef.current(slug)
          );
          if (location.slug === selectedSlug) {
            element.classList.add("is-active");
          }

          const marker = new maplibre.Marker({
            element,
            anchor: "center",
          })
            .setLngLat(location.mapCoordinates)
            .addTo(map);
          markersRef.current.set(location.slug, { marker, element });
        }
      } catch (error) {
        if (!disposed) {
          console.error("MapLibre branch map could not be initialized:", error);
          setStatus("error");
        }
      }
    };

    void initializeMap();

    return () => {
      disposed = true;
      markersRef.current.forEach(({ marker }) => marker.remove());
      markersRef.current.clear();
      mapRef.current = null;
      map?.remove();
    };
  }, []);

  useEffect(() => {
    markersRef.current.forEach(({ element }, slug) => {
      const isActive = slug === selectedSlug;
      element.classList.toggle("is-active", isActive);
      element.setAttribute("aria-pressed", String(isActive));
    });
  }, [selectedSlug]);

  return (
    <>
      <div
        ref={containerRef}
        className="branch-maplibre absolute inset-0"
        aria-label="Interactive map of Ayu Lanka branches in Sri Lanka"
      />
      {status === "loading" && (
        <div
          className="branch-map-status"
          role="status"
          aria-live="polite"
        >
          <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
          Loading map
        </div>
      )}
      {status === "error" && (
        <div className="branch-map-error" role="alert">
          <p className="font-semibold text-forest">Map unavailable right now</p>
          <p className="mt-1 text-[0.78rem] leading-relaxed text-muted">
            Please use the branch details and Directions link to find us.
          </p>
        </div>
      )}
    </>
  );
}
