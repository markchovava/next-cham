
import { Suspense } from "react";
import { notFound } from "next/navigation";

import Header from "@/_components/headers/Header";
import { NEWSDATA } from "@/_data/NEWSDATA";
import NewsViewSection from "@/_components/sections/NewsViewSection";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return NEWSDATA.map((article) => ({
    slug: article.slug,
  }));
}

async function NewsPageContent({ params }: Props) {
  const { slug } = await params;

  const article = NEWSDATA.find(
    (item) => item.slug === slug
  );

  if (!article) {
    notFound();
  }

  return <NewsViewSection data={article} />;
}

export default function Page({ params }: Props) {
  return (
    <>
      <Header />

      <Suspense
        fallback={
          <div className="fab-wrap">
            Loading article...
          </div>
        }
      >
        <NewsPageContent params={params} />
      </Suspense>
    </>
  );
}
