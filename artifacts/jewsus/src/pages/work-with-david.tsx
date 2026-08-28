import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function WorkWithDavid() {
  return (
    <>
      <Helmet>
        <title>Work With David Townshend | JEWSUS</title>
        <meta name="description" content="Select the path that fits your situation and goals." />
      </Helmet>

      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-5xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6"
          >
            Every engagement begins with a <span className="text-primary">conversation</span>.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground mb-10"
          >
            Select the path that fits your situation and goals.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button size="lg" className="h-14 px-8 font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none" asChild>
              <Link href="/contact">Book a Call</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Card 1 */}
            <div className="bg-card border border-border p-8 md:p-10 flex flex-col h-full group hover:border-primary/50 transition-colors">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">Community & Access</span>
                <h3 className="text-2xl font-bold uppercase tracking-tight">Spider Network</h3>
              </div>
              <p className="text-muted-foreground mb-8 flex-grow">
                Elite membership community. Gain access to high-level deal flow, strategic alliances, operator accountability, private events, and a curated resource vault.
              </p>
              <Button variant="outline" className="w-full justify-between h-12 uppercase tracking-widest text-xs font-bold rounded-none" asChild>
                <a href="https://thespider.site" target="_blank" rel="noopener noreferrer">
                  Explore the Network <ArrowRight className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </a>
              </Button>
            </div>

            {/* Card 2 */}
            <div className="bg-card border border-border p-8 md:p-10 flex flex-col h-full group hover:border-primary/50 transition-colors">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">Advisory & Implementation</span>
                <h3 className="text-2xl font-bold uppercase tracking-tight">Consulting & AI Systems</h3>
              </div>
              <p className="text-muted-foreground mb-8 flex-grow">
                Strategic advisory for founders and operators. Build scalable growth systems, deploy AI automation, sharpen positioning, and develop media/network leverage.
              </p>
              <Button variant="outline" className="w-full justify-between h-12 uppercase tracking-widest text-xs font-bold rounded-none" asChild>
                <Link href="/consulting-ai">
                  View Advisory Details <ArrowRight className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </Link>
              </Button>
            </div>

            {/* Card 3 */}
            <div className="bg-card border border-border p-8 md:p-10 flex flex-col h-full group hover:border-primary/50 transition-colors">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">Narrative & Reach</span>
                <h3 className="text-2xl font-bold uppercase tracking-tight">Media & Marketing</h3>
              </div>
              <p className="text-muted-foreground mb-8 flex-grow">
                Partner with Biohack Yourself Media for premium event press coverage, data-driven performance marketing, long-form content strategy, and narrative architecture.
              </p>
              <Button variant="outline" className="w-full justify-between h-12 uppercase tracking-widest text-xs font-bold rounded-none" asChild>
                <Link href="/media">
                  View Media Services <ArrowRight className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </Link>
              </Button>
            </div>

            {/* Card 4 */}
            <div className="bg-card border border-border p-8 md:p-10 flex flex-col h-full group hover:border-primary/50 transition-colors">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">Stage & Presence</span>
                <h3 className="text-2xl font-bold uppercase tracking-tight">Speaking & Events</h3>
              </div>
              <p className="text-muted-foreground mb-8 flex-grow">
                Book David as a keynote speaker, event host/moderator, or leverage his expertise in event curation, speaker lineup sourcing, and sponsor strategy.
              </p>
              <Button variant="outline" className="w-full justify-between h-12 uppercase tracking-widest text-xs font-bold rounded-none" asChild>
                <Link href="/speaking-events">
                  View Speaking Portfolio <ArrowRight className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </Link>
              </Button>
            </div>

          </div>
        </div>
      </section>

      <section className="py-24 bg-card/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-12 text-center">Which path is right for you?</h2>
          
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center p-6 border border-border bg-background">
              <p className="font-medium mb-4 sm:mb-0">Are you looking for high-caliber peers and proprietary deal flow?</p>
              <Link href="/spider-network" className="text-primary font-bold uppercase text-sm tracking-widest whitespace-nowrap flex items-center hover:underline">
                Spider Network <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-center p-6 border border-border bg-background">
              <p className="font-medium mb-4 sm:mb-0">Are you hitting operational bottlenecks and need strategic systems?</p>
              <Link href="/consulting-ai" className="text-primary font-bold uppercase text-sm tracking-widest whitespace-nowrap flex items-center hover:underline">
                Consulting & AI <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-center p-6 border border-border bg-background">
              <p className="font-medium mb-4 sm:mb-0">Do you need professional press coverage or narrative strategy?</p>
              <Link href="/media" className="text-primary font-bold uppercase text-sm tracking-widest whitespace-nowrap flex items-center hover:underline">
                Media & Marketing <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-center p-6 border border-border bg-background">
              <p className="font-medium mb-4 sm:mb-0">Are you programming an event and need a compelling speaker?</p>
              <Link href="/speaking-events" className="text-primary font-bold uppercase text-sm tracking-widest whitespace-nowrap flex items-center hover:underline">
                Speaking & Events <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 text-center px-4">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold uppercase mb-6">Still not sure?</h2>
          <p className="text-muted-foreground mb-10">Book a call and we will figure it out together.</p>
          <Button size="lg" className="h-14 px-10 text-base font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none" asChild>
            <Link href="/contact">Book a Call</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
