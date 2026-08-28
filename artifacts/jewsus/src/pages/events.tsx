import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import eventsData from "@/data/events.json";
import davidPhoto from "/david-townshend.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const CATEGORY_COLORS: Record<string, string> = {
  "Live Performance": "bg-amber-500/20 text-amber-400 border-amber-500/30",
  "Freestyle / Collaboration": "bg-amber-500/20 text-amber-400 border-amber-500/30",
  "Live Set": "bg-amber-500/20 text-amber-400 border-amber-500/30",
  "Media Interview": "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "Milestone": "bg-green-500/20 text-green-400 border-green-500/30",
  "Archival": "bg-zinc-500/20 text-zinc-400 border-zinc-500/30",
  "Health & Consciousness": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  "Culture & Arts": "bg-purple-500/20 text-purple-400 border-purple-500/30",
  "Arts & Culture": "bg-purple-500/20 text-purple-400 border-purple-500/30",
  "Health & Performance": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  "Culture & Community": "bg-orange-500/20 text-orange-400 border-orange-500/30",
};

function YouTubeEmbed({ youtubeId, title }: { youtubeId: string; title: string }) {
  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-border/40 bg-black">
      <iframe
        src={`https://www.youtube.com/embed/${youtubeId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
}

function InstagramLink({ url, label }: { url: string; label: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-purple-900/40 to-pink-900/30 border border-purple-500/30 rounded-xl hover:border-purple-400/60 transition-all group"
    >
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-pink-400 shrink-0" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
      <span className="text-sm font-medium text-foreground/90 group-hover:text-white transition-colors">{label}</span>
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-muted-foreground group-hover:text-primary ml-auto transition-colors" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    </a>
  );
}

export default function Events() {
  const {
    impactStats,
    pastPerformances,
    mediaAppearances,
    musicVideos,
    attendedEvents,
  } = eventsData as any;

  const featured = pastPerformances.filter((p: any) => p.featured);
  const nonFeatured = pastPerformances.filter((p: any) => !p.featured);

  return (
    <>
      <Helmet>
        <title>EPK & Events | JEWSUS — David Townshend</title>
        <meta
          name="description"
          content="Electronic Press Kit for JEWSUS (David Townshend). Past performances, media appearances, millions of views, and event history."
        />
      </Helmet>

      {/* ─── HERO / EPK HEADER ─── */}
      <section className="pt-24 pb-16 px-4 bg-background border-b border-border/30">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">

            {/* Profile photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="shrink-0"
            >
              <div className="w-52 h-64 md:w-64 md:h-80 rounded-2xl overflow-hidden border-2 border-primary/40 shadow-2xl shadow-primary/10">
                <img
                  src={davidPhoto}
                  alt="David Townshend"
                  className="w-full h-full object-cover object-[center_30%]"
                />
              </div>
            </motion.div>

            {/* Bio block */}
            <div className="flex-1">
              <motion.p
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-3"
              >
                Electronic Press Kit
              </motion.p>
              <motion.h1
                initial="hidden"
                animate="visible"
                custom={1}
                variants={fadeUp}
                className="text-5xl md:text-7xl font-black tracking-tight uppercase mb-4"
              >
                JEWSUS
              </motion.h1>
              <motion.p
                initial="hidden"
                animate="visible"
                custom={2}
                variants={fadeUp}
                className="text-xl text-muted-foreground mb-2 font-medium"
              >
                David Townshend
              </motion.p>
              <motion.p
                initial="hidden"
                animate="visible"
                custom={3}
                variants={fadeUp}
                className="text-muted-foreground/60 text-xs uppercase tracking-widest mb-6"
              >
                Conscious Hip-Hop Artist · Founder, The Spider Network · Journalist, Biohack Yourself Media
              </motion.p>
              <motion.p
                initial="hidden"
                animate="visible"
                custom={4}
                variants={fadeUp}
                className="text-foreground/80 leading-relaxed max-w-xl mb-8"
              >
                JEWSUS is the artist project of David Townshend — a conscious hip-hop artist whose work sits at the intersection of music, biohacking, culture, and community. His music has generated over 10 million total views and sparked more than 3,000 organic reels made by fans and creators using his sound — led by "Nectar Drop," featured in his Instagram bio, which crossed 1 million views on its own.
              </motion.p>

              {/* Impact stats */}
              <motion.div
                initial="hidden"
                animate="visible"
                custom={5}
                variants={fadeUp}
                className="grid grid-cols-2 sm:grid-cols-4 gap-4"
              >
                {impactStats.map((stat: any) => (
                  <div
                    key={stat.label}
                    className="bg-card border border-border/40 rounded-xl p-4 text-center"
                  >
                    <div className="text-2xl font-black text-primary mb-1">{stat.value}</div>
                    <div className="text-xs text-muted-foreground leading-tight">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── THE NAME / ORIGIN STORY ─── */}
      <section className="py-24 px-4 bg-card/20 border-b border-border/30">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-12 text-center"
          >
            <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-3">The Name & The Mission</p>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">What Is JEWSUS?</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              variants={fadeUp}
              className="space-y-6"
            >
              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-bold uppercase tracking-tight mb-3">The Origin</h3>
                <p className="text-muted-foreground leading-relaxed">
                  David Townshend grew up walking the line between two worlds — raised half Jewish and half Christian. Rather than choosing a side, he chose a deeper question: <em className="text-foreground">what is the source beneath all of it?</em>
                </p>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                JEWSUS is the synthesis of that journey. The name holds both traditions without erasing either — a bridge built from personal history, and a declaration that truth does not belong to any single lineage. It is not a provocation. It is an invitation.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                At its core, the mission is to return to the source — to the teachings of love, unity, and redemption that Christ embodied — while remaining radically open and respectful to all religions, cultures, and backgrounds. Every person carries a piece of the truth. JEWSUS is the music that honors that.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
              variants={fadeUp}
              className="space-y-6"
            >
              <div className="border-l-4 border-primary/40 pl-6">
                <h3 className="text-xl font-bold uppercase tracking-tight mb-3">The Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  The ultimate goal is human unification. Not through dogma or division, but through resonance — music so deeply rooted in universal truth that any person, regardless of faith, background, or belief, can feel it in their body and recognize it in their own story.
                </p>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Conscious hip-hop is the vehicle. The frequency, the lyricism, the intentionality of the craft — these are not aesthetic choices. They are transmissions. Every track is engineered to shift state, break programming, and remind the listener of who they actually are beneath the conditioning.
              </p>
              <div className="bg-card border border-border/50 p-6">
                <p className="text-foreground font-medium text-lg leading-relaxed italic">
                  "The goal is timeless pieces. Songs that a grandmother and her grandchild both feel. Music that crosses every wall we've been told we can't cross."
                </p>
                <p className="text-primary text-xs font-bold uppercase tracking-widest mt-3">— David Townshend / JEWSUS</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── IMPACT CALLOUT ─── */}
      <section className="py-10 px-4 bg-primary/5 border-b border-primary/20">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex flex-col md:flex-row items-center gap-4 md:gap-12 text-center md:text-left"
          >
            <div className="shrink-0">
              <div className="text-5xl font-black text-primary">1M+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-widest">Total Views</div>
            </div>
            <div className="w-px h-12 bg-border/40 hidden md:block" />
            <p className="text-foreground/70 leading-relaxed max-w-2xl">
              Nectar Drop generated over <strong className="text-foreground">1,000,000 views</strong> across platforms and <strong className="text-foreground">268,103 Spotify plays</strong> — proof that conscious hip-hop can move at scale. Combined with 13.1K monthly listeners and growing, JEWSUS is one of the most impactful independent artists in the conscious music space.
            </p>
            <div className="shrink-0 md:ml-auto">
              <Link href="/contact" className="px-6 py-3 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm rounded-xl hover:bg-primary/90 transition-colors whitespace-nowrap">
                Book a Call
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FEATURED PERFORMANCES ─── */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-12"
          >
            <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-2">Live Record</p>
            <h2 className="text-4xl font-black tracking-tight uppercase">Featured Performances</h2>
            <div className="w-16 h-px bg-primary mt-4" />
          </motion.div>

          <div className="space-y-20">
            {featured.map((perf: any, i: number) => (
              <motion.div
                key={perf.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className={`grid md:grid-cols-2 gap-10 items-start ${i % 2 === 1 ? "md:[&>*:first-child]:order-last" : ""}`}
              >
                {/* Media */}
                <div>
                  {perf.embedType === "youtube" && perf.youtubeId ? (
                    <YouTubeEmbed youtubeId={perf.youtubeId} title={perf.title} />
                  ) : perf.instagramUrl ? (
                    <div className="bg-card border border-border/40 rounded-2xl p-8 h-full flex flex-col justify-between">
                      <div>
                        <p className="text-lg text-foreground/70 leading-relaxed italic mb-6">"{perf.description}"</p>
                        <p className="text-primary text-sm font-medium mb-6">{perf.context}</p>
                      </div>
                      <InstagramLink url={perf.instagramUrl} label={`Watch — ${perf.title}`} />
                    </div>
                  ) : null}
                </div>

                {/* Info */}
                <div>
                  <span className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border mb-4 ${CATEGORY_COLORS[perf.type] ?? "bg-muted/20 text-muted-foreground border-border"}`}>
                    {perf.type}
                  </span>
                  <h3 className="text-3xl font-black tracking-tight uppercase mb-3">{perf.title}</h3>
                  {perf.context && (
                    <p className="text-primary text-sm font-medium mb-4">{perf.context}</p>
                  )}
                  <p className="text-muted-foreground leading-relaxed text-lg">{perf.description}</p>

                  {perf.youtubeUrl && perf.embedType !== "youtube" && (
                    <a href={perf.youtubeUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-block mt-4 text-sm text-primary hover:underline">
                      Watch on YouTube
                    </a>
                  )}
                  {perf.instagramUrl && perf.embedType === "youtube" && (
                    <a href={perf.instagramUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-block mt-4 ml-4 text-sm text-muted-foreground hover:text-primary">
                      Also on Instagram
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional performances grid */}
          {nonFeatured.length > 0 && (
            <>
              <div className="mt-16 mb-8">
                <h3 className="text-2xl font-black tracking-tight uppercase text-foreground/60">More Performances</h3>
                <div className="w-12 h-px bg-border mt-2" />
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {nonFeatured.map((perf: any, i: number) => (
                  <motion.div
                    key={perf.id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={i}
                    variants={fadeUp}
                    className="bg-card border border-border/40 rounded-2xl overflow-hidden"
                  >
                    {perf.youtubeId && (
                      <YouTubeEmbed youtubeId={perf.youtubeId} title={perf.title} />
                    )}
                    <div className="p-6">
                      <span className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border mb-3 ${CATEGORY_COLORS[perf.type] ?? "bg-muted/20 text-muted-foreground border-border"}`}>
                        {perf.type}
                      </span>
                      <h3 className="text-xl font-black tracking-tight uppercase mb-2">{perf.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{perf.description}</p>
                      {perf.youtubeUrl && (
                        <a href={perf.youtubeUrl} target="_blank" rel="noopener noreferrer"
                          className="inline-block mt-4 text-sm font-medium text-primary hover:underline">
                          Watch on YouTube
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* ─── MUSIC VIDEOS WITH THUMBNAILS ─── */}
      <section className="py-20 px-4 bg-card/30 border-y border-border/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-12"
          >
            <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-2">Catalog</p>
            <h2 className="text-4xl font-black tracking-tight uppercase">Official Music Videos</h2>
            <p className="text-muted-foreground mt-2">
              Nectar Drop alone generated <strong className="text-foreground">over 1,000,000 views</strong> across platforms — with <strong className="text-foreground">268,103 Spotify plays</strong>.
            </p>
            <div className="w-16 h-px bg-primary mt-4" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {musicVideos.map((video: any, i: number) => (
              <motion.div
                key={video.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i * 0.5}
                variants={fadeUp}
                className="bg-card border border-border/40 rounded-2xl overflow-hidden hover:border-primary/30 transition-colors group"
              >
                <div className="relative aspect-video bg-black">
                  <img
                    src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity"
                  />
                  <a
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 flex items-center justify-center"
                    aria-label={`Watch ${video.title} on YouTube`}
                  >
                    <div className="w-14 h-14 bg-black/60 border-2 border-white/40 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-primary/80 group-hover:border-primary transition-all">
                      <svg viewBox="0 0 24 24" className="w-6 h-6 text-white ml-1" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </a>
                  {video.stats && (
                    <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-primary text-xs font-bold">1M+ Views</span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-black uppercase tracking-tight text-base mb-1">{video.title}</h3>
                  {video.stats && (
                    <p className="text-primary text-xs font-medium mb-2">{video.stats}</p>
                  )}
                  <a
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-3 h-3" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                    Watch on YouTube
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MEDIA APPEARANCES ─── */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-12"
          >
            <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-2">Press & Media</p>
            <h2 className="text-4xl font-black tracking-tight uppercase">Media Appearances & Milestones</h2>
            <div className="w-16 h-px bg-primary mt-4" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {mediaAppearances.map((item: any, i: number) => (
              <motion.div
                key={item.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="bg-card border border-border/40 rounded-2xl p-6 hover:border-primary/30 transition-colors flex flex-col"
              >
                <span className={`inline-block self-start text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border mb-4 ${CATEGORY_COLORS[item.type] ?? "bg-muted/20 text-muted-foreground border-border"}`}>
                  {item.type}
                </span>
                <h3 className="text-lg font-black uppercase tracking-tight mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">{item.description}</p>
                {item.instagramUrl && (
                  <InstagramLink url={item.instagramUrl} label="Watch on Instagram" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EVENTS ATTENDED ─── */}
      <section className="py-20 px-4 bg-card/30 border-y border-border/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-12"
          >
            <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-2">Presence & Positioning</p>
            <h2 className="text-4xl font-black tracking-tight uppercase">Events Attended & Featured At</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl">
              Beyond performances, David Townshend operates in rooms that matter — conferences, summits, festivals, and private gatherings at the frontier of culture, health, and business.
            </p>
            <div className="w-16 h-px bg-primary mt-4" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {attendedEvents.map((event: any, i: number) => (
              <motion.div
                key={event.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i * 0.5}
                variants={fadeUp}
                className="bg-card border border-border/40 rounded-2xl p-6 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start justify-between mb-4 gap-2">
                  <span className={`inline-block text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-full border shrink-0 ${CATEGORY_COLORS[event.category] ?? "bg-muted/20 text-muted-foreground border-border"}`}>
                    {event.category}
                  </span>
                  <span className="text-xs text-primary font-bold uppercase tracking-wider text-right">{event.role}</span>
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight mb-2">{event.name}</h3>
                {event.location && (
                  <p className="text-xs text-muted-foreground/60 uppercase tracking-wider mb-2">{event.location}</p>
                )}
                <p className="text-muted-foreground text-sm leading-relaxed">{event.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BOOKING CTA ─── */}
      <section className="py-24 px-4 bg-background text-center">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-4">Book David</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase mb-6">
              Bring JEWSUS<br />
              <span className="text-primary">To Your Stage</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              For performance bookings, event collaborations, speaking engagements, or media partnerships — start with a conversation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm rounded-xl hover:bg-primary/90 transition-colors"
              >
                Book a Call
              </Link>
              <Link
                href="/speaking-events"
                className="px-8 py-4 border border-border text-foreground font-bold uppercase tracking-widest text-sm rounded-xl hover:border-primary hover:text-primary transition-colors"
              >
                Speaking & Events
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
