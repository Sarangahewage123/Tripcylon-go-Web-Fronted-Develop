
import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";

import MainLayout from "../Components/layout/MainLayout";

import DestinationDetailsHero from "../Components/DestinationDetails/DestinationDetailsHero";
import DestinationQuickInfo from "../Components/DestinationDetails/DestinationQuickInfo";
import DestinationOverview from "../Components/DestinationDetails/DestinationOverview";
import DestinationAttractions from "../Components/DestinationDetails/DestinationAttractions";
import DestinationActivities from "../Components/DestinationDetails/DestinationActivities";
import DestinationTravelInfo from "../Components/DestinationDetails/DestinationTravelInfo";
import DestinationTravelTips from "../Components/DestinationDetails/DestinationTravelTips";
import DestinationCTA from "../Components/DestinationDetails/DestinationCTA";
import RelatedDestinations from "../Components/DestinationDetails/RelatedDestinations";

import {
  destinationDetails,
  destinationDetailFallback,
  relatedDestinationIds,
} from "../data/DestinationsDetailes";

import { destinationData } from "../data/Destinations";

function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getDestination(slug) {
  if (destinationDetails[slug]) {
    return destinationDetails[slug];
  }

  const existing = destinationData.find((item) => {
    return (
      slugify(item.name) === slug ||
      String(item.id) === slug
    );
  });

  if (!existing) return null;

  return {
    ...destinationDetailFallback,

    id: slugify(existing.name),
    name: existing.name,
    province: existing.region || existing.province || "Sri Lanka",
    country: existing.country || "Sri Lanka",
    category: existing.category || "Explore Sri Lanka",

    heroDescription:
      existing.description ||
      `Discover the beautiful landscapes, culture and experiences of ${existing.name}, Sri Lanka.`,

    heroImage:
      existing.image || destinationDetailFallback.heroImage,

    overview: {
      ...destinationDetailFallback.overview,
      title: `About ${existing.name}`,
      description:
        existing.description ||
        `Explore the attractions, local culture and scenery of ${existing.name}, Sri Lanka.`,
      image:
        existing.image ||
        destinationDetailFallback.overview.image,
    },

    cta: {
      ...destinationDetailFallback.cta,
      title: `Make ${existing.name} part of your journey`,
      image:
        existing.image || destinationDetailFallback.cta.image,
    },

    travel: {
      ...destinationDetailFallback.travel,
      mapLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${existing.name}, Sri Lanka`
      )}`,
    },
  };
}

export default function DestinationsDetailes() {
  const { destinationId } = useParams();

  const destination = useMemo(
    () => getDestination(destinationId || ""),
    [destinationId]
  );

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("tripcylon-favorites") || "[]"
      );
    } catch {
      return [];
    }
  });

  // Save favorites whenever the list changes.
  useEffect(() => {
    localStorage.setItem(
      "tripcylon-favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const isFavorite = destination
    ? favorites.includes(destination.id)
    : false;

  function handleToggleFavorite() {
    if (!destination) return;

    setFavorites((current) =>
      current.includes(destination.id)
        ? current.filter((id) => id !== destination.id)
        : [...current, destination.id]
    );
  }

  // Find related destinations.
  const relatedDestinations = useMemo(() => {
    if (!destination) return [];

    const preferredIds =
      relatedDestinationIds[destination.id] || [];

    const preferred = preferredIds
      .map((id) => destinationDetails[id])
      .filter(Boolean);

    const preferredIdSet = new Set(
      preferred.map((related) => related.id)
    );

    const remaining = destinationData
      .filter(
        (item) =>
          slugify(item.name) !== destination.id &&
          !preferredIdSet.has(slugify(item.name))
      )
      .map((item) => ({
        id: slugify(item.name),
        name: item.name,
        province: item.region || item.province || "Sri Lanka",
        heroImage:
          item.image || destinationDetailFallback.heroImage,
      }));

    return [...preferred, ...remaining].slice(0, 4);
  }, [destination]);

  // Destination not found page.
  if (!destination) {
    return (
      <MainLayout>
        <section className="mx-auto flex min-h-[55vh] max-w-7xl flex-col items-center justify-center px-5 text-center">
          <h1 className="font-serif text-3xl font-bold text-emerald-950">
            Destination not found
          </h1>

          <p className="mt-3 text-sm text-gray-600">
            This destination may have been removed or the URL may be incorrect.
          </p>

          <Link
            to="/destinations"
            className="mt-6 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Explore Destinations
          </Link>
        </section>
      </MainLayout>
    );
  }

  // Destination details page.
  return (
    <MainLayout>
      <DestinationDetailsHero
        key={destination.id}
        destination={destination}
        isFavorite={isFavorite}
        onToggleFavorite={handleToggleFavorite}
      />

      <div className="mx-auto max-w-7xl space-y-8 px-5 py-6 lg:px-8">
        <DestinationQuickInfo items={destination.quickInfo} />

        <DestinationOverview overview={destination.overview} />

        <div className="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <DestinationAttractions
            attractions={destination.attractions}
          />

          <DestinationActivities
            activities={destination.activities}
          />
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_1fr]">
          <DestinationTravelInfo
            travel={destination.travel}
            destination={destination}
          />

          <DestinationTravelTips tips={destination.tips} />
        </div>

        <DestinationCTA
          destination={destination}
          isFavorite={isFavorite}
          onToggleFavorite={handleToggleFavorite}
        />

        <RelatedDestinations destinations={relatedDestinations} />
      </div>
    </MainLayout>
  );
}
