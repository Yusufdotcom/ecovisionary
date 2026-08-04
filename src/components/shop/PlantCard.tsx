import Image from "next/image";

import { BuyButton } from "@/components/shop/BuyButton";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatPrice, type ShopPlant } from "@/sanity/lib/plants";

type PlantCardProps = {
  plant: ShopPlant;
};

function availabilityLabel(plant: ShopPlant): string {
  if (plant.availability === "soldOut") return "Sold out";
  if (typeof plant.stock === "number") {
    return plant.stock === 1 ? "1 available" : `${plant.stock} available`;
  }
  switch (plant.availability) {
    case "limited":
      return "Limited";
    default:
      return "In stock";
  }
}

export function PlantCard({ plant }: PlantCardProps) {
  return (
    <Card className="h-full">
      <div className="relative aspect-square bg-muted">
        {plant.imageSrc ? (
          <Image
            src={plant.imageSrc}
            alt={plant.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-forest-200 to-forest-100" />
        )}
      </div>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="min-w-0 font-heading text-xl text-balance break-words">
            {plant.name}
          </CardTitle>
          <p className="shrink-0 font-medium text-primary">
            {formatPrice(plant.price)}
          </p>
        </div>
        <CardDescription>{availabilityLabel(plant)}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {plant.description}
        </p>
      </CardContent>
      <CardFooter>
        <BuyButton plant={plant} />
      </CardFooter>
    </Card>
  );
}
