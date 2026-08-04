import type { SchemaTypeDefinition } from "sanity";

import { gardenGalleryImage } from "./gardenGalleryImage";
import { plant } from "./plant";
import { post } from "./post";
import { sponsorshipTier } from "./sponsorshipTier";
import { teamMember } from "./teamMember";

export const schemaTypes: SchemaTypeDefinition[] = [
  plant,
  post,
  sponsorshipTier,
  teamMember,
  gardenGalleryImage,
];

