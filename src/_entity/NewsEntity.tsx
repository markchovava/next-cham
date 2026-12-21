import { ReactNode } from "react"

export interface NewsInterface {
    id: number
    slug: string
    category: string
    readTime: string
    title: string
    date: string
    visualType: string
    visualLabel: string
    visualCode: string
    desc: string
    content: ReactNode
}


export const NewsEntity: NewsInterface = {
    id: 0,
    slug: '',
    category: '',
    readTime: '',
    title: '',
    date: '',
    visualType: '',
    visualLabel: '',
    visualCode: '',
    desc: '',
    content: <></>,
}