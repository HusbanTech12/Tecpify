import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/site/CtaBand";
import { InnerPage } from "@/components/site/InnerPage";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Selected live websites and digital projects built by Tecpify.",
};

export default function PortfolioPage() {
  return (
    <InnerPage current="portfolio">
      <section className="inner-section page-start">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Selected projects</p>
            <h1 className="h2">
              Live sites, <span className="gold-text">ready to explore.</span>
            </h1>
            <p className="section-sub">
              These are live website projects. Results and private client metrics
              are shared only when a client has approved them.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.slug}>
                <div className="project-media">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 899px) 92vw, 420px"
                  />
                </div>
                <div className="project-body">
                  <div className="work-meta">
                    <span className="work-cat">{project.category}</span>
                    <span className="work-demo">Live Site</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="modal-scope">
                    {project.scope.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    <a
                      className="btn btn-primary"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit Live Site
                    </a>
                    <a className="btn btn-ghost" href="/contact">
                      Build Something Like This
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lead="Want a website" accent="like these?" />
    </InnerPage>
  );
}
