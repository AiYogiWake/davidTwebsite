import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Network, ArrowRight } from "lucide-react";
import statsData from "@/data/network-stats.json";
import testData from "@/data/testimonials.json";
import ericTrumpPhoto from "/david-eric-trump.png";

export default function SpiderNetwork() {
  const { stats, disclaimer } = statsData;
  const testimonialsTeaser = testData.testimonials.slice(0, 3);
  return (
    <>
      <Helmet>
        <title>Culture as Strategy | Spider Network</title>
        <meta name="description" content="JEWSUS is a branch of the Spider Network ecosystem. Music is not entertainment—it is infrastructure." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200" />
      </Helmet>

      <section className="pt-32 pb-24 px-4 min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
        {/* Abstract background web effect */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none flex items-center justify-center">
          <Network className="w-[800px] h-[800px] text-primary animate-pulse" strokeWidth={0.5} />
        </div>

        <div className="container mx-auto max-w-4xl relative z-10 text-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-widest uppercase mb-8 border border-primary/20">
            JEWSUS x Spider Network
          </div>
          
          <h1 className="text-4xl md:text-7xl font-black tracking-tight uppercase mb-12">
            Culture as <span className="text-primary">Strategy</span>
          </h1>

          <div className="space-y-8 text-xl md:text-2xl text-muted-foreground leading-relaxed text-left md:text-center mb-16">
            <p className="font-serif italic text-foreground text-2xl md:text-3xl">
              "Music is not entertainment — it is infrastructure."
            </p>
            <p>
              JEWSUS operates as a specialized branch of the <strong className="text-foreground">Spider Network</strong> ecosystem — a living web of conscious leaders, freedom advocates, creative disruptors, and community builders.
            </p>
            <p>
              We do not view art in isolation. Through music, live events, and media, this branch connects visionary artists to engaged audiences, bold ideas to cultural movements, and high-frequency culture to real-world change.
            </p>
          </div>

          <div className="bg-card/40 border border-border/50 rounded-2xl p-8 md:p-12 mb-16 backdrop-blur-sm text-left">
            <h3 className="text-2xl font-bold mb-4 border-l-4 border-primary pl-4 uppercase tracking-tight">Spider Network x Music</h3>
            <p className="text-muted-foreground text-lg">
              The Spider Network leverages cultural strategy to build resilient, decentralized communities. By integrating conscious hip-hop and transformative art into the broader network of advisory, media, and tech, we ensure that the message scales with impact. 
            </p>
          </div>

          <div className="border border-border/50 bg-background p-6 mb-16 text-center max-w-2xl mx-auto">
            <p className="font-bold uppercase tracking-widest text-sm text-primary">
              1,000+ vetted members. Scaling intentionally. Invite-only. Active participation required.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-24 text-center border-y border-border/30 py-12">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <div className="text-2xl md:text-3xl font-black mb-2 text-foreground">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mb-24 text-left">
            <h3 className="text-2xl font-bold uppercase tracking-tight mb-8 text-center border-b border-border/30 pb-4">What Members Are Saying</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {testimonialsTeaser.map(test => (
                <div key={test.id} className="bg-card border border-border p-6 flex flex-col justify-between">
                  <blockquote className="text-muted-foreground text-sm italic mb-6">"{test.quote}"</blockquote>
                  <div>
                    <div className="font-bold">{test.name}</div>
                    <div className="text-xs text-primary uppercase tracking-widest mt-1">{test.title}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Button variant="outline" className="uppercase tracking-widest text-xs font-bold rounded-none h-12" asChild>
                <Link href="/testimonials">Read All Testimonials</Link>
              </Button>
            </div>
          </div>

          {/* Credibility — In the Room */}
          <div className="mb-24">
            <h3 className="text-2xl font-bold uppercase tracking-tight mb-8 text-center border-b border-border/30 pb-4">In the Room</h3>
            <div className="flex flex-col md:flex-row gap-8 items-center bg-card border border-border/50 p-8 md:p-10">
              <div className="shrink-0">
                <div className="w-56 h-64 md:w-64 md:h-72 overflow-hidden border border-border/40 shadow-2xl shadow-black/40">
                  <img
                    src={ericTrumpPhoto}
                    alt="David Townshend with Eric Trump at Trump National Doral Miami"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <div>
                <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-3">Trump National Doral, Miami</p>
                <h4 className="text-2xl font-black uppercase tracking-tight mb-3">David Townshend with Eric Trump</h4>
                <p className="text-muted-foreground leading-relaxed">
                  The Spider Network places its members inside the rooms that matter. Founder David Townshend operates consistently at the intersection of high-level business, politics, media, and culture — bringing those relationships and that access directly into the network.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <blockquote className="text-2xl font-black tracking-tighter uppercase text-primary mb-10">
              "The music is the message.<br/>The message is the movement."
            </blockquote>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none group" asChild>
                <a href="https://thespider.site" target="_blank" rel="noreferrer">
                  Explore the Spider Network 
                  <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 font-bold uppercase tracking-wider rounded-none" asChild>
                <Link href="/contact">Book a Call</Link>
              </Button>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
