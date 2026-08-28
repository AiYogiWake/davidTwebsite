import { Helmet } from "react-helmet-async";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Play, Music } from "lucide-react";
import songsData from "@/data/songs.json";

export default function MusicCatalog() {
  const allSongs = songsData.catalog;
  
  const singles = allSongs.filter(s => s.type === "Single");
  const featured = allSongs.filter(s => s.type === "Featured");
  const popular = allSongs.filter(s => s.plays).sort((a, b) => {
    const playsA = parseInt((a.plays || "0").replace(/,/g, ''));
    const playsB = parseInt((b.plays || "0").replace(/,/g, ''));
    return playsB - playsA;
  });

  const renderSongCard = (song: typeof allSongs[0]) => (
    <div key={song.id} className="bg-card border border-border/50 hover:border-primary/50 transition-colors rounded-xl p-6 flex flex-col h-full">
      <div className="mb-4">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            {song.type}
          </span>
          {song.year && (
            <span className="text-xs text-muted-foreground">{song.year}</span>
          )}
        </div>
        <h3 className="text-xl font-bold leading-tight line-clamp-2">{song.title}</h3>
        {song.plays && (
          <div className="mt-2 text-sm text-muted-foreground font-medium">
            {song.plays} Plays
          </div>
        )}
      </div>
      
      <div className="mt-auto pt-6 flex flex-wrap gap-3">
        {song.spotifyUrl && (
          <Button variant="secondary" size="sm" className="w-full sm:w-auto" asChild>
            <a href={song.spotifyUrl} target="_blank" rel="noreferrer">
              <Play className="mr-2 h-4 w-4" /> Listen
            </a>
          </Button>
        )}
        {song.appleMusicUrl && (
          <Button size="sm" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90" asChild>
            <a href={song.appleMusicUrl} target="_blank" rel="noreferrer">
              <Music className="mr-2 h-4 w-4" /> Buy
            </a>
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Music Catalog | JEWSUS</title>
        <meta name="description" content="Explore the full music catalog, singles, and features by JEWSUS." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1200" />
      </Helmet>

      <section className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-10 uppercase text-center">
            Sonic <span className="text-primary">Archive</span>
          </h1>

          {/* Impact stats banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-card border border-border/50 p-6 text-center">
              <div className="text-4xl font-black text-primary mb-1">10M+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-widest">Total Video Views</div>
            </div>
            <div className="bg-card border border-border/50 p-6 text-center">
              <div className="text-4xl font-black text-primary mb-1">3,000+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-widest">Reels Made with JEWSUS Music</div>
            </div>
            <div className="bg-card border border-border/50 p-6 text-center">
              <div className="text-4xl font-black text-primary mb-1">1M+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-widest">Views — Nectar Drop</div>
            </div>
          </div>

          {/* Nectar Drop / reels callout */}
          <div className="mb-12 p-6 border border-primary/30 bg-primary/5 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-1">Featured Track</p>
              <p className="text-foreground font-bold text-lg leading-snug">
                "Nectar Drop" — pinned in the JEWSUS Instagram bio
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                Over 3,000 organic reels created by fans and creators using this sound. Browse them all on Instagram.
              </p>
            </div>
            <a
              href="https://www.instagram.com/reel/C4Dx8StuQKK/?igsh=ZzFyZmJsdGZxNTM0"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
              See on Instagram
            </a>
          </div>
        </div>
      </section>

      <section className="pb-24 px-4 min-h-[50vh]">
        <div className="container mx-auto max-w-6xl">
          <Tabs defaultValue="singles" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="bg-card/50 border border-border p-1 h-auto flex-wrap justify-center">
                <TabsTrigger value="singles" className="text-sm md:text-base py-3 px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Singles</TabsTrigger>
                <TabsTrigger value="featured" className="text-sm md:text-base py-3 px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Featured On</TabsTrigger>
                <TabsTrigger value="catalog" className="text-sm md:text-base py-3 px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Full Catalog</TabsTrigger>
                <TabsTrigger value="popular" className="text-sm md:text-base py-3 px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Popular</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="singles" className="mt-0 focus-visible:outline-none">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {singles.map(renderSongCard)}
              </div>
            </TabsContent>

            <TabsContent value="featured" className="mt-0 focus-visible:outline-none">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {featured.map(renderSongCard)}
              </div>
            </TabsContent>

            <TabsContent value="catalog" className="mt-0 focus-visible:outline-none">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {allSongs.map(renderSongCard)}
              </div>
            </TabsContent>

            <TabsContent value="popular" className="mt-0 focus-visible:outline-none">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {popular.map(renderSongCard)}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
}
