import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15 },
  }),
};

export default function Ventures() {
  return (
    <>
      <Helmet>
          <title>SoulMatch AI | David Townshend — Co-Founded Venture</title>
        <meta
          name="description"
          content="David Townshend co-founded SoulMatch AI, a platform focused on meaningful human connection, values, and purpose."
        />
      </Helmet>

      {/* Hero */}
      <section className="pt-24 pb-20 px-4 relative overflow-hidden border-b border-border/30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/20 via-background to-background pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-cyan-900/10 via-transparent to-transparent pointer-events-none" />

        <div className="container mx-auto max-w-5xl relative z-10 text-center">
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400 mb-4"
          >
            Co-Founded Ventures
          </motion.p>
          <motion.h1
            initial="hidden"
            animate="visible"
            custom={1}
            variants={fadeUp}
            className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6"
          >
            Building at the{" "}
            <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-primary bg-clip-text text-transparent">
              Frontier of AI
            </span>
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeUp}
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Beyond music and media, David Townshend is building SoulMatch AI at the intersection
            of human connection, values, and purpose. One platform. One mission: use technology
            to bring people closer to the people and opportunities that matter.
          </motion.p>
        </div>
      </section>

      {/* SoulMatch AI */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400 mb-4">Venture 01</p>
              <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-6">
                Soul<span className="text-violet-400">Match</span> AI
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                SoulMatch AI is a next-generation compatibility platform that uses artificial
                intelligence to facilitate deep, meaningful human connections — going beyond
                surface-level matching to understand values, energy, and purpose alignment.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Where conventional platforms optimize for engagement, SoulMatch AI optimizes
                for resonance. By combining behavioral data, values mapping, and AI-driven
                compatibility modeling, the platform helps people find their people — whether
                for relationships, partnerships, community, or collaboration.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {["AI Compatibility", "Values Matching", "Human Connection", "Community Building"].map(tag => (
                  <span key={tag} className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-violet-900/30 border border-violet-500/30 text-violet-300">
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="https://soulmatchai.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-violet-600 hover:bg-violet-500 text-white font-bold uppercase tracking-wider text-sm transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Visit SoulMatch AI
              </a>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-violet-900/30 to-transparent blur-3xl rounded-full pointer-events-none" />
              <div className="relative border border-violet-500/20 bg-card p-10 space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-violet-900/40 border border-violet-500/30 flex items-center justify-center mb-6">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 text-violet-400" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">The Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Human loneliness is one of the defining crises of our era. SoulMatch AI
                  believes technology should solve this — not deepen it. The platform is
                  engineered to create genuine, lasting connections built on shared values
                  and authentic resonance.
                </p>
                <div className="pt-4 border-t border-border/40 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-black text-violet-400">AI</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Powered</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-violet-400">Deep</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Matching</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-violet-400">Real</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Connection</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Combined CTA */}
      <section className="py-24 px-4 bg-card/20 border-t border-border/30">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-4">The Bigger Picture</p>
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-6">
              Technology in Service of{" "}
              <span className="text-primary">Human Potential</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              SoulMatch AI is an expression of a larger thesis: that the most powerful
              technology is the kind that reconnects humans to themselves and to each other.
              It carries David's core belief that business, consciousness, and community are
              not separate forces.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                size="lg"
                className="h-14 px-8 text-base font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none"
                asChild
              >
                <Link href="/contact">Work With David</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-base font-bold uppercase tracking-wider rounded-none"
                asChild
              >
                <Link href="/about">Read the Full Story <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
