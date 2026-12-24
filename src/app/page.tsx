'use client'

import { useEffect } from 'react'

import Navbar from '@/components/layout/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import SkillsSection from '@/components/sections/SkillsSection'
import AboutSection from '@/components/sections/AboutSection'
import VideoSection from '@/components/sections/VideoSection'
import AchievementsSection from '@/components/sections/AchievementsSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/layout/Footer'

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
      <div className="grain-overlay" aria-hidden />
      <Navbar />

      <main>
        {/* 1. Hero / Introduction */}
        <HeroSection />
        {/* 2. About Me */}
        <AboutSection />
        {/* 3. Featured Projects — THE ORBIT leads with linked tree */}
        <ProjectsSection />
        {/* 4. Technical Expertise / Consolidated Actual Stack */}
        <SkillsSection />
        {/* 5. Creative Work — Content Creation & Video Editing */}
        <VideoSection limit={5} />
        {/* 6. Other Interests — Powerlifting */}
        <AchievementsSection />
        {/* 7. Contact / Social Links */}
        <ContactSection />
      </main>

      <Footer />
    </>
  )
}
