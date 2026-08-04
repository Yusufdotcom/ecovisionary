import { defineQuery } from "next-sanity";

export const teamMembersQuery = defineQuery(`
  *[_type == "teamMember"] | order(order asc, firstName asc) {
    _id,
    firstName,
    role,
    bio,
    photo {
      asset,
      alt,
      hotspot,
      crop
    },
    order
  }
`);

export const postsQuery = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    mainImage {
      asset,
      alt,
      hotspot,
      crop
    }
  }
`);

export const postBySlugQuery = defineQuery(`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    mainImage {
      asset,
      alt,
      hotspot,
      crop
    },
    body[] {
      ...,
      _type == "image" => {
        ...,
        asset,
        alt,
        hotspot,
        crop
      }
    }
  }
`);

export const postSlugsQuery = defineQuery(`
  *[_type == "post" && defined(slug.current)]{ "slug": slug.current }
`);

export const gardenGalleryQuery = defineQuery(`
  *[_type == "gardenGalleryImage"] | order(order asc, caption asc) {
    _id,
    alt,
    caption,
    order,
    image {
      asset,
      hotspot,
      crop
    }
  }
`);

export const salePlantsQuery = defineQuery(`
  *[_type == "plant" && type == "sale" && defined(slug.current)] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    price,
    availability,
    type,
    image {
      asset,
      alt,
      hotspot,
      crop
    }
  }
`);

export const sponsorshipTiersQuery = defineQuery(`
  *[_type == "sponsorshipTier" && defined(slug.current)] | order(amount asc) {
    _id,
    name,
    "slug": slug.current,
    amount,
    description,
    recurring
  }
`);
