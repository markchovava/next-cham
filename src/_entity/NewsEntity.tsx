import { ReactNode } from "react"

export interface NewsInterface {
    id: number
    slug: string
    image: string
    imageFile: File | null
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
    image: '',
    imageFile: null,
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