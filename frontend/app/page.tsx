"use client";

import { Button } from "@/components/ui/button";
import { TerminalButton } from "@/components/ui/terminal-button";
import { TerminalText } from "@/components/ui/terminal-text";
import DecryptedText from "@/components/ui/DecryptedText";
import TerminalBoot from "@/components/effects/TerminalBoot";
import SplashCursor from "@/components/effects/SplashCursor";
import NeuralNetworkBackground from "@/components/effects/NeuralNetworkBackground";
import Navbar from "@/components/layout/Navbar";
import LogoMarquee from "@/components/sections/LogoMarquee";
import FeaturesGrid from "@/components/sections/FeaturesGrid";
import SystemsExplained from "@/components/sections/SystemsExplained";
import Timeline from "@/components/sections/Timeline";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";
import Footer from "@/components/layout/Footer";
import LatestFeatures from "@/components/sections/LatestFeatures";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Terminal Boot Sequence */}
      <TerminalBoot />
      
      {/* Neural Network Background */}
      <NeuralNetworkBackground />
      
      {/* Splash Cursor Effect */}
      <SplashCursor />
      
      {/* Navbar */}
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="font-mono text-sm text-primary/60 mb-4">
            <TerminalText text="$ init lifeforge.os" speed={50} />
          </div>
          <h1 className="text-6xl md:text-8xl font-bold gradient-text">
            LifeForge
          </h1>
          <p className="text-2xl md:text-3xl text-white/90 max-w-2xl mx-auto font-mono font-medium">
            <TerminalText 
              text="> Your Life Operating System. Notion + Obsidian + Solo Leveling. Build your second brain, track your entire life, level up with AI." 
              delay={1000}
              speed={20}
            />
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <TerminalButton size="xl" onClick={() => router.push('/home')}>
              INITIALIZE SYSTEM
            </TerminalButton>
            <Button 
              size="xl" 
              variant="outline" 
              className="font-mono font-semibold border-primary/40 hover:border-primary/60"
              onClick={() => setShowModal(true)}
            >
              > Download Desktop App
            </Button>
          </div>
          <div className="font-mono text-xs text-primary/40 mt-8">
            System Status: <span className="text-primary">OPTIMAL</span>
          </div>
        </div>
      </section>

      {/* Logo Marquee */}
      <LogoMarquee />

      {/* Features Grid */}
      <FeaturesGrid />

      {/* Latest Features */}
      <LatestFeatures />

      {/* Systems Explained */}
      <SystemsExplained />
      
      {/* Timeline */}
      <Timeline />

      {/* Testimonials */}
      <Testimonials />

      {/* Pricing */}
      <Pricing />

      {/* FAQ */}
      <FAQ />

      {/* Final CTA */}
      <CTABanner />

      {/* Footer */}
      <Footer />

      {/* Coming Soon Modal */}
      {showModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div 
            className="glass-strong p-8 rounded-lg max-w-md w-full space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold gradient-text">Desktop App Coming Soon</h2>
            <p className="text-white/80 text-lg">
              We're working hard on the desktop app. Join the waitlist to be notified when it launches!
            </p>
            <Button 
              className="w-full" 
              onClick={() => setShowModal(false)}
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}
