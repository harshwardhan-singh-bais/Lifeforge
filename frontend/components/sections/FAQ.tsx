"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      question: "What makes LifeForge different from Notion or Obsidian?",
      answer:
        "LifeForge combines the best of both worlds - Notion's databases and Obsidian's knowledge graphs - plus AI-powered insights, gamification, and life management features in one unified platform.",
    },
    {
      question: "How does the AI Brain work?",
      answer:
        "Our AI analyzes your notes, habits, and goals to provide personalized insights, suggestions, and predictions. It learns from your patterns to help you make better decisions and stay on track.",
    },
    {
      question: "Can I import my existing notes from other apps?",
      answer:
        "Yes! We support imports from Notion, Obsidian, Evernote, OneNote, and plain markdown files. Your data remains yours and can be exported anytime.",
    },
    {
      question: "Is my data secure and private?",
      answer:
        "Absolutely. We use end-to-end encryption, and your data is stored securely on our servers. You can also choose local-only mode for maximum privacy. We never sell your data.",
    },
    {
      question: "What platforms are supported?",
      answer:
        "LifeForge works on Windows, Mac, Linux, iOS, Android, and web browsers. All your data syncs seamlessly across devices.",
    },
    {
      question: "Can I use LifeForge offline?",
      answer:
        "Yes! Desktop and mobile apps work fully offline. Changes sync automatically when you reconnect to the internet.",
    },
    {
      question: "What kind of integrations are available?",
      answer:
        "We integrate with Google Calendar, Todoist, Spotify, GitHub, Slack, Discord, and many more. Plus, our API lets you build custom integrations.",
    },
    {
      question: "Is there a free trial?",
      answer:
        "The Free plan is available forever with core features. You can upgrade to Pro anytime to unlock AI features, unlimited storage, and advanced analytics.",
    },
  ];

  return (
    <section id="faq" className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-2xl text-white/90 font-medium">
            Everything you need to know about LifeForge
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong p-6 md:p-8 rounded-2xl"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-primary-500/10 pb-4"
              >
                <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary-400 transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-lg text-white/80 pt-2 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
