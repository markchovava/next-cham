
import { Suspense } from "react";
import { notFound } from "next/navigation";

import Header from "@/_components/headers/Header";
import SolutionViewSection from "@/_components/sections/SolutionViewSection";
import { SOLUTIONSDATA } from "@/_data/SOLUTIONSDATA";

interface Props {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return SOLUTIONSDATA.map((solution) => ({
        slug: solution.slug,
    }));
}

async function SolutionPageContent({ params }: Props) {
    const { slug } = await params;

    const solution = SOLUTIONSDATA.find(
        (s) => s.slug === slug
    );

    if (!solution) {
        notFound();
    }

    return <SolutionViewSection data={solution} />;
}

export default function Page({ params }: Props) {
    return (
        <>
            <Header />

            <Suspense
                fallback={
                    <div className="fab-wrap">
                        Loading solution...
                    </div>
                }
            >
                <SolutionPageContent params={params} />
            </Suspense>
        </>
    );
}
