import {
  gardenGallery as fallbackGallery,
  type GardenGalleryItem,
} from "@/data/garden";
import { isSanityConfigured } from "@/sanity/env";
import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import { gardenGalleryQuery } from "@/sanity/lib/queries";

type SanityGalleryDoc = {
  _id: string;
  alt: string | null;
  caption: string | null;
  image: {
    asset?: { _ref?: string };
  } | null;
  order?: number | null;
};

function mapGalleryItem(doc: SanityGalleryDoc): GardenGalleryItem | null {
  if (!doc.alt || !doc.caption || doc.image?.asset == null) return null;

  return {
    id: doc._id,
    src: urlForImage(doc.image).width(1200).height(900).fit("crop").url(),
    alt: doc.alt,
    caption: doc.caption,
  };
}

/** Fetch garden gallery images from Sanity; fall back to local placeholders if empty. */
export async function getGardenGallery(): Promise<GardenGalleryItem[]> {
  if (!isSanityConfigured) {
    return fallbackGallery;
  }

  try {
    const docs = await client.fetch<SanityGalleryDoc[]>(gardenGalleryQuery);
    const items = docs
      .map(mapGalleryItem)
      .filter((item): item is GardenGalleryItem => item !== null);

    return items.length > 0 ? items : fallbackGallery;
  } catch {
    return fallbackGallery;
  }
}
