import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import davidPhoto from "/david-townshend-2.png";

export default function ConsultingAI() {
  return (
    <>
      <Helmet>
        <title>Consulting & AI Systems | David Townshend</title>
        <meta name="description" content="Strategic advisory, systems architecture, and AI automation for serious operators." />
      </Helmet>

      <section className="pt-24 pb-20 px-4 bg-background border-b border-border/30">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center lg:items-start">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="shrink-0 order-2 lg:order-none"
            >
              <div className="w-52 h-68 lg:w-64 lg:h-80 rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl shadow-black/40">
                <img
                  src={davidPhoto}
                  alt="David Townshend"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>

            {/* Text */}
            <div className="flex-1">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-4"
              >
                Advisory & Systems
              </motion.p>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6"
              >
                From Chaos to Clarity.<br/><span className="text-primary">From Plateaus to Scale.</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl"
              >
                Strategic advisory, systems architecture, and AI automation for serious operators who are ready to build leverage and reclaim their time.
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
          </div>
        </div>
      </section>

      <section className="py-24 bg-card/30 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold uppercase tracking-tight mb-8">The Symptoms of Poor Infrastructure</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2.5 shrink-0" />
                  <p className="text-lg"><span className="font-bold">Operational Chaos:</span> Is your team dropping balls because processes only exist in your head?</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2.5 shrink-0" />
                  <p className="text-lg"><span className="font-bold">Growth Plateaus:</span> Have you hit a revenue ceiling you cannot break through with raw effort alone?</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2.5 shrink-0" />
                  <p className="text-lg"><span className="font-bold">Low Leverage:</span> Are highly-paid humans doing repetitive work that software should handle?</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2.5 shrink-0" />
                  <p className="text-lg"><span className="font-bold">The Founder Bottleneck:</span> Are you the final approver on too many trivial decisions?</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2.5 shrink-0" />
                  <p className="text-lg"><span className="font-bold">Weak Positioning:</span> Is your brand blending in rather than dictating the terms of the market?</p>
                </div>
              </div>
            </div>
            
            <div className="bg-background p-10 border border-border shadow-2xl">
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-6 text-primary">The Solutions</h3>
              <ul className="space-y-4">
                <li className="flex items-center justify-between border-b border-border/50 pb-4">
                  <span className="font-bold text-lg">Strategy Clarity</span>
                  <span className="text-muted-foreground">Defining the exact path forward</span>
                </li>
                <li className="flex items-center justify-between border-b border-border/50 pb-4">
                  <span className="font-bold text-lg">Systems Architecture</span>
                  <span className="text-muted-foreground">Building processes that scale</span>
                </li>
                <li className="flex items-center justify-between border-b border-border/50 pb-4">
                  <span className="font-bold text-lg">AI Automation Stack</span>
                  <span className="text-muted-foreground">Replacing manual effort with intelligence</span>
                </li>
                <li className="flex items-center justify-between border-b border-border/50 pb-4">
                  <span className="font-bold text-lg">Media Leverage</span>
                  <span className="text-muted-foreground">Capturing attention systematically</span>
                </li>
                <li className="flex items-center justify-between pb-2">
                  <span className="font-bold text-lg">Network Leverage</span>
                  <span className="text-muted-foreground">Opening high-value doors</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-16 text-center">Engagement Types</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-border p-8 bg-card flex flex-col">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-4 text-primary">VIP Strategy Day</h3>
              <p className="text-muted-foreground mb-6">A full-day intensive designed to tear down your current bottlenecks and rebuild a clear, actionable operational model.</p>
              <div className="mt-auto">
                <h4 className="text-sm font-bold uppercase tracking-widest mb-3 border-t border-border/50 pt-4">Deliverables</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Comprehensive business audit</li>
                  <li>• Strategic growth roadmap</li>
                  <li>• Immediate quick wins list</li>
                  <li>• 90-day priority action plan</li>
                </ul>
              </div>
            </div>

            <div className="border border-border p-8 bg-card flex flex-col">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-4 text-primary">Monthly Advisory</h3>
              <p className="text-muted-foreground mb-6">Ongoing strategic partnership to hold you accountable, stress-test decisions, and navigate complex growth phases.</p>
              <div className="mt-auto">
                <h4 className="text-sm font-bold uppercase tracking-widest mb-3 border-t border-border/50 pt-4">Deliverables</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Weekly accountability sessions</li>
                  <li>• Strategic decision support</li>
                  <li>• Direct network introductions</li>
                  <li>• Media and positioning refinement</li>
                </ul>
              </div>
            </div>

            <div className="border border-border p-8 bg-card flex flex-col">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-4 text-primary">AI & Systems Build-Out</h3>
              <p className="text-muted-foreground mb-6">Hands-on design and implementation of customized AI automation systems to eliminate manual work and increase operational capacity.</p>
              <div className="mt-auto">
                <h4 className="text-sm font-bold uppercase tracking-widest mb-3 border-t border-border/50 pt-4">Deliverables</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Current workflow audit</li>
                  <li>• Custom automation stack design</li>
                  <li>• Technical implementation</li>
                  <li>• Team training and optimization</li>
                </ul>
              </div>
            </div>

            <div className="border border-border p-8 bg-card flex flex-col">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-4 text-primary">Strategic Partnerships</h3>
              <p className="text-muted-foreground mb-6">Facilitated connections and deal structuring utilizing the deep resources of The Spider Network ecosystem.</p>
              <div className="mt-auto">
                <h4 className="text-sm font-bold uppercase tracking-widest mb-3 border-t border-border/50 pt-4">Deliverables</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Target relationship mapping</li>
                  <li>• Warm, vetted introductions</li>
                  <li>• Deal flow facilitation</li>
                  <li>• Partnership strategy design</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-card/20 border-y border-border/30">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-16 text-center">The Methodology</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 border border-primary/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-3">Diagnose</h3>
              <p className="text-sm text-muted-foreground">We identify the root constraints holding back efficiency and revenue.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 border border-primary/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-3">Design</h3>
              <p className="text-sm text-muted-foreground">We architect a custom system—leveraging AI and lean processes—to bypass the constraint.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 border border-primary/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-3">Deploy</h3>
              <p className="text-sm text-muted-foreground">We implement the solution with precision, minimizing disruption to ongoing operations.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 border border-primary/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-xl font-bold text-primary">4</span>
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-3">Refine</h3>
              <p className="text-sm text-muted-foreground">We iterate based on real-world data until the system operates with near-zero friction.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-12 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-6 text-left">
            <div className="border-b border-border/50 pb-6">
              <h4 className="text-lg font-bold mb-2">Who is this advisory best suited for?</h4>
              <p className="text-muted-foreground">Founders and operators who have validated their business model, have existing cash flow, but are hitting organizational friction or growth plateaus. It is for those ready to systemize.</p>
            </div>
            <div className="border-b border-border/50 pb-6">
              <h4 className="text-lg font-bold mb-2">Do you work across all industries?</h4>
              <p className="text-muted-foreground">While the principles of leverage and systems are universal, we excel with service businesses, B2B technology, agencies, and high-performance consumer brands.</p>
            </div>
            <div className="border-b border-border/50 pb-6">
              <h4 className="text-lg font-bold mb-2">How technical does my team need to be for AI integration?</h4>
              <p className="text-muted-foreground">Not technical at all. We build the architecture and interfaces so your team can interact with the AI using plain English and standard operating procedures.</p>
            </div>
            <div className="border-b border-border/50 pb-6">
              <h4 className="text-lg font-bold mb-2">What is the expected ROI timeline?</h4>
              <p className="text-muted-foreground">While strategic shifts take quarters to fully mature, operational systems and AI automations typically begin saving measurable labor hours within the first 30 days of deployment.</p>
            </div>
            <div className="pb-6">
              <h4 className="text-lg font-bold mb-2">How does this differ from the Spider Network?</h4>
              <p className="text-muted-foreground">The Spider Network is a peer-to-peer community for deal flow and alliances. Advisory is a direct, 1-on-1 operational engagement focused entirely on the architecture of your specific business.</p>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <Button size="lg" className="h-14 px-10 text-base font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none" asChild>
              <Link href="/contact">Book a Call</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
