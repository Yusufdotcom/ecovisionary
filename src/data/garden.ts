export type GardenGalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

/** Local gallery / Sanity fallback — snake plants, flowers, and indoor trees. */
export const gardenGallery: GardenGalleryItem[] = [
  {
    id: "snake-plant",
    src: "/images/garden/snake-plant.jpg",
    alt: "Tall snake plant with upright patterned leaves",
    caption: "Snake plant",
  },
  {
    id: "snake-plant-pot",
    src: "/images/garden/snake-plant-pot.jpg",
    alt: "Snake plant growing in a pot indoors",
    caption: "Snake plant in a pot",
  },
  {
    id: "flowers",
    src: "/images/garden/flowers.jpg",
    alt: "Bright yellow flowers in bloom",
    caption: "Garden flowers",
  },
  {
    id: "flowers-garden",
    src: "/images/garden/flowers-garden.jpg",
    alt: "Colorful flowers growing outdoors",
    caption: "Flower bed",
  },
  {
    id: "indoor-tree",
    src: "/images/garden/indoor-tree.jpg",
    alt: "Lush indoor tree with broad green leaves",
    caption: "Indoor tree",
  },
  {
    id: "indoor-fiddle",
    src: "/images/garden/indoor-fiddle.jpg",
    alt: "Fiddle-leaf fig tree in a bright indoor space",
    caption: "Indoor fiddle-leaf",
  },
  {
    id: "greenhouse",
    src: "/images/garden/greenhouse.jpg",
    alt: "Rows of plants growing in a greenhouse",
    caption: "Inside the greenhouse",
  },
  {
    id: "seedlings",
    src: "/images/garden/seedlings.jpg",
    alt: "Seedlings sprouting in garden soil",
    caption: "New seedlings",
  },
];
