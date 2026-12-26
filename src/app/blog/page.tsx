import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/site/CtaBand";
import { InnerPage } from "@/components/site/InnerPage";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Sample articles from Tecpify on websites, search, video, and digital growth.",
};

export default function BlogPage() {
  return (
    <InnerPage current="blog">
      <section className="inner-section page-start">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Journal</p>
            <h1 className="h2">
              Notes from the <span className="gold-text">studio.</span>
            </h1>
            <p className="section-sub">
              These posts are sample content for layout. They are not published
              client stories or verified case studies.
            </p>
          </div>
          <div className="blog-page-grid">
            {blogPosts.map((post) => (
              <article className="blog-card" key={post.slug}>
                <Link className="blog-media" href={`/blog/${post.slug}`}>
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 899px) 92vw, 30vw"
                  />
                </Link>
                <div className="blog-info">
                  <div className="blog-meta">
                    <span className="work-cat">{post.category}</span>
                    <span className="work-demo">Sample</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <Link className="work-link blog-link" href={`/blog/${post.slug}`}>
                    Read Article
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lead="Have a topic" accent="worth discussing?" />
    </InnerPage>
  );
}
