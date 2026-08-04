import type { PortableTextBlock } from "@portabletext/types";

import { isSanityConfigured } from "@/sanity/env";
import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import {
  postBySlugQuery,
  postsQuery,
  postSlugsQuery,
} from "@/sanity/lib/queries";

export type BlogPostListItem = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  imageSrc: string | null;
  imageAlt: string;
};

export type BlogPost = BlogPostListItem & {
  body: PortableTextBlock[];
};

type SanityImage = {
  asset?: { _ref?: string };
  alt?: string | null;
} | null;

type SanityPostListDoc = {
  _id: string;
  title: string | null;
  slug: string | null;
  excerpt: string | null;
  publishedAt: string | null;
  mainImage: SanityImage;
};

type SanityPostDoc = SanityPostListDoc & {
  body: PortableTextBlock[] | null;
};

function imageSrc(image: SanityImage, width: number, height: number): string | null {
  if (image?.asset == null) return null;
  return urlForImage(image).width(width).height(height).fit("crop").url();
}

function mapListItem(doc: SanityPostListDoc): BlogPostListItem | null {
  if (!doc.title || !doc.slug || !doc.excerpt || !doc.publishedAt) return null;

  return {
    id: doc._id,
    title: doc.title,
    slug: doc.slug,
    excerpt: doc.excerpt,
    publishedAt: doc.publishedAt,
    imageSrc: imageSrc(doc.mainImage, 1200, 800),
    imageAlt: doc.mainImage?.alt?.trim() || doc.title,
  };
}

export async function getPosts(): Promise<BlogPostListItem[]> {
  if (!isSanityConfigured) return [];

  try {
    const docs = await client.fetch<SanityPostListDoc[]>(postsQuery);
    return docs
      .map(mapListItem)
      .filter((post): post is BlogPostListItem => post !== null);
  } catch {
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!isSanityConfigured || !slug) return null;

  try {
    const doc = await client.fetch<SanityPostDoc | null>(postBySlugQuery, {
      slug,
    });
    if (!doc) return null;

    const base = mapListItem(doc);
    if (!base || !doc.body?.length) return null;

    return {
      ...base,
      body: doc.body,
    };
  } catch {
    return null;
  }
}

export async function getPostSlugs(): Promise<string[]> {
  if (!isSanityConfigured) return [];

  try {
    const docs = await client.fetch<Array<{ slug: string | null }>>(
      postSlugsQuery
    );
    return docs
      .map((doc) => doc.slug)
      .filter((slug): slug is string => Boolean(slug));
  } catch {
    return [];
  }
}

export function formatPostDate(iso: string): string {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}
