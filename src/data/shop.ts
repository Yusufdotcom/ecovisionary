import type { ShopPlant } from "@/sanity/lib/plants";

const snakePlantDescription =
  "Healthy snake plant (Sansevieria), grown in our greenhouse — ready for an office desk or to plant out in the garden. Low-water, upright leaves, easy to care for.";

/** Local shop catalog when Sanity has no sale plants yet. */
export const localSalePlants: ShopPlant[] = Array.from({ length: 10 }, (_, index) => {
  const n = index + 1;
  const deskShot = n % 2 === 1;

  return {
    id: `local-snake-plant-${n}`,
    name: `Snake plant #${n}`,
    slug: `snake-plant-${n}`,
    description: snakePlantDescription,
    price: 15,
    availability: "limited",
    imageSrc: deskShot
      ? "/images/shop/snake-plant-desk.jpg"
      : "/images/shop/snake-plant-ready.jpg",
    imageAlt: deskShot
      ? "Snake plant in a pot, ready for an office desk"
      : "Tall snake plant ready to pick up from the garden",
    stock: 1,
  };
});
