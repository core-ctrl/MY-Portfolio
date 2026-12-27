import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Journal from '@/components/sections/Journal'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Journal',
    description: 'Stories, thoughts, technical walkthroughs, and experiments by Parupalli Sai Harshitha.',
    alternates: {
        canonical: '/journal',
    },
    openGraph: {
        title: 'Journal | Sai Harshitha',
        description: 'Stories, thoughts, technical walkthroughs, and experiments by Parupalli Sai Harshitha.',
        url: '/journal',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Journal | Sai Harshitha',
        description: 'Stories, thoughts, technical walkthroughs, and experiments by Parupalli Sai Harshitha.',
    },
}

export default function JournalPage() {
    return (
        <>
            <div className="grain-overlay" aria-hidden />

            <main className="min-h-screen bg-[var(--black)] pt-24 pb-12 relative">
                <div className="max-w-screen-xl mx-auto px-6 mb-8 mt-8">
                    <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-mono tracking-widest text-[var(--gold)] uppercase hover:text-[var(--cream)] transition-colors">
                        <ArrowLeft size={14} /> Back to Origin
                    </Link>
                </div>

                <Journal />
            </main>

            <Footer />
        </>
    )
}

