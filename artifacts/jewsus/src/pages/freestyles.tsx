import { Helmet } from "react-helmet-async";
import { PlayCircle, Instagram } from "lucide-react";
import videosData from "@/data/videos.json";

export default function Freestyles() {
  const { freestyles, instagramReels } = videosData;
  
  const featuredReelIds = [
    "harry-mack-freestyle",
    "maps-cypher-thousands",
    "fungi-flows-freestyle",
    "maejor-interview"
  ];
  
  const relevantReels = instagramReels.filter(r => featuredReelIds.includes(r.id));

  return (
    <>
      <Helmet>
        <title>Freestyles & Cyphers | JEWSUS</title>
        <meta name="description" content="Master freestyler JEWSUS. Cyphers from MAPS conferences, Art Basel, and beyond." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1493225457124-a1a2a5f5f4b5?auto=format&fit=crop&q=80&w=1200" />
      </Helmet>

      <section className="pt-32 pb-24 px-4 min-h-screen">
        <div className="container mx-auto max-w-6xl">
          
          <div className="max-w-3xl mb-20">
            <h1 className="text-4xl md:text-7xl font-black tracking-tight uppercase mb-8">
              The <span className="text-primary">Flow State</span>
            </h1>
            <div className="space-y-6 text-xl text-muted-foreground leading-relaxed">
              <p>
                Freestyling is the ultimate practice of presence. It requires total surrender to the moment, letting the subconscious channel truth directly into rhythm.
              </p>
              <p>
                As a master freestyler, JEWSUS has battled and commanded cyphers everywhere from the MAPS Psychedelic Science Conference to Art Basel and underground Miami stages. 
                It's not just about rhyming words — it's about reading the energy of the crowd and weaving it into the flow.
              </p>
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl font-bold tracking-tight mb-10 flex items-center gap-4">
              <span className="w-8 h-1 bg-primary"></span>
              CYPHER HIGHLIGHTS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relevantReels.map(reel => (
                <a 
                  key={reel.id}
                  href={reel.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-card border border-border hover:border-primary/50 transition-all rounded-xl p-8 flex flex-col items-center text-center h-full relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10 flex flex-col items-center h-full">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-xl">
                      <Instagram size={32} />
                    </div>
                    <h3 className="font-bold text-xl mb-6 flex-1">{reel.title}</h3>
                    <div className="text-sm font-bold tracking-widest text-muted-foreground uppercase group-hover:text-primary transition-colors">
                      Watch on Instagram
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-10 flex items-center gap-4">
              <span className="w-8 h-1 bg-primary"></span>
              THE ARCHIVE
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {freestyles.map((video) => (
                <a 
                  key={video.id}
                  href={video.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative aspect-video rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-colors block"
                >
                  <img 
                    src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-background/30 group-hover:bg-transparent transition-colors duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center text-primary-foreground transform scale-90 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
                      <PlayCircle size={32} className="ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-background via-background/80 to-transparent">
                    <h3 className="font-bold text-lg leading-tight">{video.title}</h3>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
