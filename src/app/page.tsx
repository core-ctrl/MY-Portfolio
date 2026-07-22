'use client'

import { useEffect } from 'react'

import ScrollProgress from '@/components/layout/ScrollProgress'
import Navbar from '@/components/layout/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import VideoSection from '@/components/sections/VideoSection'
import SkillsSection from '@/components/sections/SkillsSection'
import AchievementsSection from '@/components/sections/AchievementsSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/layout/Footer'
import Journal from "@/components/sections/Journal";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  useEffect(() => {
    const update = () => {
      const st = window.scrollY
      const dh = document.documentElement.scrollHeight - window.innerHeight
      document.documentElement.style.setProperty(
        '--scroll-progress',
        String(dh > 0 ? st / dh : 0)
      )
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <>
      {/* Procedural grain overlay */}
      <div className="grain-overlay" aria-hidden />


      <ScrollProgress />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <VideoSection limit={5} />
        <SkillsSection />
        <Journal />
        <div className="flex justify-center pb-8">
          <Link
            href="/journal"
            className="inline-flex items-center gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-6 py-4 text-cyan-400 hover:bg-cyan-500/20 transition-all duration-300 text-[11px] font-mono tracking-[0.2em] uppercase"
          >
            View Full Journal
            <ArrowRight size={16} />
          </Link>
        </div>
        <AchievementsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  )
}
