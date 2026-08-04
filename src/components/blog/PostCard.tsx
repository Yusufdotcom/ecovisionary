import Image from "next/image";
import Link from "next/link";

import type { BlogPostListItem } from "@/sanity/lib/posts";
import { formatPostDate } from "@/sanity/lib/posts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type PostCardProps = {
  post: BlogPostListItem;
};

export function PostCard({ post }: PostCardProps) {
  return (
    <Card className="h-full transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={`/blog/${post.slug}`}
        className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <div className="relative aspect-[16/10] bg-muted">
          {post.imageSrc ? (
            <Image
              src={post.imageSrc}
              alt={post.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-forest-200 to-forest-100" />
          )}
        </div>
        <CardHeader>
          <CardDescription>{formatPostDate(post.publishedAt)}</CardDescription>
          <CardTitle className="font-heading text-xl leading-snug">
            {post.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="mt-auto">
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </CardContent>
      </Link>
    </Card>
  );
}
