import type { Metadata } from "next";

import { BlogHero } from "@/components/blog/BlogHero";
import { PostList } from "@/components/blog/PostList";
import { getPosts } from "@/sanity/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Stories from the EcoVisionary garden and greenhouse — planting days, climate learning, and community updates.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <main>
      <BlogHero />
      <div id="posts" className="scroll-mt-24">
        <PostList posts={posts} />
      </div>
    </main>
  );
}
