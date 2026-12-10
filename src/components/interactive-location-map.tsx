"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  RotateCw,
} from "lucide-react";
import { locations } from "@/content/locations";
import { MapLibreBranchMap } from "@/components/maplibre-branch-map";
import { TiltedCard, TiltedCardLayer } from "@/components/tilted-card";
import styles from "@/components/interactive-location-map.module.css";

const AUTOPLAY_MS = 7000;

export function InteractiveLocationMap() {
  const [selectedSlug, setSelectedSlug] = useState("wattala");
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isPhotoFlipped, setIsPhotoFlipped] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const selectedLocation = locations.find(({ slug }) => slug === selectedSlug);
  const selectedIndex = locations.findIndex(({ slug }) => slug === selectedSlug);

  if (!selectedLocation || selectedIndex < 0) {
    throw new Error(`Unknown Ayu Lanka location: ${selectedSlug}`);
  }

  useEffect(() => {
    setIsPhotoFlipped(false);
  }, [selectedSlug]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (
      isPaused ||
      isInteracting ||
      isPhotoFlipped ||
      prefersReducedMotion ||
      locations.length < 2
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      const next = (selectedIndex + 1) % locations.length;
      setSelectedSlug(locations[next].slug);
    }, AUTOPLAY_MS);

    return () => window.clearTimeout(timer);
  }, [isPaused, isInteracting, isPhotoFlipped, prefersReducedMotion, selectedIndex]);

  const moveSelection = (delta: number) => {
    const next = (selectedIndex + delta + locations.length) % locations.length;
    setSelectedSlug(locations[next].slug);
  };

  const facts = [
    { label: "Care setting", value: selectedLocation.type },
    { label: "Opening hours", value: selectedLocation.hours },
    { label: "At this branch", value: selectedLocation.highlights[0] },
  ];

  const cardBack = (
    <div className={styles.flipBack}>
      <div className={styles.flipBackHeader}>
        <span className={styles.flipBackEyebrow}>
          {selectedLocation.shortName} · Highlights
        </span>
        <span className={styles.flipHint}>
          <RotateCw aria-hidden="true" />
          Back to photo
        </span>
      </div>
      <p className={styles.flipTagline}>{selectedLocation.tagline}</p>
      <ul className={styles.flipList}>
        {selectedLocation.highlights.slice(0, 4).map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </div>
  );

  return (
    <section className={styles.root} aria-label="Explore Ayu Lanka branches">
      <div className={styles.tabs} role="group" aria-label="Select a branch">
        {locations.map((location, index) => (
          <button
            key={location.slug}
            type="button"
            aria-pressed={location.slug === selectedSlug}
            className={
              location.slug === selectedSlug ? styles.tabActive : styles.tab
            }
            onClick={() => setSelectedSlug(location.slug)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {location.shortName}
          </button>
        ))}
      </div>

      <div
        className={styles.card}
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
        onFocusCapture={() => setIsInteracting(true)}
        onBlurCapture={() => setIsInteracting(false)}
      >
        <div className={styles.mapColumn}>
          <MapLibreBranchMap
            selectedSlug={selectedSlug}
            onSelect={setSelectedSlug}
          />
          <div className={styles.mapMeta}>
            <p className={styles.mapKicker}>Ayu Lanka · Sri Lanka</p>
            <p className={styles.mapSubhead}>Select a pin to switch branches</p>
          </div>
          <p className={styles.mapNote}>
            Approximate area pins · Use Get directions for exact navigation
          </p>
        </div>

        <article className={styles.panel}>
          <div className={styles.panelTop}>
            <div className={styles.topLabelGroup}>
              <span className={styles.badge}>{selectedLocation.type}</span>
              <span className={styles.locationTag}>
                {selectedLocation.shortName} · Sri Lanka
              </span>
            </div>

            <div className={styles.controls}>
              <span
                className={styles.counter}
                aria-label={`Branch ${selectedIndex + 1} of ${locations.length}`}
              >
                <b>{String(selectedIndex + 1).padStart(2, "0")}</b>
                <span aria-hidden="true">
                  {" "}
                  / {String(locations.length).padStart(2, "0")}
                </span>
              </span>
              <button
                type="button"
                className={styles.iconButton}
                onClick={() => moveSelection(-1)}
                aria-label="Previous branch"
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                className={styles.iconButton}
                onClick={() => setIsPaused((paused) => !paused)}
                aria-label={
                  prefersReducedMotion
                    ? "Branch rotation disabled by reduced-motion preference"
                    : isPaused
                      ? "Resume branch rotation"
                      : "Pause branch rotation"
                }
                aria-pressed={isPaused}
                disabled={prefersReducedMotion}
              >
                {isPaused ? (
                  <Play aria-hidden="true" />
                ) : (
                  <Pause aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                className={`${styles.iconButton} ${styles.nextButton}`}
                onClick={() => moveSelection(1)}
                aria-label="Next branch"
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className={styles.mediaFrame}>
            <div className={styles.tiltedCardWrap}>
              <TiltedCard
                imageSrc={selectedLocation.image}
                altText={selectedLocation.imageAlt}
                captionText={
                  isPhotoFlipped
                    ? "Click to show photo"
                    : "Click for branch highlights"
                }
                showTooltip={true}
                containerWidth="100%"
                containerHeight="100%"
                imageWidth="100%"
                imageHeight="100%"
                radius={8}
                rotateAmplitude={6}
                scaleOnHover={1.015}
                glare={0.16}
                glareColor="#fcfaf6"
                shadow={0.28}
                parallax={0.65}
                intro={false}
                flipped={isPhotoFlipped}
                onFlip={setIsPhotoFlipped}
                backContent={cardBack}
                className={styles.branchTiltedCard}
              >
                <TiltedCardLayer depth={14}>
                  <span className={styles.photoChip}>
                    <RotateCw aria-hidden="true" />
                    Highlights
                  </span>
                </TiltedCardLayer>
              </TiltedCard>
            </div>
          </div>

          <div className={styles.panelBody} key={selectedLocation.slug}>
            <h3 className={styles.title}>{selectedLocation.name}</h3>
            <p className={styles.blurb}>{selectedLocation.summary}</p>

            <dl className={styles.facts}>
              {facts.map((fact) => (
                <div key={fact.label} className={styles.fact}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <address className={styles.contact}>
              <span className={styles.contactLine}>
                <MapPin className={styles.contactIcon} aria-hidden="true" />
                <span>{selectedLocation.address.join(", ")}</span>
              </span>
              <span className={styles.contactLine}>
                <Phone className={styles.contactIcon} aria-hidden="true" />
                <span className={styles.phoneList}>
                  <a href={selectedLocation.phoneHref}>
                    {selectedLocation.phone}
                  </a>
                  {selectedLocation.secondaryPhone &&
                    selectedLocation.secondaryPhoneHref && (
                      <>
                        <span className={styles.phoneDivider} aria-hidden="true">
                          /
                        </span>
                        <a href={selectedLocation.secondaryPhoneHref}>
                          {selectedLocation.secondaryPhone}
                        </a>
                      </>
                    )}
                </span>
              </span>
            </address>

            <div className={styles.actions}>
              <Link
                className={styles.cta}
                href={`/locations/${selectedLocation.slug}`}
              >
                Explore this centre
                <ArrowRight aria-hidden="true" />
              </Link>
              <a
                className={styles.secondaryAction}
                href={selectedLocation.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink aria-hidden="true" />
                Get directions
              </a>
              <a
                className={styles.secondaryAction}
                href={`mailto:${selectedLocation.email}`}
              >
                <Mail aria-hidden="true" />
                Email us
              </a>
            </div>
          </div>

          {!isPaused &&
            !isInteracting &&
            !isPhotoFlipped &&
            !prefersReducedMotion && (
              <div className={styles.progress} aria-hidden="true">
                <span
                  key={`${selectedLocation.slug}-${isPaused}`}
                  style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                />
              </div>
            )}
        </article>
      </div>
    </section>
  );
}
