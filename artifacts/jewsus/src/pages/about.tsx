import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import davidPhoto from "/david-townshend.png";
import ericTrumpPhoto from "/david-eric-trump.png";

export default function About() {
  return (
    <>
      <Helmet>
        <title>About David Townshend | JEWSUS</title>
        <meta name="description" content="Founder, Journalist, Artist, and Strategist." />
      </Helmet>

      <section className="pt-24 pb-24 px-4 border-b border-border/30 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center lg:items-start">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="shrink-0"
            >
              <div className="w-56 h-72 lg:w-72 lg:h-96 rounded-2xl overflow-hidden border-2 border-primary/40 shadow-2xl shadow-primary/10">
                <img
                  src={davidPhoto}
                  alt="David Townshend"
                  className="w-full h-full object-cover object-[center_30%]"
                />
              </div>
            </motion.div>

            {/* Text */}
            <div className="flex-1 pt-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter mb-8"
              >
                Founder.<br />Journalist.<br />Artist.<br /><span className="text-primary">Strategist.</span>
              </motion.h1>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed mb-10"
              >
                David Townshend is a journalist, media operator, and entrepreneur working at the forefront of health, longevity, and human performance — and the artist known as JEWSUS.
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Button size="lg" className="h-14 px-8 text-base font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none" asChild>
                  <Link href="/contact">Book a Call</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-card/20">
        <div className="container mx-auto max-w-4xl">
          <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-16 p-6 border border-border/50 bg-background/50 backdrop-blur-sm">
            <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground text-center md:text-left">Journalist & Strategic Partner<br/>Biohack Yourself Media</span>
            <span className="hidden md:block w-px h-8 bg-border"></span>
            <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground text-center">Founder<br/>The Spider Network</span>
            <span className="hidden md:block w-px h-8 bg-border"></span>
            <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground text-center md:text-right">Artist<br/>JEWSUS</span>
          </div>

          <h2 className="text-3xl font-bold uppercase tracking-tight mb-12 border-l-4 border-primary pl-6">Full Biography</h2>

          <div className="space-y-10 text-muted-foreground leading-relaxed text-lg">

            <p>
              David Townshend is a journalist, media operator, and entrepreneur working at the forefront of health, longevity, and human performance. He is a key contributor to <strong className="text-foreground">Biohack Yourself Media</strong>, where he documents and amplifies conversations shaping the future of preventative health, biohacking, and human optimization.
            </p>

            <div className="border-l-4 border-primary/40 pl-6 py-1">
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-primary mb-3">Global Events & Capital Rooms</p>
              <p>
                Through his work, David has covered and participated in some of the most influential global gatherings where capital, innovation, and policy intersect. This includes <strong className="text-foreground">Global Family Office Investment Summits</strong>, <strong className="text-foreground">FII Institute events</strong>, and high-level private forums where leaders across finance, technology, and healthcare are actively shaping the future.
              </p>
            </div>

            <div className="border-l-4 border-primary/40 pl-6 py-1">
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-primary mb-3">Global Wellness Forum</p>
              <p>
                David is actively involved with the <strong className="text-foreground">Global Wellness Forum</strong>, supporting initiatives that bring awareness and alignment to critical conversations around global health, preventative care, and long-term wellness solutions. His focus is on helping bridge the gap between innovation, storytelling, and real-world impact.
              </p>
            </div>

            <p>
              He has built strong relationships across leading wellness and innovation ecosystems, working alongside and covering events such as <strong className="text-foreground">Miami Wellness Week</strong>, South Florida Wellness Week, <strong className="text-foreground">Biohack Miami</strong>, and Content Creator House. As a speaker and media contributor, David helps highlight emerging technologies, founders, and initiatives that are redefining how we approach health and performance.
            </p>

            <div className="border-l-4 border-primary/40 pl-6 py-1">
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-primary mb-3">Global Presence</p>
              <p>
                His presence extends into major global events including <strong className="text-foreground">CES</strong>, HLTH, ViVe, <strong className="text-foreground">JPM Healthcare Week</strong>, Health Tech Week in San Francisco, the <strong className="text-foreground">Oscars</strong>, NBA All-Star Weekend, NFL events, and other high-level cultural and industry gatherings. Through these environments, he continues to connect with and document leaders who are driving meaningful change across sectors.
              </p>
            </div>

            <div className="border-l-4 border-primary/40 pl-6 py-1">
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-primary mb-3">Health Technology</p>
              <p>
                David is also involved in showcasing and supporting next-generation health technologies, including PEMF therapies, laser-based therapeutics, sound-based recovery systems, and regenerative medicine platforms such as <strong className="text-foreground">VitaCell Stem Cell Clinic</strong> and the <strong className="text-foreground">Karli Institute</strong>. His work highlights the evolution of healthcare toward more proactive, personalized, and preventative solutions.
              </p>
            </div>

            <div className="border-l-4 border-primary/40 pl-6 py-1">
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-primary mb-3">Notable Interviews & Collaborations</p>
              <p>
                He has collaborated with and interviewed influential leaders across business, culture, and wellness, including figures connected to the Trump administration and the MAHA movement such as <strong className="text-foreground">Marla Maples</strong>, as well as globally recognized innovators like <strong className="text-foreground">Peter Diamandis</strong> and <strong className="text-foreground">Tony Lyons</strong>. Through these conversations, he brings visibility to ideas and initiatives that are shaping the future of human health.
              </p>
            </div>

            <div className="border-l-4 border-primary/40 pl-6 py-1">
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-primary mb-3">Author</p>
              <p>
                In addition to his media work, David is the author of <strong className="text-foreground">"Return to the Source"</strong>, a bestselling book on Amazon that explores personal transformation, consciousness, and the journey toward alignment and purpose.
              </p>
            </div>

            <div className="border-l-4 border-primary/40 pl-6 py-1">
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-primary mb-3">Documentary Impact</p>
              <p>
                Through documentary storytelling and global event coverage, David has contributed to projects reaching over <strong className="text-foreground">100 million viewers</strong> and earning more than <strong className="text-foreground">59 awards</strong>, helping bring attention to groundbreaking research and innovation in longevity and wellness. His work has taken him around the world, capturing the people and ideas that are redefining the future of human potential.
              </p>
            </div>

            <p className="text-foreground font-medium text-xl">
              At his core, David is focused on telling the stories that matter, connecting with the people who are building real solutions, and helping bring awareness to the technologies and movements that have the potential to improve lives on a global scale.
            </p>

          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-12 text-center">Core Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 border border-border bg-card">
              <h4 className="text-lg font-bold uppercase tracking-wider mb-4 text-primary">Standards Over Scale</h4>
              <p className="text-muted-foreground">True value is created through extreme curation. A smaller, highly-vetted room outperforms a massive, diluted crowd every time.</p>
            </div>
            <div className="p-8 border border-border bg-card">
              <h4 className="text-lg font-bold uppercase tracking-wider mb-4 text-primary">Sovereignty Over Compliance</h4>
              <p className="text-muted-foreground">Leaders own their decisions, their energy, and their narrative. True independence requires robust systems and unshakeable internal alignment.</p>
            </div>
            <div className="p-8 border border-border bg-card">
              <h4 className="text-lg font-bold uppercase tracking-wider mb-4 text-primary">Discipline As Self-Respect</h4>
              <p className="text-muted-foreground">Consistency is not about restriction; it is the ultimate expression of valuing your own time and potential.</p>
            </div>
            <div className="p-8 border border-border bg-card">
              <h4 className="text-lg font-bold uppercase tracking-wider mb-4 text-primary">Community As Infrastructure</h4>
              <p className="text-muted-foreground">A network is not an audience. It is the operating system upon which leverage, deal flow, and resilience are built.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Notable Connections */}
      <section className="py-24 px-4 bg-card/20 border-t border-border/30">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center"
          >
            <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-3">Network & Access</p>
            <h2 className="text-3xl font-bold uppercase tracking-tight">In the Room</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">David consistently operates at the highest levels of business, culture, and leadership — putting him alongside the people who shape industries.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col md:flex-row gap-10 items-center bg-card border border-border/50 p-8 md:p-10"
          >
            <div className="shrink-0">
              <div className="w-64 h-72 md:w-72 md:h-80 overflow-hidden border border-border/40 shadow-2xl shadow-black/40">
                <img
                  src={ericTrumpPhoto}
                  alt="David Townshend with Eric Trump at Trump National Doral Miami"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
            <div>
              <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-3">Trump National Doral, Miami</p>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">David Townshend with Eric Trump</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                The rooms David walks into reflect the level he operates at. From high-level political and business figures to leading voices in health, media, and entrepreneurship — his network spans industries and reaches the top of every one of them.
              </p>
              <p className="text-muted-foreground/60 text-sm mt-4 italic">
                Trump National Doral, Miami — a recurring venue for The Spider Network's elite gatherings and private events.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-4 bg-background border-t border-border/30 text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-8">Take the Next Step</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button size="lg" className="h-14 px-8 text-base font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none" asChild>
              <Link href="/contact">Book a Call</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-base font-bold uppercase tracking-wider rounded-none" asChild>
              <a href="https://thespider.site" target="_blank" rel="noopener noreferrer">Explore The Spider Network</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
