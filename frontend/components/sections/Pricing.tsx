"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const tiers = [
    {
      name: "Free",
      price: { monthly: 0, annual: 0 },
      description: "Perfect for getting started",
      features: [
        "Basic note-taking",
        "Up to 100 blocks",
        "Mobile app access",
        "Community support",
      ],
      cta: "Start Free",
      popular: false,
    },
    {
      name: "Pro",
      price: { monthly: 12, annual: 10 },
      description: "For serious life optimizers",
      features: [
        "Unlimited blocks",
        "AI Brain features",
        "Knowledge graph",
        "All integrations",
        "Priority support",
        "Advanced analytics",
      ],
      cta: "Start Pro",
      popular: true,
    },
    {
      name: "Enterprise",
      price: { monthly: null, annual: null },
      description: "For teams and organizations",
      features: [
        "Everything in Pro",
        "Team collaboration",
        "Custom integrations",
        "Dedicated support",
        "SLA guarantee",
        "On-premise option",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-2xl text-white/90 mb-8 font-medium">
            Choose the perfect plan for your needs
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 glass p-2 rounded-full">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full transition-all font-medium ${
                !isAnnual
                  ? "bg-primary-500 text-white"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full transition-all font-medium ${
                isAnnual
                  ? "bg-primary-500 text-white"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Annual
              <span className="ml-2 text-xs text-primary-300">Save 20%</span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative glass p-8 rounded-2xl ${
                tier.popular
                  ? "border-2 border-primary-500 glass-strong"
                  : "hover:glass-strong"
              } transition-all`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-500 text-white text-sm px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <p className="text-lg text-white/80 mb-6">{tier.description}</p>

              <div className="mb-6">
                {tier.price.monthly !== null ? (
                  <>
                    <span className="text-5xl font-bold gradient-text">
                      ${isAnnual ? tier.price.annual : tier.price.monthly}
                    </span>
                    <span className="text-white/70 text-lg font-medium">/month</span>
                    {isAnnual && (
                      <p className="text-base text-white/60 mt-1 font-medium">
                        Billed annually
                      </p>
                    )}
                  </>
                ) : (
                  <span className="text-5xl font-bold gradient-text">
                    Custom
                  </span>
                )}
              </div>

              <Button
                className={`w-full mb-6 ${
                  tier.popular ? "glow-primary" : ""
                }`}
                variant={tier.popular ? "default" : "outline"}
              >
                {tier.cta}
              </Button>

              <ul className="space-y-3">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
