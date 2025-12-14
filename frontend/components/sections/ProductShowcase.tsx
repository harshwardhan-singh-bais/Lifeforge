"use client";

import { motion } from "framer-motion";
import { Monitor, Smartphone } from "lucide-react";

export default function ProductShowcase() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-4">
            Beautiful. Powerful. Yours.
          </h2>
          <p className="text-2xl text-white/90 max-w-2xl mx-auto font-medium">
            Experience LifeForge on every device. Desktop, web, and mobile.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Desktop Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group perspective"
          >
            <div className="glass p-4 rounded-2xl transform transition-transform duration-500 hover:rotate-y-2">
              <div className="aspect-video bg-gradient-to-br from-primary-900/20 to-black border border-primary-500/20 rounded-lg flex items-center justify-center overflow-hidden relative">
                {/* Mockup content */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent" />
                <Monitor className="w-16 h-16 text-primary-400/30 absolute" />
                
                {/* Simulated UI */}
                <div className="absolute top-2 left-2 right-2 bottom-2 border border-primary-500/10 rounded">
                  <div className="h-8 bg-primary-500/5 border-b border-primary-500/10 flex items-center px-3 gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-500/50" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                    <div className="w-2 h-2 rounded-full bg-green-500/50" />
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="h-3 bg-primary-500/10 rounded w-1/3" />
                    <div className="h-2 bg-primary-500/5 rounded w-2/3" />
                    <div className="h-2 bg-primary-500/5 rounded w-1/2" />
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-xl font-semibold mb-2">Desktop App</h3>
                <p className="text-base text-white/80">
                  Full-featured experience for deep work
                </p>
              </div>
            </div>
          </motion.div>

          {/* Mobile Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group flex justify-center items-center"
          >
            <div className="glass p-6 rounded-3xl transform transition-transform duration-500 hover:scale-105">
              <div className="w-64 aspect-[9/19] bg-gradient-to-br from-primary-900/20 to-black border border-primary-500/20 rounded-[2.5rem] flex items-center justify-center overflow-hidden relative">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-3xl z-10" />
                
                {/* Mockup content */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent" />
                <Smartphone className="w-12 h-12 text-primary-400/30 absolute" />
                
                {/* Simulated UI */}
                <div className="absolute top-8 left-2 right-2 bottom-2 border border-primary-500/10 rounded-2xl">
                  <div className="p-3 space-y-2">
                    <div className="h-2 bg-primary-500/10 rounded w-1/2" />
                    <div className="h-1.5 bg-primary-500/5 rounded w-3/4" />
                    <div className="h-1.5 bg-primary-500/5 rounded w-2/3" />
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-xl font-semibold mb-2">Mobile App</h3>
                <p className="text-base text-white/80">
                  Your life, on the go
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
