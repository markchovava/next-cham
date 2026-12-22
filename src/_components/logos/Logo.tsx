"use client"
import { APPDATA } from '@/_data/APPDATA'
import Image from 'next/image'
import Link from 'next/link'


export default function Logo() {
    return (
        <Link href="/"
            className="flex bg-white"
            aria-label={APPDATA.name}>
            <Image
                src={APPDATA.image}
                alt={APPDATA.name}
                width={162}
                height={76} />
        </Link>
    )
}
