import { Helmet } from "react-helmet-async";
import { PlayCircle, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import videosData from "@/data/videos.json";

export default function Live() {
  const { livePerformances } = videosData;

  return (
    <>
      <Helmet>
        <title>Live Performances | JEWSUS</title>
        <meta name="description" content="Experience JEWSUS live. Tour dates, past performances, and booking." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=1200" />
      </Helmet>

      <section className="pt-32 pb-24 px-4 min-h-screen">
        <div className="container mx-auto max-w-6xl">
          
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16 border-b border-border/40 pb-12">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-7xl font-black tracking-tight uppercase mb-6">
                Live <span className="text-primary">Ceremony</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                A live performance is more than a show; it's a shared frequency. 
                From intimate song circles to festival stages, every set is designed to elevate the collective energy of the room.
              </p>
            </div>
            <Button size="lg" className="bg-primary text-primary-foreground h-14 px-8 text-lg font-bold" asChild>
              <Link href="/booking">Book Me for Your Event</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {livePerformances.map((video) => (
              <a 
                key={video.id}
                href={video.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-colors block"
              >
                <div className="aspect-video relative">
                  <img 
                    src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center text-primary-foreground transform scale-90 group-hover:scale-100 transition-transform duration-300 shadow-xl">
                      <PlayCircle size={28} className="ml-1" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl leading-tight mb-3">{video.title}</h3>
                  <div className="flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase">
                    <Calendar size={16} className="mr-2 text-primary" /> Performance Archive
                  </div>
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
