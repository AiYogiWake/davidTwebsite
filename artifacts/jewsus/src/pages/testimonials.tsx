import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import testData from "@/data/testimonials.json";

export default function Testimonials() {
  const { testimonials, impactSummary, disclaimer } = testData;

  return (
    <>
      <Helmet>
        <title>Testimonials | The Spider Network</title>
        <meta name="description" content="What members are saying about the ecosystem." />
      </Helmet>

      <section className="pt-32 pb-20 px-4 bg-background">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6"
          >
            Voices From the <span className="text-primary">Network</span>.
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-primary/5 border border-primary/20 p-6 max-w-3xl mx-auto rounded-lg"
          >
            <p className="text-lg md:text-xl font-medium text-foreground tracking-wide">
              "{impactSummary}"
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((test, i) => (
              <motion.div 
                key={test.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.1 }}
                className="bg-card border border-border p-8 border-l-4 border-l-primary/50 hover:border-l-primary transition-colors flex flex-col justify-between"
              >
                <blockquote className="text-muted-foreground text-sm leading-relaxed mb-8 italic">
                  "{test.quote}"
                </blockquote>
                <div>
                  <div className="font-bold text-foreground tracking-wide">{test.name}</div>
                  <div className="text-xs text-primary font-bold uppercase tracking-widest mt-1">
                    {test.title} | {test.industry}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center text-xs text-muted-foreground uppercase tracking-widest max-w-2xl mx-auto border-t border-border/50 pt-8">
            {disclaimer}
          </div>
        </div>
      </section>

      <section className="py-24 text-center px-4 bg-card/20 border-t border-border/30">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold uppercase mb-8">Step Into The Room</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="h-14 px-8 font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none" asChild>
              <Link href="/contact">Book a Call</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 font-bold uppercase tracking-wider rounded-none" asChild>
              <a href="https://thespider.site" target="_blank" rel="noopener noreferrer">Explore The Network</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
