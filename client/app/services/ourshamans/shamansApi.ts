// getShamans.ts - Functions for fetching and managing shaman data

import shamansProfile from "@/app/ourshamans/shamans.json";
import { ShamanProfile } from "./types";

/**
 * Returns all shaman profiles
 */
export const getAllShamans = (): ShamanProfile[] => {
  return shamansProfile;
};

/**
 * Generates SEO schema markup for shamans
 */
export const getShamansSchemaMarkup = () => {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "The Shamanic Path - Wisdom Keepers",
    description: "Traditional healers and spiritual guides offering ancient wisdom and healing practices.",
    provider: shamansProfile.map((shaman) => ({
      "@type": "Person",
      name: shaman.name,
      description: shaman.tagline,
      image: `/images/ourshamans/profiles/${shaman.profileImage}`,
    })),
  };
};