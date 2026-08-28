import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";

/* ─── Data ─── */
const operators = [
  {
    name: "Steve Lobel",
    handle: "@weworking",
    role: "Legendary Music Manager, Author & Entrepreneur",
    org: "WeWorking / Def Jam Legacy",
    bio: "Queens-born icon who cut his teeth under Jam Master Jay at Def Jam Recordings. Steve has managed some of the most recognizable names in hip-hop history including Cypress Hill, Method Man, Redman, and Scott Storch — the multi-platinum producer behind hits for 50 Cent, Beyoncé, Dr. Dre, Chris Brown, and countless others. Author, Executive Producer, and Television Talent with an unmatched Rolodex spanning four decades of the music industry. Founder of WeWorking, a platform championing music entrepreneurs.",
    accent: "text-cyan-400 border-cyan-500/30 bg-cyan-900/10",
    bar: "bg-gradient-to-r from-cyan-400 to-teal-400",
    url: null,
    tags: ["Management Legend", "Cypress Hill", "Scott Storch", "Method Man", "Def Jam"],
  },
  {
    name: "David Corey",
    handle: "web3 music architect",
    role: "Web3 Music Infrastructure Builder",
    org: "myidols.io",
    bio: "The architect behind myidols.io — a pioneering Web3 fan-celebrity monetization ecosystem with celebrity integrations already in place. David built the infrastructure that bridges blockchain technology with the music and entertainment industry, enabling direct artist-to-fan monetization at scale. His platform represents the next generation of how artists own, distribute, and profit from their work.",
    accent: "text-violet-400 border-violet-500/30 bg-violet-900/10",
    bar: "bg-gradient-to-r from-violet-400 to-fuchsia-400",
    url: "https://myidols.io",
    tags: ["Web3", "Blockchain", "Fan Monetization", "myidols.io", "Tech Infrastructure"],
  },
  {
    name: "Double X",
    handle: "industry connector",
    role: "One of the Most Connected Figures in Music",
    org: "myidols.io Partner",
    bio: "A rare operator who has built genuine relationships across every tier of the music industry. Double X is a co-partner in the myidols.io Web3 platform alongside David Townshend and David Corey. His network spans from independent conscious artists to major label executives, making him a critical bridge between the underground and the mainstream.",
    accent: "text-amber-400 border-amber-500/30 bg-amber-900/10",
    bar: "bg-gradient-to-r from-amber-400 to-orange-400",
    url: null,
    tags: ["Industry Connector", "myidols.io", "Music Network", "Major Relationships"],
  },
  {
    name: "Julian Ducheine",
    handle: "entrepreneur",
    role: "Business Strategist & Entrepreneur",
    org: "WealthUSA / Music Partner",
    bio: "Multi-industry entrepreneur and business strategist with connections across finance, wellness, and entertainment. Julian's network bridges boardrooms and studios alike, bringing institutional credibility to creative ventures.",
    accent: "text-rose-400 border-rose-500/30 bg-rose-900/10",
    bar: "bg-gradient-to-r from-rose-400 to-pink-400",
    url: null,
    tags: ["Entrepreneurship", "Strategy", "Finance", "Entertainment"],
  },
  {
    name: "David Weber",
    handle: "conscious scene",
    role: "Connector, Conscious Music Scene",
    org: "Top-Level Music Industry Operator",
    bio: "A highly connected operator within the conscious music scene who bridges the gap between established industry structures and the new wave of intentional, purpose-driven artists. David Weber operates at the intersection of spirituality, wellness, and music commerce — a rare combination that places him at the center of one of the fastest-growing music movements in the country.",
    accent: "text-teal-400 border-teal-500/30 bg-teal-900/10",
    bar: "bg-gradient-to-r from-teal-400 to-cyan-400",
    url: null,
    tags: ["Conscious Scene", "Music Industry", "Wellness", "Connector"],
  },
];

const artists = [
  {
    name: "Fr33sol",
    realName: "Wakeel Thomas",
    connection: "Collaborated — co-produced 'Tonight'",
    location: "Philadelphia, PA",
    bio: "Multidimensional artist, producer, and audio engineer from Philadelphia. A craftsman who bridges magick and musick — his work centers on self-empowerment and unlocking human potential through sound. David and Fr33sol co-produced the track 'Tonight.'",
    accent: "text-primary",
    border: "border-primary/25 hover:border-primary/55",
    bg: "from-primary/8",
    url: "https://music.apple.com/us/artist/fr33sol/1454944491",
  },
  {
    name: "Londrelle",
    realName: "Londrelle Hall",
    connection: "Interviewed",
    location: "Atlanta, GA",
    bio: "Atlanta-based poet, author, and musician whose free-flowing conscious hip-hop touches on love, life, and loyalty. Londrelle reads positive and affirming spoken word over smooth jazz and hip-hop beats. David interviewed him as part of his Biohack Yourself Media coverage.",
    accent: "text-violet-400",
    border: "border-violet-500/25 hover:border-violet-500/55",
    bg: "from-violet-900/12",
    url: "https://open.spotify.com/artist/5CYSZBI4BEAeMeiYRiT1Xd",
  },
  {
    name: "Equanimous",
    realName: "Nate Stein",
    connection: "Interviewed",
    location: "Nevada City, CA",
    bio: "Producer, DJ, and multi-instrumentalist whose name was revealed to him during a Vipassana retreat. His mission: 'bringing consciousness to the party and the party to consciousness.' Equanimous blends downtempo, bass, and house music to create high-vibrational experiences. David has interviewed him extensively.",
    accent: "text-cyan-400",
    border: "border-cyan-500/25 hover:border-cyan-500/55",
    bg: "from-cyan-900/12",
    url: "https://www.equanimouslove.com",
  },
  {
    name: "Porangui",
    realName: "Poranguí",
    connection: "Network",
    location: "Global",
    bio: "World-renowned musician, composer, and therapeutic bodyworker who blends ancestral sounds and indigenous rhythms from across the globe. Born in Brazil to a Brazilian mother and Chicano father, Poranguí bridges healing, ceremony, and music — a staple of the conscious festival circuit.",
    accent: "text-amber-400",
    border: "border-amber-500/25 hover:border-amber-500/55",
    bg: "from-amber-900/12",
    url: "https://www.porangui.com",
  },
  {
    name: "Jimmy Levy",
    realName: "Jimmy Levy",
    connection: "Network",
    location: "Miami, FL",
    bio: "Miami-born R&B and pop artist, American Idol alum (Season 18), and one of the rising voices at the intersection of patriot culture and mainstream music. Jimmy has built an audience that bridges commercial pop sensibility with deeply held values.",
    accent: "text-rose-400",
    border: "border-rose-500/25 hover:border-rose-500/55",
    bg: "from-rose-900/12",
    url: null,
  },
  {
    name: "DPAK World",
    realName: "DPAK",
    connection: "Network",
    location: "USA (Indian-American)",
    bio: "Genre-defying artist, speaker, and sonic visionary igniting an international movement through truth, courage, and sound. A multi-talented musician, producer, singer, and activist — DPAK bridges science, spirituality, and music for the emerging conscious movement across America and globally.",
    accent: "text-teal-400",
    border: "border-teal-500/25 hover:border-teal-500/55",
    bg: "from-teal-900/12",
    url: "https://dpakworld.com",
  },
  {
    name: "Nicole Nogrady",
    realName: "Lady Nogrady",
    connection: "Network",
    location: "Los Angeles, CA",
    bio: "Orange County and LA-based singer-songwriter performing as 'Lady Nogrady.' Known for her album 'Hate/Love' and her ability to blend commercial pop with depth and intention — a genuine artist operating in the independent music landscape.",
    accent: "text-fuchsia-400",
    border: "border-fuchsia-500/25 hover:border-fuchsia-500/55",
    bg: "from-fuchsia-900/12",
    url: null,
  },
];

const stages = [
  {
    name: "Envision Festival",
    detail: "Performed on stage",
    location: "Costa Rica",
    color: "text-primary",
    border: "border-primary/30",
    desc: "One of the world's premier regenerative arts, yoga, and music immersion festivals. Founded by Stephen Brooks and Josh Wendel, Envision draws the most aligned artists in the conscious festival circuit. David performed on stage to thousands of attendees in the jungles of Costa Rica.",
  },
  {
    name: "Maharishi International University",
    detail: "Guest speaker",
    location: "Fairfield, Iowa",
    color: "text-violet-400",
    border: "border-violet-500/30",
    desc: "An accredited university founded on the principles of consciousness-based education and Transcendental Meditation. David spoke on campus to students and faculty, bringing his message of music as biohack and intentional performance to one of the most unique academic institutions in America.",
  },
  {
    name: "Flow State Festival",
    detail: "Performed / appeared",
    location: "USA",
    color: "text-cyan-400",
    border: "border-cyan-500/30",
    desc: "A festival designed around peak performance, consciousness, and human optimization. Flow State brought together artists, speakers, and practitioners in the movement of intentional living — a natural home for JEWSUS's brand of music as physiological intervention.",
  },
  {
    name: "Diwali Festival",
    detail: "Performed / appeared",
    location: "USA",
    color: "text-amber-400",
    border: "border-amber-500/30",
    desc: "The Festival of Lights — one of the most culturally rich and widely celebrated events on the global calendar. David's presence at Diwali festivals reflects the universal scope of his music and message, bridging cultures through rhythm and intention.",
  },
  {
    name: "Abu Shady Festival",
    detail: "Performed / appeared",
    location: "International",
    color: "text-rose-400",
    border: "border-rose-500/30",
    desc: "An international cultural festival that brings together artists and communities across borders. David's participation at Abu Shady reflects the global reach of his artistic identity and his ability to connect across cultural contexts.",
  },
  {
    name: "MAPS Conference",
    detail: "Freestyle cypher performance",
    location: "USA",
    color: "text-teal-400",
    border: "border-teal-500/30",
    desc: "The Multidisciplinary Association for Psychedelic Studies annual conference — one of the most important gatherings at the intersection of consciousness, science, and culture. David performed a live freestyle cypher to a room of scientists, researchers, and cultural pioneers.",
  },
  {
    name: "MAHA Action Summits",
    detail: "Active member & participant",
    location: "USA",
    color: "text-lime-400",
    border: "border-lime-500/30",
    desc: "The Make America Healthy Again movement — bridging wellness, policy, and cultural change. David is an active participant in MAHA Action Summits, bringing his voice at the intersection of music, biohacking, and patriot health culture.",
  },
  {
    name: "Art Basel Miami",
    detail: "Cultural presence",
    location: "Miami, FL",
    color: "text-fuchsia-400",
    border: "border-fuchsia-500/30",
    desc: "The world's premier modern and contemporary art fair. Art Basel Miami brings together the intersection of art, music, business, and culture. David has maintained consistent presence and relationships within this ecosystem.",
  },
  {
    name: "College Campuses (Multiple)",
    detail: "Guest lecturer & speaker",
    location: "Nationwide",
    color: "text-orange-400",
    border: "border-orange-500/30",
    desc: "David has spoken and performed at multiple college campuses across the country, bringing his perspective on music, entrepreneurship, conscious living, and AI to the next generation of creators and leaders.",
  },
  {
    name: "Coachella",
    detail: "Attending — industry presence",
    location: "Indio, CA",
    color: "text-sky-400",
    border: "border-sky-500/30",
    desc: "The world's most iconic music and arts festival. David attends Coachella as an industry operator, building relationships and maintaining presence at the highest level of global music culture.",
  },
];

const broadNetwork = [
  { artist: "Shakira", note: "Through direct industry contacts" },
  { artist: "The Weeknd", note: "Through direct industry contacts" },
  { artist: "Waka Flocka", note: "Through direct industry contacts" },
  { artist: "50 Cent", note: "Through direct industry contacts" },
  { artist: "Post Malone", note: "Through direct industry contacts" },
  { artist: "Kid Rock", note: "Through direct industry contacts" },
  { artist: "Jelly Roll", note: "Through direct industry contacts" },
  { artist: "Nicki Minaj", note: "Through direct industry contacts" },
  { artist: "Justin Bieber", note: "Through direct industry contacts" },
];

export default function Connections() {
  return (
    <>
      <Helmet>
        <title>Music Industry Connections | JEWSUS — David Townshend</title>
        <meta name="description" content="David Townshend's music industry network — operators, artists, stages, and the people he has worked alongside." />
      </Helmet>

      {/* ─── HERO ─── */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden pt-28 pb-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_50%,_rgba(212,175,55,0.15)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_30%,_rgba(139,92,246,0.12)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_50%_80%,_rgba(6,182,212,0.08)_0%,_transparent_60%)]" />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-violet-500 to-cyan-500" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-black uppercase tracking-[0.3em] bg-gradient-to-r from-primary via-violet-400 to-cyan-400 bg-clip-text text-transparent mb-5"
          >
            Music Industry Network — David Townshend
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-[80px] font-black tracking-tighter leading-none mb-6"
          >
            <span className="bg-gradient-to-br from-white to-white/50 bg-clip-text text-transparent">Who I Have</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-amber-400 to-primary bg-clip-text text-transparent">Worked With</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-muted-foreground max-w-3xl leading-relaxed"
          >
            A decade of proximity to the artists, executives, stages, and cultural moments that define the intersection of conscious music, patriot culture, wellness, and the mainstream industry. These are the people David Townshend has collaborated with, interviewed, shared stages with, and built alongside.
          </motion.p>
        </div>
      </section>

      {/* ─── STAT BAR ─── */}
      <section className="py-10 px-4 border-y border-border/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-violet-900/5 to-cyan-900/5" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "5+", label: "Industry Operators", color: "text-primary" },
              { value: "7+", label: "Artist Collaborations & Interviews", color: "text-violet-400" },
              { value: "10+", label: "Stages & Events", color: "text-cyan-400" },
              { value: "9+", label: "Mainstream Rolodex Proxies", color: "text-amber-400" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className={`text-4xl font-black mb-1 ${stat.color}`}>{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── INDUSTRY OPERATORS ─── */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-3">Category 01</p>
            <h2 className="text-4xl font-black uppercase tracking-tighter">
              Industry <span className="bg-gradient-to-r from-primary to-amber-400 bg-clip-text text-transparent">Operators</span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl">Executives, managers, and infrastructure builders with decades of combined industry experience and direct access to the world's biggest artists and distribution channels.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {operators.map((op, i) => {
              const borderClass = op.accent.split(" ").find(c => c.startsWith("border")) ?? "";
              const bgClass = op.accent.split(" ").find(c => c.startsWith("bg")) ?? "";
              const textClass = op.accent.split(" ").find(c => c.startsWith("text")) ?? "";
              return (
                <motion.div
                  key={op.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={`border ${borderClass} bg-gradient-to-br ${bgClass} to-transparent p-8 flex flex-col gap-4 relative overflow-hidden`}
                >
                  <div className={`absolute top-0 left-0 w-20 h-[2px] ${op.bar}`} />
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <h3 className={`text-2xl font-black tracking-tight ${textClass}`}>{op.name}</h3>
                      {op.url && (
                        <a href={op.url} target="_blank" rel="noopener noreferrer" className="shrink-0 mt-1">
                          <ExternalLink className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
                        </a>
                      )}
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{op.role}</p>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mt-1">{op.org}</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{op.bio}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {op.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 border border-white/10 text-muted-foreground">{tag}</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── ARTISTS ─── */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/20 to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-border/50 to-transparent" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="text-xs font-black uppercase tracking-[0.3em] text-violet-400 mb-3">Category 02</p>
            <h2 className="text-4xl font-black uppercase tracking-tighter">
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Artists</span> & Creative Collaborators
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl">From collaborative productions to long-form interviews and shared stages — these are the artists David has worked alongside, amplified, and created with.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {artists.map((a, i) => (
              <motion.div
                key={a.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`border ${a.border} bg-gradient-to-b ${a.bg} to-transparent p-7 flex flex-col gap-3 transition-all duration-300 relative overflow-hidden`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className={`text-xl font-black tracking-tight ${a.accent}`}>{a.name}</h3>
                    {a.realName !== a.name && <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60">{a.realName}</p>}
                  </div>
                  {a.url && (
                    <a href={a.url} target="_blank" rel="noopener noreferrer" className="shrink-0 mt-1">
                      <ExternalLink className="w-3 h-3 text-muted-foreground hover:text-foreground transition-colors" />
                    </a>
                  )}
                </div>
                <div className={`text-[10px] font-black uppercase tracking-[0.2em] px-2 py-1 self-start border border-current/25 ${a.accent}`}>
                  {a.connection}
                </div>
                <p className="text-xs text-muted-foreground/60 uppercase tracking-widest">{a.location}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{a.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STAGES & EVENTS ─── */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-violet-900/5" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="text-xs font-black uppercase tracking-[0.3em] text-cyan-400 mb-3">Category 03</p>
            <h2 className="text-4xl font-black uppercase tracking-tighter">
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Stages</span>, Events & Appearances
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl">The festivals, summits, campuses, and cultural moments where David has performed, spoken, and represented — from the jungles of Costa Rica to college lecture halls to the world's biggest cultural gatherings.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {stages.map((ev, i) => (
              <motion.div
                key={ev.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className={`border ${ev.border} p-7 relative overflow-hidden hover:bg-white/[0.02] transition-colors`}
              >
                <div className={`absolute top-0 left-0 w-14 h-[2px] bg-current ${ev.color} opacity-70`} />
                <div className={`text-[10px] font-black uppercase tracking-[0.25em] mb-1 ${ev.color}`}>{ev.detail}</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground/50 mb-3">{ev.location}</div>
                <h3 className="text-xl font-black tracking-tight mb-3">{ev.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{ev.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BROADER NETWORK ─── */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-950/40 via-background to-amber-950/30" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-violet-500/40 via-transparent to-primary/40" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="text-xs font-black uppercase tracking-[0.3em] text-amber-400 mb-3">Category 04</p>
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">
              The <span className="bg-gradient-to-r from-primary to-violet-400 bg-clip-text text-transparent">Broader Rolodex</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl">Through direct industry relationships, David has working proximity to the teams, management, and inner circles of some of the best-known names in music. The natural result of over a decade at the intersection of wellness, media, finance, and culture.</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {broadNetwork.map((item, i) => (
              <motion.div
                key={item.artist}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="border border-border/50 bg-gradient-to-b from-card/40 to-transparent p-5 text-center group hover:border-primary/40 transition-all"
              >
                <p className="font-black tracking-tight text-sm mb-2 group-hover:text-primary transition-colors">{item.artist}</p>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground/50 leading-relaxed">{item.note}</p>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 text-xs text-muted-foreground/40 uppercase tracking-widest text-center"
          >
            Connections facilitated through direct industry relationships — management, inner circle, and professional network access.
          </motion.p>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.08)_0%,_transparent_70%)]" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

        <div className="container mx-auto max-w-3xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-black uppercase tracking-[0.3em] bg-gradient-to-r from-primary to-violet-400 bg-clip-text text-transparent mb-6">Ready to Connect</p>
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-6">
              Let's Build{" "}
              <span className="bg-gradient-to-r from-primary via-amber-300 to-primary bg-clip-text text-transparent">Something Real</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              If you're in the music industry and serious about what's next — whether you're signing artists, scaling a label, or building a movement — David Townshend is the connector, curator, and cultural operator you need in your corner.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="h-14 px-10 text-sm font-black uppercase tracking-wider rounded-none text-black" style={{ background: "linear-gradient(90deg, #D4AF37, #f5cc40)", boxShadow: "0 0 24px rgba(212,175,55,0.35)" }} asChild>
                <Link href="/contact">Book a Call <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-10 text-sm font-bold uppercase tracking-wider rounded-none border-border hover:border-primary/50" asChild>
                <Link href="/work-with-david">How I Work</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
