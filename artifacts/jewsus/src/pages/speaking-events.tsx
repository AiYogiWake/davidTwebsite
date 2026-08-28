import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function SpeakingEvents() {
  return (
    <>
      <Helmet>
        <title>Speaking & Events | David Townshend</title>
        <meta name="description" content="In the room. On the stage. Behind the scene." />
      </Helmet>

      <section className="pt-32 pb-20 px-4 bg-background">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6"
          >
            In the Room.<br/>On the Stage.<br/><span className="text-primary">Behind the Scene.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-3xl mx-auto"
          >
            Whether delivering a keynote, moderating complex discourse, or architecting the event itself, David brings a rigorous standard to live environments.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Button size="lg" className="h-14 px-8 font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none" asChild>
              <Link href="/contact">Speaking Inquiry</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-card/20 px-4 border-y border-border/30">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-16 text-center">Core Topics</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-l border-primary pl-6 py-2">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-2">Music as a Biohack</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                How sound, frequency, and rhythm function as performance technology. A breakdown of how operators can use auditory input to shift state, enhance focus, and manage physiological stress.
              </p>
            </div>
            
            <div className="border-l border-primary pl-6 py-2">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-2">The Spider Network Model</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                How intentional community design creates compounding business value. Lessons on curation, accountability, and building high-leverage ecosystems over traditional transactional networks.
              </p>
            </div>

            <div className="border-l border-primary pl-6 py-2">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-2">AI Systems for Serious Operators</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                How to integrate artificial intelligence without disrupting operations. A pragmatic look at why now is the window to build leverage, and the specific architectures that actually work.
              </p>
            </div>

            <div className="border-l border-primary pl-6 py-2">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-2">Conscious Leadership in Practice</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                What it means to lead with both uncompromising performance and deep purpose. Moving beyond the philosophy to build organizations that embody these principles daily.
              </p>
            </div>

            <div className="border-l border-primary pl-6 py-2">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-2">Media Leverage for Founders</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                How to build narrative capital. A masterclass on using media strategy not just for marketing, but as a primary business development and authority-building tool.
              </p>
            </div>

            <div className="border-l border-primary pl-6 py-2">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-2">Community as Infrastructure</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Why building the right room is often more valuable than building the right product. The mechanics of assembling people with intention and designing spaces for serendipity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-12 text-center">Engagement Roles</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-card border border-border p-6 text-center">
              <h4 className="font-bold uppercase tracking-wider">Keynote Speaker</h4>
            </div>
            <div className="bg-card border border-border p-6 text-center">
              <h4 className="font-bold uppercase tracking-wider">Host / Moderator</h4>
            </div>
            <div className="bg-card border border-border p-6 text-center">
              <h4 className="font-bold uppercase tracking-wider">Event Curator</h4>
            </div>
            <div className="bg-card border border-border p-6 text-center">
              <h4 className="font-bold uppercase tracking-wider">Lineup Sourcing</h4>
            </div>
            <div className="bg-card border border-border p-6 text-center">
              <h4 className="font-bold uppercase tracking-wider">Sponsor Strategy</h4>
            </div>
            <div className="bg-card border border-border p-6 text-center">
              <h4 className="font-bold uppercase tracking-wider">On-Site Media</h4>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card/20 px-4 border-y border-border/30">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold uppercase tracking-tight mb-10 text-muted-foreground">Featured In Rooms Across The Culture</h2>
          
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-6 py-3 border border-border/50 bg-background text-sm font-bold uppercase tracking-widest">MAPS Conference</span>
            <span className="px-6 py-3 border border-border/50 bg-background text-sm font-bold uppercase tracking-widest">Art Basel Events</span>
            <span className="px-6 py-3 border border-border/50 bg-background text-sm font-bold uppercase tracking-widest">Biohack Yourself Summits</span>
            <span className="px-6 py-3 border border-border/50 bg-background text-sm font-bold uppercase tracking-widest">Envision Festival</span>
            <span className="px-6 py-3 border border-border/50 bg-background text-sm font-bold uppercase tracking-widest">Diwali Festival</span>
          </div>
        </div>
      </section>

      <section className="py-24 text-center px-4">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold uppercase mb-6">Ready to discuss your event?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="h-14 px-8 font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none" asChild>
              <Link href="/contact">Submit Inquiry</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
