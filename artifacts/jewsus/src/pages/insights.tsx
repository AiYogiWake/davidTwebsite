import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import insightsData from "@/data/insights.json";

export default function Insights() {
  const { categories } = insightsData;

  return (
    <>
      <Helmet>
        <title>Insights | David Townshend</title>
        <meta name="description" content="Intelligence for operators who think in systems." />
      </Helmet>

      <section className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-5xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter mb-6"
          >
            Intelligence for Operators<br/>Who Think in <span className="text-primary">Systems</span>.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-3xl mx-auto"
          >
            Essays and frameworks covering business architecture, performance, AI integration, media strategy, and conscious leadership.
          </motion.p>
        </div>
      </section>

      <section className="py-12 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            <Button variant="default" className="rounded-full bg-primary text-primary-foreground font-bold uppercase tracking-wider text-xs px-6 h-10">All Categories</Button>
            {categories.map((cat) => (
              <Button key={cat.id} variant="outline" className="rounded-full font-bold uppercase tracking-wider text-xs px-6 h-10 hover:border-primary/50 transition-colors">
                {cat.label}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.flatMap(cat => 
              cat.articles.map((article, i) => (
                <motion.div 
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (i % 5) * 0.1 }}
                  className="bg-card border border-border p-8 hover:border-primary/50 transition-all flex flex-col h-full group"
                >
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-4">
                    {cat.label}
                  </div>
                  <h3 className="text-xl font-bold leading-tight mb-4 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                    {article.blurb}
                  </p>
                  <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground pt-4 border-t border-border/40 mt-auto">
                    Read Essay →
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="py-24 text-center px-4">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold uppercase mb-6">Want to go deeper?</h2>
          <Button size="lg" className="h-14 px-8 font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none" asChild>
            <Link href="/contact">Book a Call</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
