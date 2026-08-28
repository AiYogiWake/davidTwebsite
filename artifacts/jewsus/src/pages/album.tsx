import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlayCircle, Music, Star } from "lucide-react";
import songsData from "@/data/songs.json";
import videosData from "@/data/videos.json";

export default function Album() {
  const featuredVideoIds = [
    "nectar-drop-mv",
    "lavender-dream-mv",
    "ones-weve-been-waiting-for-mv"
  ];

  const featuredVideos = videosData.officialMusicVideos.filter(v => 
    featuredVideoIds.includes(v.id) || v.title === "Take A Moment"
  );

  return (
    <>
      <Helmet>
        <title>Part of the Source | JEWSUS</title>
        <meta name="description" content="The album that transforms. A spiritual and sonic journey by JEWSUS." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=1200" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MusicAlbum",
            "name": "Part of the Source",
            "byArtist": {
              "@type": "Person",
              "name": "JEWSUS"
            }
          })}
        </script>
      </Helmet>

      {/* Album Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="aspect-square bg-card border border-border/50 rounded-2xl shadow-2xl overflow-hidden relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-background flex items-center justify-center p-8 text-center">
                <h1 className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-foreground to-muted-foreground opacity-30 group-hover:opacity-50 transition-opacity">
                  PART OF THE SOURCE
                </h1>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-widest uppercase mb-6 border border-primary/20">
                <Star size={14} /> The Album
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">Part of the Source</h1>
              
              <div className="space-y-6 text-lg text-muted-foreground mb-10">
                <p>
                  "Part of the Source" is not just a collection of songs; it is a spiritual and sonic journey — a definitive return to origin, to source consciousness, and to the authentic self.
                </p>
                <p>
                  Where hip-hop meets healing frequencies and spoken word meets ceremony, every track acts as a portal. It cuts through the noise of the modern world, delivering pure intention over hypnotic production.
                </p>
                <p>
                  This is music designed to awaken. To challenge. To heal.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                  <a href="https://music.apple.com/us/album/part-of-the-source/1832042140" target="_blank" rel="noreferrer">
                    <Music className="mr-2 h-5 w-5" /> Apple Music
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10" asChild>
                  <a href="https://open.spotify.com/artist/4jg6IGGUnrIEqL9PCXpwVq?si=qsPBVOs2Q06klVFgq3uj1A" target="_blank" rel="noreferrer">
                    Stream on Spotify
                  </a>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <a href="https://on.soundcloud.com/Pwjy7U1XhVIQIT5An7" target="_blank" rel="noreferrer">
                    SoundCloud
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Proof & Stats */}
      <section className="py-16 bg-card/50 border-y border-border/40">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-background/50 border-primary/20 backdrop-blur">
              <CardContent className="p-8 text-center">
                <div className="text-5xl font-black text-primary mb-2">{songsData.stats.monthlyListeners}</div>
                <div className="text-xl font-medium tracking-wide uppercase text-muted-foreground">Monthly Listeners</div>
              </CardContent>
            </Card>
            <Card className="bg-background/50 border-primary/20 backdrop-blur">
              <CardContent className="p-8 text-center">
                <div className="text-5xl font-black text-primary mb-2">{songsData.stats.nectarDropPlays}</div>
                <div className="text-xl font-medium tracking-wide uppercase text-muted-foreground">Nectar Drop Plays</div>
              </CardContent>
            </Card>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-6 opacity-60">
            {songsData.stats.disclaimer}
          </p>
        </div>
      </section>

      {/* Tracklist & Videos */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-bold tracking-tight mb-8 flex items-center gap-4">
                <span className="w-8 h-1 bg-primary"></span>
                TRACKLIST
              </h2>
              <div className="space-y-4">
                {songsData.tracklist.map((track, i) => (
                  <div key={i} className="flex items-center gap-6 p-4 rounded-lg hover:bg-card/50 transition-colors border border-transparent hover:border-border">
                    <span className="text-2xl font-black text-muted-foreground/30 w-8 text-right">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-lg font-medium">{track}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold tracking-tight mb-8 flex items-center gap-4">
                <span className="w-8 h-1 bg-primary"></span>
                VISUALS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {featuredVideos.map((video) => (
                  <a 
                    key={video.id}
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative aspect-video rounded-xl overflow-hidden bg-card border border-border"
                  >
                    <img 
                      src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                      alt={video.title}
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center text-primary-foreground transform scale-90 group-hover:scale-100 transition-transform duration-300 shadow-xl">
                        <PlayCircle size={32} className="ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-transparent">
                      <h3 className="font-bold text-lg">{video.title}</h3>
                    </div>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
