import { localSalePlants } from "@/data/shop";
import { isSanityConfigured } from "@/sanity/env";
import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import { salePlantsQuery } from "@/sanity/lib/queries";

export type PlantAvailability = "inStock" | "limited" | "soldOut";

export type ShopPlant = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  availability: PlantAvailability;
  imageSrc: string | null;
  imageAlt: string;
  /** Optional units left — shown on the card when set. */
  stock?: number;
};

type SanityPlantDoc = {
  _id: string;
  name: string | null;
  slug: string | null;
  description: string | null;
  price: number | null;
  availability: string | null;
  image: {
    asset?: { _ref?: string };
    alt?: string | null;
  } | null;
};

function mapAvailability(value: string | null): PlantAvailability {
  if (value === "limited" || value === "soldOut" || value === "inStock") {
    return value;
  }
  return "inStock";
}

function mapPlant(doc: SanityPlantDoc): ShopPlant | null {
  if (
    !doc.name ||
    !doc.slug ||
    !doc.description ||
    typeof doc.price !== "number" ||
    !(doc.price > 0)
  ) {
    return null;
  }

  const imageSrc =
    doc.image?.asset != null
      ? urlForImage(doc.image).width(900).height(900).fit("crop").url()
      : null;

  return {
    id: doc._id,
    name: doc.name,
    slug: doc.slug,
    description: doc.description,
    price: doc.price,
    availability: mapAvailability(doc.availability),
    imageSrc,
    imageAlt: doc.image?.alt?.trim() || doc.name,
  };
}

export async function getSalePlants(): Promise<ShopPlant[]> {
  if (!isSanityConfigured) {
    return localSalePlants;
  }

  try {
    const docs = await client.fetch<SanityPlantDoc[]>(salePlantsQuery);
    const plants = docs
      .map(mapPlant)
      .filter((plant): plant is ShopPlant => plant !== null);

    return plants.length > 0 ? plants : localSalePlants;
  } catch {
    return localSalePlants;
  }
}

export function formatPrice(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}
