import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Media() {
  return (
    <>
      <Helmet>
        <title>Media & Biohack Yourself Integration | JEWSUS</title>
        <meta name="description" content="Media as a lever. Event press coverage, content strategy, and narrative architecture." />
      </Helmet>

      <section className="pt-32 pb-20 px-4 bg-background">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6"
          >
            Media as a Lever.<br/><span className="text-primary">Not Just a Channel.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-3xl mx-auto"
          >
            David Townshend operates as a Journalist & Strategic Partner with Biohack Yourself Media, bridging the gap between high-performance events, compelling narrative, and measurable business outcomes.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Button size="lg" className="h-14 px-8 font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none" asChild>
              <Link href="/contact">Media Inquiry</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-card/20 px-4 border-y border-border/30">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold uppercase tracking-tight mb-6">Strategic Journalism</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                In a crowded digital landscape, attention goes to those who own the narrative. As a journalist and strategist with Biohack Yourself Media, David covers the frontier of health, performance, and entrepreneurship.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                This isn't about passive reporting. It is about actively constructing the narrative architecture for brands, events, and leaders who are shaping the culture of conscious performance.
              </p>
            </div>
            <div className="bg-background border border-border p-8 relative">
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-primary" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-primary" />
              <h3 className="text-xl font-bold uppercase mb-4 text-primary">The Focus</h3>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-start gap-3"><span className="text-primary mt-1">✓</span> Covering high-impact conferences and summits</li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">✓</span> Interviewing industry visionaries and operators</li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">✓</span> Distilling complex methodologies into compelling content</li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">✓</span> Aligning brand stories with market demands</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-16 text-center">Available Capabilities</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 border border-border bg-card">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-4 text-primary">Event Press Coverage</h3>
              <p className="text-muted-foreground mb-6">
                Professional, immersive press coverage for conferences, summits, and brand activations. We turn live moments into lasting media assets that build authority.
              </p>
            </div>

            <div className="p-8 border border-border bg-card">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-4 text-primary">Performance Marketing</h3>
              <p className="text-muted-foreground mb-6">
                Data-informed marketing strategy and conversion optimization. We ensure the attention generated by media actually translates into measurable business growth.
              </p>
            </div>

            <div className="p-8 border border-border bg-card">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-4 text-primary">Content Creation & Narrative</h3>
              <p className="text-muted-foreground mb-6">
                Long-form content architecture, editorial direction, and interview strategy. Designing the core story that positions you as the authority in your space.
              </p>
            </div>

            <div className="p-8 border border-border bg-card">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-4 text-primary">Partnership & Distribution</h3>
              <p className="text-muted-foreground mb-6">
                Leveraging the established Biohack Yourself Media ecosystem for targeted brand reach and strategic audience alignment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-primary-foreground px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-8">Who This Is Best For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <div className="bg-background/10 p-6 backdrop-blur-sm border border-primary-foreground/20">
              <h4 className="font-bold mb-2">Event Organizers</h4>
              <p className="text-sm text-primary-foreground/80">Running health, wellness, or performance summits who need professional narrative coverage.</p>
            </div>
            <div className="bg-background/10 p-6 backdrop-blur-sm border border-primary-foreground/20">
              <h4 className="font-bold mb-2">Founders & Leaders</h4>
              <p className="text-sm text-primary-foreground/80">Looking to transition from behind-the-scenes operators to recognized thought leaders.</p>
            </div>
            <div className="bg-background/10 p-6 backdrop-blur-sm border border-primary-foreground/20">
              <h4 className="font-bold mb-2">Conscious Brands</h4>
              <p className="text-sm text-primary-foreground/80">Launching products or initiatives in the human performance space requiring strategic visibility.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-16 text-center">The Process</h2>
          <div className="flex flex-col md:flex-row justify-between items-start relative">
            <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-border z-0" />
            
            <div className="relative z-10 flex flex-col items-center text-center max-w-[200px] mx-auto mb-8 md:mb-0 bg-background pt-2 px-2">
              <div className="w-10 h-10 rounded-full bg-card border border-primary flex items-center justify-center font-bold text-primary mb-4">1</div>
              <h4 className="font-bold uppercase tracking-wider text-sm mb-2">Discovery</h4>
              <p className="text-xs text-muted-foreground">Mapping your core narrative</p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center text-center max-w-[200px] mx-auto mb-8 md:mb-0 bg-background pt-2 px-2">
              <div className="w-10 h-10 rounded-full bg-card border border-primary flex items-center justify-center font-bold text-primary mb-4">2</div>
              <h4 className="font-bold uppercase tracking-wider text-sm mb-2">Asset Plan</h4>
              <p className="text-xs text-muted-foreground">Defining deliverables & targets</p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center text-center max-w-[200px] mx-auto mb-8 md:mb-0 bg-background pt-2 px-2">
              <div className="w-10 h-10 rounded-full bg-card border border-primary flex items-center justify-center font-bold text-primary mb-4">3</div>
              <h4 className="font-bold uppercase tracking-wider text-sm mb-2">Production</h4>
              <p className="text-xs text-muted-foreground">Execution & content capture</p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center text-center max-w-[200px] mx-auto mb-8 md:mb-0 bg-background pt-2 px-2">
              <div className="w-10 h-10 rounded-full bg-card border border-primary flex items-center justify-center font-bold text-primary mb-4">4</div>
              <h4 className="font-bold uppercase tracking-wider text-sm mb-2">Distribution</h4>
              <p className="text-xs text-muted-foreground">Strategic audience deployment</p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center text-center max-w-[200px] mx-auto bg-background pt-2 px-2">
              <div className="w-10 h-10 rounded-full bg-card border border-primary flex items-center justify-center font-bold text-primary mb-4">5</div>
              <h4 className="font-bold uppercase tracking-wider text-sm mb-2">Reporting</h4>
              <p className="text-xs text-muted-foreground">Analysis of reach & conversion</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card/30 px-4 border-y border-border/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-12 text-center">Reference Engagements</h2>
          <div className="space-y-6">
            <a href="https://www.biohackyourself.com/eventpresscoverage" target="_blank" rel="noopener noreferrer" className="block p-6 border border-border bg-background hover:border-primary/50 transition-colors group">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold uppercase tracking-wider">Biohack Yourself Event Press</h3>
                <span className="text-primary text-sm font-medium">View Standard</span>
              </div>
              <p className="text-muted-foreground text-sm">Example architecture of premium press coverage for high-level summits.</p>
            </a>
            
            <a href="https://biohackyourselfmarketing.com/pages/conversions" target="_blank" rel="noopener noreferrer" className="block p-6 border border-border bg-background hover:border-primary/50 transition-colors group">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold uppercase tracking-wider">Performance Marketing & Conversions</h3>
                <span className="text-primary text-sm font-medium">View Framework</span>
              </div>
              <p className="text-muted-foreground text-sm">Our methodology for turning media attention into documented business outcomes.</p>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 text-center px-4">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold uppercase mb-6">Ready to control your narrative?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="h-14 px-8 font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none" asChild>
              <Link href="/contact">Submit Media Inquiry</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 font-bold uppercase tracking-wider rounded-none" asChild>
              <Link href="/contact">Book a Call</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
