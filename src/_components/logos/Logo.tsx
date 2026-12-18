"use client"
import Image from 'next/image'
import Link from 'next/link'


export default function Logo() {
    return (
        <Link href="/"
            className="brand"
            aria-label="CHARMTEQ Engineering home">
            <Image
                src="/images/logo.jpg"
                alt="CHARMTEQ Engineering"
                width={162}
                height={76} />
        </Link>
    )
}
