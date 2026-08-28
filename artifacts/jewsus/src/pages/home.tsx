import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, MessageSquare } from "lucide-react";
import songsData from "@/data/songs.json";
import statsData from "@/data/network-stats.json";
import davidPhoto from "/david-townshend.png";

/* ─── Re-usable floating orb ─── */
function Orb({ className, delay = 0, duration = 8 }: { className: string; delay?: number; duration?: number }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      animate={{ y: [0, -30, 0], x: [0, 15, 0], scale: [1, 1.08, 1] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/* ─── Dot-grid SVG background ─── */
function DotGrid({ opacity = 0.06 }: { opacity?: number }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
    >
      <defs>
        <pattern id="dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dots)" />
    </svg>
  );
}

export default function Home() {
  const featuredSongs = songsData.featured;
  const networkStats = statsData.stats;
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  return (
    <>
      <Helmet>
        <title>JEWSUS | Music as a Biohack</title>
        <meta name="description" content="The digital home of conscious hip-hop artist JEWSUS — David Townshend." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1200" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "JEWSUS",
            "alternateName": "David Townshend",
            "url": "https://jewsus.com",
            "jobTitle": "Conscious Hip-Hop Artist"
          })}
        </script>
      </Helmet>

      {/* ═══════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════ */}
      <section className="relative min-h-[95vh] flex items-center overflow-hidden bg-background">

        {/* Layered mesh gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_40%,_rgba(212,175,55,0.18)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_20%,_rgba(139,92,246,0.14)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_60%_80%,_rgba(6,182,212,0.10)_0%,_transparent_60%)]" />

        {/* Dot grid texture */}
        <DotGrid opacity={0.05} />

        {/* Animated orbs */}
        <Orb className="w-[500px] h-[500px] bg-primary/10 top-[-100px] left-[-80px]" delay={0} duration={10} />
        <Orb className="w-[350px] h-[350px] bg-violet-500/8 top-[20%] right-[-60px]" delay={2} duration={12} />
        <Orb className="w-[300px] h-[300px] bg-cyan-500/8 bottom-[10%] left-[30%]" delay={4} duration={9} />
        <Orb className="w-[200px] h-[200px] bg-rose-500/6 top-[60%] right-[20%]" delay={1} duration={11} />

        {/* Thin top colour bar */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-violet-500 to-cyan-500" />

        <div className="relative z-10 w-full px-4 pt-28 pb-16">
          <div className="container mx-auto max-w-7xl flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">

            {/* Text */}
            <div className="flex-1 text-center md:text-left">

              {/* Label */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-xs font-black uppercase tracking-[0.3em] mb-5 bg-gradient-to-r from-primary via-violet-400 to-cyan-400 bg-clip-text text-transparent"
              >
                Conscious Hip-Hop · Journalist · Strategist · Founder
              </motion.p>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                className="text-5xl md:text-7xl lg:text-[88px] font-black tracking-tighter leading-none mb-6"
              >
                <span className="bg-gradient-to-br from-white via-white to-white/50 bg-clip-text text-transparent">
                  MUSIC AS A
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary via-amber-400 to-primary bg-clip-text text-transparent">
                  BIOHACK.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="text-lg md:text-xl text-muted-foreground font-medium tracking-wide mb-10 max-w-lg"
              >
                Part of the Source — the album that transforms.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.55 }}
                className="flex flex-wrap items-center justify-center md:justify-start gap-3"
              >
                <Button size="lg" className="text-sm px-7 h-12 bg-gradient-to-r from-[#D4AF37] to-amber-500 text-black hover:opacity-90 font-black uppercase tracking-wider rounded-none shadow-[0_0_24px_rgba(212,175,55,0.35)]" asChild>
                  <Link href="/contact">Book a Call</Link>
                </Button>
                <Button size="lg" variant="outline" className="text-sm px-7 h-12 border-primary/40 hover:bg-primary/10 rounded-none uppercase tracking-wider font-bold" asChild>
                  <a href="https://open.spotify.com/artist/4jg6IGGUnrIEqL9PCXpwVq?si=qsPBVOs2Q06klVFgq3uj1A" target="_blank" rel="noreferrer">Stream on Spotify</a>
                </Button>
                <Button size="lg" variant="secondary" className="text-sm px-7 h-12 rounded-none uppercase tracking-wider font-bold" asChild>
                  <Link href="/videos">Watch Videos</Link>
                </Button>
                <Button size="lg" variant="outline" className="text-sm px-7 h-12 border-border hover:border-primary/50 rounded-none uppercase tracking-wider font-bold" asChild>
                  <Link href="/events">Electronic Press Kit</Link>
                </Button>
                <Button size="lg" className="text-sm px-7 h-12 rounded-none uppercase tracking-wider font-bold bg-gradient-to-r from-violet-700 to-violet-500 text-white hover:opacity-90 shadow-[0_0_20px_rgba(139,92,246,0.3)]" asChild>
                  <a href="https://soulmatchai.org" target="_blank" rel="noopener noreferrer">SoulMatch AI</a>
                </Button>
                <a
                  href="sms:+17868286083?body=MUSIC"
                  className="inline-flex items-center justify-center gap-2 h-12 px-7 border border-primary/40 text-primary font-bold uppercase tracking-wider text-sm hover:bg-primary/10 transition-colors rounded-none"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  Text MUSIC to (786) 828-6083
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
                className="mt-8 flex flex-wrap gap-6 justify-center md:justify-start"
              >
                <Link href="/spider-network" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                  Join the Spider Network
                </Link>
                <Link href="/links" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-cyan-400 transition-colors">
                  Explore the Ecosystem
                </Link>
                <Link href="/ventures" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-violet-400 transition-colors">
                  SoulMatch AI
                </Link>
              </motion.div>
            </div>

            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="shrink-0 flex justify-center"
            >
              <div className="relative">
                {/* Multi-color glow behind image */}
                <div className="absolute -inset-6 bg-gradient-to-br from-primary/30 via-violet-500/20 to-cyan-500/20 blur-3xl opacity-70 rounded-full" />
                <div className="absolute -inset-1 bg-gradient-to-br from-primary/50 to-violet-500/30 blur-lg opacity-50" />
                <div className="relative w-64 h-80 md:w-80 md:h-[430px] lg:w-[380px] lg:h-[500px] overflow-hidden border border-primary/40 shadow-2xl shadow-black/70"
                  style={{ boxShadow: "0 0 60px rgba(212,175,55,0.15), 0 0 100px rgba(139,92,246,0.08)" }}
                >
                  <img
                    src={davidPhoto}
                    alt="David Townshend — JEWSUS"
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                  {/* Gradient overlay at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 py-5 px-5">
                  <p className="text-xs font-black uppercase tracking-[0.25em] bg-gradient-to-r from-primary to-amber-400 bg-clip-text text-transparent">David Townshend</p>
                  <p className="text-xs uppercase tracking-widest text-white/50 mt-1">JEWSUS</p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </section>

      {/* ═══════════════════════════════════════════════════
          QUICK NAV
      ═══════════════════════════════════════════════════ */}
      <section className="border-b border-border/30 relative overflow-hidden px-4 py-10">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/3 via-violet-900/3 to-cyan-900/3" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-border/30">
            <div className="px-6 first:pl-0">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-4 bg-gradient-to-r from-primary to-amber-400 bg-clip-text text-transparent">The Artist</p>
              <div className="flex flex-col gap-2">
                <Link href="/music" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Music</Link>
                <Link href="/videos" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Videos</Link>
                <Link href="/events" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Electronic Press Kit</Link>
                <Link href="/book" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Buy My Book</Link>
                <Link href="/press" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Press</Link>
              </div>
            </div>
            <div className="px-6">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-4 text-cyan-400">The Network</p>
              <div className="flex flex-col gap-2">
                <a href="https://thespider.site" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-muted-foreground hover:text-cyan-400 transition-colors">Spider Network</a>
                <Link href="/work-with-david" className="text-sm font-medium text-muted-foreground hover:text-cyan-400 transition-colors">Work With David</Link>
                <Link href="/team" className="text-sm font-medium text-muted-foreground hover:text-cyan-400 transition-colors">Team</Link>
                <Link href="/testimonials" className="text-sm font-medium text-muted-foreground hover:text-cyan-400 transition-colors">Testimonials</Link>
              </div>
            </div>
            <div className="px-6">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-4 text-muted-foreground">Advisory</p>
              <div className="flex flex-col gap-2">
                <Link href="/consulting-ai" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Consulting & AI</Link>
                <Link href="/media" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Media</Link>
                <Link href="/speaking-events" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Speaking & Events</Link>
                <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">About David</Link>
              </div>
            </div>
            <div className="px-6">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-4 text-violet-400">AI Ventures</p>
              <div className="flex flex-col gap-2">
                <Link href="/contact" className="text-sm font-medium text-muted-foreground hover:text-violet-400 transition-colors">Book a Call</Link>
                <Link href="/ventures" className="text-sm font-medium text-muted-foreground hover:text-violet-400 transition-colors">SoulMatch AI</Link>
                <Link href="/insights" className="text-sm font-medium text-muted-foreground hover:text-violet-400 transition-colors">Insights</Link>
                <Link href="/links" className="text-sm font-medium text-muted-foreground hover:text-violet-400 transition-colors">All Links</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          NETWORK STATS
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden px-4">
        {/* Rich layered background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-background to-violet-900/8" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(6,182,212,0.06)_0%,_transparent_70%)]" />
        <DotGrid opacity={0.04} />

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-black text-center uppercase tracking-[0.3em] bg-gradient-to-r from-primary via-violet-400 to-cyan-400 bg-clip-text text-transparent mb-14"
          >
            {statsData.sectionTitle}
          </motion.p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                gradient: "from-primary/25 via-amber-900/15 to-transparent",
                border: "border-primary/40",
                glow: "rgba(212,175,55,0.2)",
                text: "text-primary",
                label: "text-amber-200/70",
              },
              {
                gradient: "from-cyan-900/30 via-cyan-900/10 to-transparent",
                border: "border-cyan-500/40",
                glow: "rgba(6,182,212,0.18)",
                text: "text-cyan-400",
                label: "text-cyan-200/70",
              },
              {
                gradient: "from-violet-900/30 via-violet-900/10 to-transparent",
                border: "border-violet-500/40",
                glow: "rgba(139,92,246,0.18)",
                text: "text-violet-400",
                label: "text-violet-200/70",
              },
              {
                gradient: "from-rose-900/25 via-rose-900/10 to-transparent",
                border: "border-rose-500/40",
                glow: "rgba(244,63,94,0.15)",
                text: "text-rose-400",
                label: "text-rose-200/70",
              },
            ].map((style, i) => (
              networkStats[i] && (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className={`relative bg-gradient-to-br ${style.gradient} border ${style.border} p-8 text-center overflow-hidden group`}
                  style={{ boxShadow: `0 0 40px ${style.glow}` }}
                >
                  {/* Corner accent */}
                  <div className={`absolute top-0 left-0 w-12 h-[2px] bg-gradient-to-r ${style.text === "text-primary" ? "from-primary" : style.text === "text-cyan-400" ? "from-cyan-400" : style.text === "text-violet-400" ? "from-violet-400" : "from-rose-400"} to-transparent`} />
                  <div className={`text-5xl md:text-6xl font-black mb-3 ${style.text}`}>{networkStats[i].value}</div>
                  <div className={`text-xs uppercase tracking-widest leading-relaxed ${style.label}`}>{networkStats[i].label}</div>
                </motion.div>
              )
            ))}
          </div>

          <p className="mt-10 text-center text-xs text-muted-foreground/40 max-w-4xl mx-auto uppercase tracking-widest">
            {statsData.disclaimer}
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CHOOSE YOUR PATH
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-border/60 to-transparent" />
        <DotGrid opacity={0.035} />

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-black uppercase tracking-tighter mb-4 text-center"
          >
            Choose Your <span className="bg-gradient-to-r from-primary to-violet-400 bg-clip-text text-transparent">Path</span>
          </motion.h2>
          <p className="text-center text-muted-foreground text-sm mb-12 uppercase tracking-widest">Four distinct expressions of one vision</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                bar: "bg-gradient-to-r from-primary to-amber-400",
                border: "border-primary/25 hover:border-primary/60",
                bg: "from-primary/8 to-transparent",
                accent: "text-primary",
                glow: "rgba(212,175,55,0.15)",
                label: "The Artist",
                desc: "Conscious hip-hop, deep performance, and music as a physiological intervention.",
                cta: "Discography",
                href: "/album",
              },
              {
                bar: "bg-gradient-to-r from-cyan-400 to-teal-400",
                border: "border-cyan-500/25 hover:border-cyan-500/60",
                bg: "from-cyan-900/12 to-transparent",
                accent: "text-cyan-400",
                glow: "rgba(6,182,212,0.12)",
                label: "The Network",
                desc: "An elite membership community connecting operators, founders, and leaders for deal flow and accountability.",
                cta: "Explore Network",
                href: "/spider-network",
              },
              {
                bar: "bg-gradient-to-r from-zinc-400 to-zinc-600",
                border: "border-border hover:border-primary/40",
                bg: "from-card to-transparent",
                accent: "text-muted-foreground",
                glow: "rgba(255,255,255,0.04)",
                label: "The Advisor",
                desc: "Strategic systems architecture, AI implementation, and media leverage for serious operators.",
                cta: "Work With David",
                href: "/work-with-david",
              },
              {
                bar: "bg-gradient-to-r from-violet-400 to-fuchsia-400",
                border: "border-violet-500/25 hover:border-violet-500/60",
                bg: "from-violet-900/12 to-transparent",
                accent: "text-violet-400",
                glow: "rgba(139,92,246,0.15)",
                label: "The Founder",
                desc: "A co-founded AI platform built to create meaningful connection through values, purpose, and human resonance.",
                cta: "View Ventures",
                href: "/ventures",
              },
            ].map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group border ${card.border} bg-gradient-to-b ${card.bg} p-8 flex flex-col h-full transition-all duration-300`}
                style={{ boxShadow: `0 0 0px ${card.glow}`, }}
                onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 0 30px ${card.glow}`)}
                onMouseLeave={e => (e.currentTarget.style.boxShadow = `0 0 0px ${card.glow}`)}
              >
                <div className={`w-10 h-[3px] ${card.bar} mb-6 rounded-full`} />
                <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{card.label}</h3>
                <p className="text-muted-foreground mb-8 flex-grow text-sm leading-relaxed">{card.desc}</p>
                <Button
                  variant="outline"
                  className={`w-full justify-between rounded-none font-bold uppercase tracking-widest text-xs h-12 border-current ${card.accent} hover:bg-current/10`}
                  asChild
                >
                  <Link href={card.href}>
                    {card.cta}
                    <ArrowRight className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CO-FOUNDED VENTURES
      ═══════════════════════════════════════════════════ */}
      <section className="py-20 px-4 relative overflow-hidden">
        {/* Dramatic split gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-violet-950/60 via-background to-cyan-950/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,_rgba(139,92,246,0.15)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_rgba(6,182,212,0.12)_0%,_transparent_50%)]" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-violet-500/50 via-transparent to-cyan-500/50" />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-violet-500/30 via-transparent to-cyan-500/30" />
        <DotGrid opacity={0.04} />

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
             <p className="text-xs font-black uppercase tracking-[0.3em] bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent mb-3">Co-Founded AI Venture</p>
            <h2 className="text-4xl font-black uppercase tracking-tighter">Building at the <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">Frontier</span></h2>
          </motion.div>

           <div className="max-w-3xl mx-auto">
            {/* SoulMatch AI */}
           <motion.a
              href="https://soulmatchai.org"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group flex flex-col gap-5 p-8 border border-violet-500/30 relative overflow-hidden hover:border-violet-400/70 transition-all duration-300"
              style={{ background: "linear-gradient(135deg, rgba(139,92,246,0.12) 0%, rgba(0,0,0,0) 70%)" }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 40px rgba(139,92,246,0.2)")}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = "none")}
            >
              <div className="absolute top-0 left-0 w-20 h-[2px] bg-gradient-to-r from-violet-500 to-transparent" />
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-violet-400">Venture 01</span>
                <ArrowRight className="w-4 h-4 text-violet-400 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-4xl font-black uppercase tracking-tighter">
                Soul<span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Match</span> AI
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
                AI-powered compatibility platform facilitating deep, meaningful human connections based on values, energy, and purpose alignment.
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-violet-500/20">
                <span className="text-violet-400 text-xs font-black uppercase tracking-widest">soulmatchai.org</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground/50">Live</span>
              </div>
             </motion.a>
           </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-center"
          >
            <Link href="/ventures" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              Full platform overview <ArrowRight className="w-3 h-3 text-cyan-400" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          ABOUT PREVIEW
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-card/40 via-background to-card/20" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="container mx-auto max-w-4xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-4">The Operator Behind The Art</p>
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-10">
              One Vision,{" "}
              <span className="bg-gradient-to-r from-primary via-amber-400 to-primary bg-clip-text text-transparent">
                Every Medium
              </span>
            </h2>
            <div className="space-y-5 text-lg text-muted-foreground mb-10 leading-relaxed">
              <p>
                David Townshend is a founder, journalist, and strategic partner operating at the intersection of business infrastructure and cultural architecture. He does not view music in isolation; he views it as a specialized application of leverage.
              </p>
              <p>
                Through the Spider Network and Biohack Yourself Media, his work connects capital allocators to operators, builds robust AI systems for scaling ventures, and creates the narrative framework required to command attention in crowded markets.
              </p>
            </div>
            <Button variant="outline" className="rounded-none uppercase tracking-widest text-xs font-bold h-12 px-10 border-primary/40 hover:border-primary" asChild>
              <Link href="/about">Read Full Bio</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FEATURED DROPS
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,175,55,0.06)_0%,_transparent_60%)]" />
        <DotGrid opacity={0.03} />

        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-16 text-center tracking-tighter"
          >
            <span className="bg-gradient-to-r from-white via-white to-white/40 bg-clip-text text-transparent">FEATURED</span>{" "}
            <span className="bg-gradient-to-r from-primary to-amber-400 bg-clip-text text-transparent">DROPS</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredSongs.map((song, i) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-gradient-to-b from-card to-background border border-border hover:border-primary/50 transition-all rounded-xl overflow-hidden p-6 flex flex-col h-full"
                style={{ boxShadow: "0 0 0 rgba(212,175,55,0)" }}
                onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 30px rgba(212,175,55,0.1)")}
                onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 0 0 rgba(212,175,55,0)")}
              >
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="mb-4">
                  <div className="text-[10px] uppercase tracking-widest text-primary font-black mb-2">{song.type} {song.year ? `· ${song.year}` : ''}</div>
                  <h3 className="text-xl font-black leading-tight tracking-tight">{song.title}</h3>
                </div>
                {song.plays && (
                  <div className="text-xs text-muted-foreground mb-6 font-medium tracking-widest uppercase">{song.plays} Plays</div>
                )}
                <div className="mt-auto pt-6 flex flex-wrap gap-3">
                  {song.spotifyUrl && (
                    <Button size="sm" variant="secondary" className="w-full sm:w-auto text-xs rounded-none" asChild>
                      <a href={song.spotifyUrl} target="_blank" rel="noreferrer">Listen</a>
                    </Button>
                  )}
                  {song.appleMusicUrl && (
                    <Button size="sm" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 text-xs rounded-none" asChild>
                      <a href={song.appleMusicUrl} target="_blank" rel="noreferrer">Buy</a>
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          WHY THIS MUSIC
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 relative overflow-hidden">
        {/* Dramatic background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-violet-900/8" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.07)_0%,_transparent_70%)]" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
        <Orb className="w-[600px] h-[600px] bg-primary/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" delay={0} duration={15} />

        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-14 tracking-tighter"
          >
            <span className="bg-gradient-to-r from-white/50 via-white to-white/50 bg-clip-text text-transparent">WHY THIS</span>{" "}
            <span className="bg-gradient-to-r from-primary via-amber-300 to-primary bg-clip-text text-transparent">MUSIC</span>
          </motion.h2>

          <div className="space-y-8 text-lg md:text-xl text-muted-foreground leading-relaxed">
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              Music is not merely entertainment; it is the most ancient and potent performance technology known to humanity. It is a biohack that bypasses the rational mind to directly tune the nervous system, rewriting our internal narratives and expanding our capacity for resilience.
            </motion.p>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              Through conscious lyricism, hypnotic rhythm, and intentional frequency, this art becomes a vehicle for healing and awakening. It challenges the listener to strip away societal programming, confronting the raw, undeniable truth of their own infinite potential.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="font-black text-2xl md:text-3xl tracking-tight bg-gradient-to-r from-primary via-amber-300 to-violet-400 bg-clip-text text-transparent"
            >
              Freedom is not a destination — it is an identity. This music is the transmission.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CULTURAL MOMENTS
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card/20 via-background to-card/10" />
        <DotGrid opacity={0.04} />

        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-16 text-center tracking-tighter"
          >
            <span className="bg-gradient-to-r from-white/40 via-white to-white/40 bg-clip-text text-transparent">CULTURAL</span>{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">MOMENTS</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: "MAPS Conference", title: "Freestyle Cypher in Front of Thousands", body: "Commanding the stage and shifting the collective energy.", color: "from-primary/30", border: "border-primary/20 hover:border-primary/50", accent: "text-primary" },
              { label: "Art Basel", title: "Intersecting with Global Culture", body: "Connecting the underground to the upper echelon.", color: "from-violet-900/30", border: "border-violet-500/20 hover:border-violet-500/50", accent: "text-violet-400" },
              { label: "Envision Festival", title: "Live Performance & Ceremony", body: "Merging high-energy hip-hop with sacred space.", color: "from-cyan-900/30", border: "border-cyan-500/20 hover:border-cyan-500/50", accent: "text-cyan-400" },
              { label: "Conversations", title: "LJ FINO & MAEJOR", body: "Discussing the frontier of conscious performance.", color: "from-amber-900/20", border: "border-amber-500/20 hover:border-amber-500/50", accent: "text-amber-400" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group aspect-video bg-gradient-to-br ${item.color} via-background to-background border ${item.border} relative overflow-hidden flex items-end p-7 transition-all duration-300`}
              >
                <div className="absolute top-0 left-0 w-16 h-[2px] bg-current opacity-40" style={{ color: "inherit" }} />
                <div>
                  <div className={`${item.accent} font-black tracking-widest text-xs mb-3 uppercase`}>{item.label}</div>
                  <h3 className="text-2xl font-black tracking-tight mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SMS / CONNECT
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-background to-primary/5" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center">
            <div className="flex-1">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] bg-gradient-to-r from-primary to-amber-400 bg-clip-text text-transparent mb-4">Direct Access</p>
              <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">Prefer to Text?</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Text us to get matched through a quick Q&A via SMS — plus get updates straight to your phone whenever we find the right match for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="sms:+17868286083?body=MATCH"
                  className="inline-flex items-center justify-center gap-3 h-14 px-8 font-bold uppercase tracking-wider text-sm transition-colors text-black"
                  style={{ background: "linear-gradient(90deg, #D4AF37, #f5cc40)", boxShadow: "0 0 20px rgba(212,175,55,0.3)" }}
                >
                  <MessageSquare className="w-4 h-4" />
                  Text MATCH to (786) 828-6083
                </a>
                <a
                  href="https://links.digivox.agency/qr/a0-YWkKFW68c"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-14 px-8 border border-border text-foreground font-bold uppercase tracking-wider text-sm hover:border-primary/50 hover:text-primary transition-colors"
                >
                  Open Chat
                </a>
              </div>
            </div>
            <div className="shrink-0 border border-primary/30 p-8 text-center min-w-[220px] relative overflow-hidden"
              style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.08), transparent)", boxShadow: "0 0 30px rgba(212,175,55,0.1)" }}
            >
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-primary/60 to-transparent" />
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground mb-4">SMS Keyword</p>
              <p className="text-6xl font-black tracking-tight bg-gradient-to-r from-primary to-amber-400 bg-clip-text text-transparent mb-3">MATCH</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">to (786) 828-6083</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          NEWSLETTER
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-violet-950/20 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(139,92,246,0.08)_0%,_transparent_70%)]" />
        <DotGrid opacity={0.035} />

        <div className="container mx-auto max-w-2xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[10px] font-black uppercase tracking-[0.3em] bg-gradient-to-r from-primary to-violet-400 bg-clip-text text-transparent mb-4">The Inner Circle</p>
            <h2 className="text-4xl font-black tracking-tighter mb-6 uppercase">
              Enter the <span className="bg-gradient-to-r from-primary to-amber-400 bg-clip-text text-transparent">Ecosystem</span>
            </h2>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              Sign up for early access to drops, exclusive content, and private events. You'll receive a full welcome email with everything you need to know.
            </p>

            {subStatus === "done" ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-primary/30 bg-primary/5 p-8 text-left max-w-md mx-auto"
                style={{ boxShadow: "0 0 30px rgba(212,175,55,0.1)" }}
              >
                <p className="font-bold text-primary uppercase tracking-widest text-sm mb-3">You're In</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Check your inbox — a welcome email with everything you need is on its way. Welcome to the Spider Network ecosystem.
                </p>
              </motion.div>
            ) : (
              <form
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!email) return;
                  setSubStatus("loading");
                  try {
                    const base = import.meta.env.BASE_URL.replace(/\/$/, "");
                    const res = await fetch(`${base}/api/subscribe`, {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ email }),
                    });
                    setSubStatus(res.ok ? "done" : "error");
                  } catch {
                    setSubStatus("error");
                  }
                }}
              >
                <Input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-background border-border/60 focus-visible:ring-primary rounded-none"
                  required
                  disabled={subStatus === "loading"}
                />
                <Button
                  type="submit"
                  disabled={subStatus === "loading"}
                  className="h-12 px-8 font-bold uppercase tracking-wider rounded-none text-black"
                  style={{ background: "linear-gradient(90deg, #D4AF37, #f5cc40)" }}
                >
                  {subStatus === "loading" ? "Sending..." : "Subscribe"}
                </Button>
              </form>
            )}
            {subStatus === "error" && (
              <p className="text-destructive text-sm mt-4">Something went wrong. Please try again or text us directly.</p>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
