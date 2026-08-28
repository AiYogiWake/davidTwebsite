import { Helmet } from "react-helmet-async";
import { PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Press() {
  return (
    <>
      <Helmet>
        <title>Press & Interviews | JEWSUS</title>
        <meta name="description" content="Interviews, press, and conversations on music as performance technology." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1200" />
      </Helmet>

      <section className="pt-32 pb-24 px-4 min-h-screen">
        <div className="container mx-auto max-w-5xl">
          
          <h1 className="text-4xl md:text-7xl font-black tracking-tight uppercase mb-20 text-center">
            Music as <span className="text-primary">Performance Technology</span>
          </h1>

          <div className="bg-card/50 border border-border/50 rounded-2xl overflow-hidden mb-24">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="text-primary font-bold tracking-widest text-sm mb-4 uppercase">Featured Conversation</div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">The LJ FINO Interview</h2>
                <div className="space-y-4 text-muted-foreground mb-8">
                  <p>
                    JEWSUS sat down with LJ FINO — Lara Trump's manager and a key connector in the freedom artist movement — at Trump National Golf Club to discuss the intersection of music, performance, and identity.
                  </p>
                  <p>
                    The conversation touched on biohacking through music, working with Hi Rez, the J6 Prison Choir, and the responsibility of artists standing at the frontier of conscious performance culture.
                  </p>
                </div>
                <Button className="w-fit bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                  <a href="https://www.instagram.com/reel/DR41Nf5COJf/?igsh=emdpNDE4bXNjZTNy" target="_blank" rel="noreferrer">
                    Watch Interview <PlayCircle className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
              <div className="relative bg-muted/20 min-h-[300px]">
                {/* Visual placeholder for the interview */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background/50 to-background flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full border border-primary/30 flex items-center justify-center">
                    <PlayCircle className="h-10 w-10 text-primary/50" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-6 h-1 bg-primary"></span>
                Biohacking Through Music
              </h3>
              <div className="space-y-4 text-muted-foreground text-lg">
                <p>
                  Sound is not passive. It is a direct input to the nervous system. When we treat music as performance technology, we recognize that frequency, rhythm, and intention are tools for optimizing the human machine.
                </p>
                <p>
                  Conscious hip-hop operates as a cognitive biohack—delivering high-density philosophical concepts via infectious rhythms that bypass mental resistance. It builds mental clarity, emotional resilience, and an undeniable drive toward peak performance.
                </p>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-6 h-1 bg-primary"></span>
                The MAEJOR Conversation
              </h3>
              <a 
                href="https://www.instagram.com/reel/DLc9KYaAxyj/?igsh=MWVzMWp1dnN6c203Ng=="
                target="_blank"
                rel="noreferrer"
                className="block group bg-card border border-border hover:border-primary/50 transition-all rounded-xl p-8"
              >
                <div className="flex items-start gap-6">
                  <div className="bg-primary/10 p-4 rounded-full text-primary shrink-0 group-hover:scale-110 transition-transform">
                    <PlayCircle size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Connecting Frequencies</h4>
                    <p className="text-muted-foreground mb-4">
                      Discussing intentionality in music and the healing power of 432Hz with multi-platinum producer and artist MAEJOR.
                    </p>
                    <span className="text-sm font-bold text-primary tracking-wider uppercase group-hover:underline">Watch Reel</span>
                  </div>
                </div>
              </a>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
