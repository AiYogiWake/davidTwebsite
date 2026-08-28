import { Helmet } from "react-helmet-async";
import { PlayCircle, Instagram } from "lucide-react";
import videosData from "@/data/videos.json";

export default function Videos() {
  const { officialMusicVideos, livePerformances, freestyles, instagramReels } = videosData;

  const VideoCard = ({ video }: { video: any }) => (
    <a 
      href={video.youtubeUrl}
      target="_blank"
      rel="noreferrer"
      className="group relative aspect-video rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-colors block"
    >
      <img 
        src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
        alt={video.title}
        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-background/30 group-hover:bg-transparent transition-colors duration-500" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center text-primary-foreground transform scale-90 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
          <PlayCircle size={32} className="ml-1" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-background via-background/80 to-transparent">
        <div className="text-xs uppercase tracking-widest text-primary font-bold mb-1">{video.type}</div>
        <h3 className="font-bold text-lg leading-tight">{video.title}</h3>
      </div>
    </a>
  );

  const ReelCard = ({ reel }: { reel: any }) => (
    <a 
      href={reel.url}
      target="_blank"
      rel="noreferrer"
      className="group bg-card border border-border hover:border-primary/50 transition-all rounded-xl p-6 flex flex-col items-center text-center h-full"
    >
      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-lg">
        <Instagram size={24} />
      </div>
      <h3 className="font-bold text-lg mb-4 flex-1">{reel.title}</h3>
      <div className="text-sm font-semibold tracking-wider text-muted-foreground uppercase group-hover:text-primary transition-colors">
        Watch on Instagram
      </div>
    </a>
  );

  return (
    <>
      <Helmet>
        <title>Videos | JEWSUS</title>
        <meta name="description" content="Watch official music videos, live performances, and freestyles by JEWSUS." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=80&w=1200" />
      </Helmet>

      <section className="pt-32 pb-24 px-4">
        <div className="container mx-auto max-w-7xl space-y-32">
          
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase mb-6">Visual <span className="text-primary">Frequency</span></h1>
            <p className="text-xl text-muted-foreground">The visual transmission of the source material.</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-10 flex items-center gap-4">
              <span className="w-8 h-1 bg-primary"></span>
              OFFICIAL MUSIC VIDEOS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {officialMusicVideos.map(v => <VideoCard key={v.id} video={v} />)}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-10 flex items-center gap-4">
              <span className="w-8 h-1 bg-primary"></span>
              LIVE PERFORMANCES
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {livePerformances.map(v => <VideoCard key={v.id} video={v} />)}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-10 flex items-center gap-4">
              <span className="w-8 h-1 bg-primary"></span>
              FREESTYLES
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {freestyles.map(v => <VideoCard key={v.id} video={v} />)}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-10 flex items-center gap-4">
              <span className="w-8 h-1 bg-primary"></span>
              INSTAGRAM REELS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {instagramReels.map(r => <ReelCard key={r.id} reel={r} />)}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
