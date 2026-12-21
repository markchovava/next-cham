import { notFound } from "next/navigation";
import Reveal from "@/_components/effects/Reveal";
import Header from "@/_components/headers/Header";
import { NewsInterface } from "@/_entity/NewsEntity";
import { NEWSDATA } from "@/_data/NEWSDATA";
import Link from "next/link";



interface Props {
  params: Promise<{ slug: string }>;
}

// Uses the same DesignVisual blueprint markup and class system as page.tsx.
function ArticleImagePlaceholder({ article }: { article: NewsInterface }) {
  return (
    <div
      className="fabrication-visual design-visual design-hero news-detail-feature-visual"
      role="img"
      aria-label={article.visualLabel}
    >
      <div className="design-blueprint">
        <span className="blueprint-line line-one" />
        <span className="blueprint-line line-two" />
        <span className="blueprint-ring ring-one" />
        <span className="blueprint-ring ring-two" />
        <span className="blueprint-axis axis-one" />
        <span className="blueprint-axis axis-two" />
        <span className="blueprint-block block-one" />
        <span className="blueprint-block block-two" />
      </div>
      <div className="visual-caption">
        <span>CHARMTEQ / {article.visualCode}</span>
        <strong>{article.visualLabel}</strong>
        <small>IMAGE PLACEHOLDER · REPLACE WITH ARTICLE FEATURE IMAGE</small>
      </div>
      <span className="visual-corner">{article.category}</span>
    </div>
  );
}


export default async function Page({ params }: Props) {
  const { slug } = await params;
  const article = NEWSDATA.find((i) => i.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="news-detail-page">
        <article className="news-detail-wrap fab-wrap">
          <div className="news-detail-breadcrumb">
            <Link href="/">HOME</Link>
            <span>/</span>
            <Link href="/news">NEWS</Link>
            <span>/</span>
            <span>DETAIL</span>
          </div>

          <Reveal className="news-detail-heading">
            <h1>{article.title}</h1>
            <div className="news-detail-meta">
              <span>
                CATEGORY: <strong>{article.category}</strong>
              </span>
              <span>
                DATE: <strong>{article.date.toUpperCase()}</strong>
              </span>
              <span>{article.readTime}</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ArticleImagePlaceholder article={article} />
          </Reveal>

          <div className="news-detail-content">
            <Reveal>
              <p className="text-2xl mb-3">{article.desc}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="text-sm font-light leading-relaxed text-gray-300 space-y-4">
                {article.content}
              </div>
            </Reveal>
          </div>
        </article>
      </main>
    </>
  );
}