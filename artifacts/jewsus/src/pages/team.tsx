import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import teamData from "@/data/team.json";
import davidPhoto from "/david-townshend-2.png";

export default function Team() {
  const { members } = teamData;

  return (
    <>
      <Helmet>
        <title>Team & Leadership | The Spider Network</title>
        <meta name="description" content="The operators and strategists behind the network." />
      </Helmet>

      <section className="pt-32 pb-20 px-4 bg-background">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6"
          >
            The people behind the <span className="text-primary">network</span>.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto"
          >
            A collective of seasoned operators, strategists, and visionaries ensuring the highest standard of execution.
          </motion.p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* David's featured card — full width */}
          {members.slice(0, 1).map((member) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row gap-8 bg-card border border-primary/30 p-8 md:p-10 mb-8 relative overflow-hidden group hover:border-primary/60 transition-all"
            >
              <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-300" />
              <div className="shrink-0">
                <div className="w-40 h-52 rounded-xl overflow-hidden border border-primary/30">
                  <img src={davidPhoto} alt="David Townshend" className="w-full h-full object-cover object-top" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold uppercase tracking-tight mb-1">{member.name}</h3>
                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-5">
                  {member.role}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">{member.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {member.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-background border border-border/50 text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Rest of the team */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.slice(1).map((member, i) => (
              <motion.div 
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-card border border-border p-8 hover:border-primary/40 transition-all relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-300" />
                <h3 className="text-2xl font-bold uppercase tracking-tight mb-1">{member.name}</h3>
                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-6">
                  {member.role}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {member.bio}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {member.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-background border border-border/50 text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 text-center px-4 bg-card/20 border-t border-border/30">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold uppercase mb-8">Access the Ecosystem</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="h-14 px-8 font-bold bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 uppercase tracking-wider rounded-none" asChild>
              <Link href="/contact">Book a Call</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 font-bold uppercase tracking-wider rounded-none" asChild>
              <a href="https://thespider.site" target="_blank" rel="noopener noreferrer">Join The Network</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
