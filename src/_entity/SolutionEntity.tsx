export interface SolutionInterface {
    id: number;
    slug: string;
    no: string;
    href: string;
    short: string;
    desc: string;
    tag: string;
    visual: string;
    video: string;
    image: string;
    breadcrumb: string[];
    title: string;
    overview: {
        headline: string;
        description: string;
    };
    capabilities: {
        title: string;
        description: string;
    }[];
    items: {
        title: string;
        description: string;
        image: string;
        cta: string;
    }[];
}