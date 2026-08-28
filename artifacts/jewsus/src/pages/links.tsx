import { Helmet } from "react-helmet-async";
import { Music, PlayCircle, Video, Instagram, Globe, Mail } from "lucide-react";
import linksData from "@/data/links.json";

export default function Links() {
  const { stream, buy, videos, reels, ecosystem, contact } = linksData;

  const LinkButton = ({ link, icon: Icon }: { link: any, icon: any }) => {
    const isInternal = link.url.startsWith('/') && !link.url.startsWith('//');
    const target = isInternal || link.url.startsWith('#') ? "_self" : "_blank";
    
    return (
      <a 
        href={link.url}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className="flex items-center justify-between p-4 bg-card border border-border hover:border-primary/50 hover:bg-muted/10 transition-all rounded-xl group w-full"
      >
      <div className="flex items-center gap-4">
        <div className="bg-primary/10 p-3 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          <Icon size={20} />
        </div>
        <div className="text-left">
          <div className="font-bold text-lg">{link.label}</div>
          {link.description && <div className="text-sm text-muted-foreground">{link.description}</div>}
        </div>
      </div>
      {link.cta && (
        <div className="hidden sm:block text-xs font-bold uppercase tracking-wider text-muted-foreground group-hover:text-primary">
          {link.cta}
        </div>
      )}
    </a>
  );
  };

  return (
    <>
      <Helmet>
        <title>Link Hub | JEWSUS</title>
        <meta name="description" content="All official links for JEWSUS. Music, videos, booking, and ecosystem." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=1200" />
      </Helmet>

      <section className="pt-24 pb-32 px-4 min-h-screen bg-background">
        <div className="container mx-auto max-w-2xl">
          
          <div className="text-center mb-16">
            <div className="w-24 h-24 mx-auto bg-card border border-primary/30 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-primary/5">
              <span className="text-3xl font-black text-primary tracking-tighter">JWS</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight uppercase mb-2">JEWSUS</h1>
            <p className="text-muted-foreground tracking-widest text-sm uppercase">Official Link Hub</p>
          </div>

          <div className="space-y-12">
            
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-primary uppercase tracking-widest px-2 mb-4 border-b border-border/40 pb-2">Stream & Buy</h2>
              {[...stream, ...buy].map((link, i) => (
                <LinkButton key={i} link={link} icon={Music} />
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-sm font-bold text-primary uppercase tracking-widest px-2 mb-4 border-b border-border/40 pb-2">Ecosystem</h2>
              {ecosystem.map((link, i) => (
                <LinkButton key={i} link={link} icon={Globe} />
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-sm font-bold text-primary uppercase tracking-widest px-2 mb-4 border-b border-border/40 pb-2">Videos</h2>
              {videos.map((link, i) => (
                <LinkButton key={i} link={link} icon={Video} />
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-sm font-bold text-primary uppercase tracking-widest px-2 mb-4 border-b border-border/40 pb-2">Instagram Highlights</h2>
              {reels.map((link, i) => (
                <LinkButton key={i} link={link} icon={Instagram} />
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-sm font-bold text-primary uppercase tracking-widest px-2 mb-4 border-b border-border/40 pb-2">Contact</h2>
              {contact.map((link, i) => (
                <LinkButton key={i} link={link} icon={Mail} />
              ))}
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
