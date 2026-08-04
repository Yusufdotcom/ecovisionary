import Link from "next/link";

import { PostCard } from "@/components/blog/PostCard";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { BlogPostListItem } from "@/sanity/lib/posts";
import { cn } from "@/lib/utils";

type PostListProps = {
  posts: BlogPostListItem[];
};

export function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return (
      <Section aria-labelledby="blog-empty-heading">
        <Container className="max-w-xl text-center">
          <h2
            id="blog-empty-heading"
            className="font-heading text-2xl font-semibold tracking-tight"
          >
            Stories growing soon
          </h2>
          <p className="mt-3 text-muted-foreground">
            Blog posts from the garden will appear here once they&apos;re
            published in Sanity Studio.
          </p>
          <Link
            href="/garden"
            className={cn(buttonVariants({ variant: "outline" }), "mt-6")}
          >
            Visit the garden
          </Link>
        </Container>
      </Section>
    );
  }

  return (
    <Section aria-labelledby="blog-posts-heading">
      <Container>
        <h2 id="blog-posts-heading" className="sr-only">
          Blog posts
        </h2>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.id}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
