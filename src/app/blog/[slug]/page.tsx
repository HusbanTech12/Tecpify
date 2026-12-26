import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerPage } from "@/components/site/InnerPage";
import { blogPosts, getBlogPost } from "@/lib/blog";

type BlogParams = { slug: string };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<BlogParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Article" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<BlogParams>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <InnerPage current="blog">
      <article>
        <div className="article-hero">
          <Image src={post.image} alt={post.imageAlt} fill preload sizes="100vw" />
          <div className="article-hero-shade" aria-hidden="true"></div>
        </div>
        <div className="container article-wrap">
          <p className="kicker">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="sample-note">Sample article</p>
          {post.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="page-hero-ctas">
            <Link className="btn btn-primary" href="/contact">
              Discuss This Topic
            </Link>
            <Link className="btn btn-ghost" href="/blog">
              Back to Blog
            </Link>
          </div>
        </div>
      </article>
    </InnerPage>
  );
}
