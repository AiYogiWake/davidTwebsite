import { ReactNode, useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const DESKTOP_LINKS = [
  // — First 7 show in the main nav bar —
  { href: "/music", label: "Music" },
  { href: "/spider-network", label: "Spider Network" },
  { href: "/work-with-david", label: "Work With David" },
  { href: "/events", label: "EPK" },
  { href: "/book", label: "Buy My Book" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  // — Everything else in the More dropdown —
  { href: "/videos", label: "Videos" },
  { href: "/consulting-ai", label: "Consulting & AI" },
  { href: "/media", label: "Media" },
  { href: "/speaking-events", label: "Speaking & Events" },
  { href: "/team", label: "Team" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/insights", label: "Insights" },
  { href: "/connections", label: "Music Connections" },
   { href: "/ventures", label: "SoulMatch AI" },
  { href: "/links", label: "Links" },
  { href: "/", label: "Home" },
];

const MOBILE_NAV_GROUPS = [
  {
    title: "The Artist",
    links: [
      { href: "/", label: "Home" },
      { href: "/music", label: "Music" },
      { href: "/videos", label: "Videos" },
      { href: "/live", label: "Live" },
      { href: "/freestyles", label: "Freestyles" },
      { href: "/book", label: "Buy My Book" },
      { href: "/press", label: "Press" }
    ]
  },
  {
    title: "The Network",
    links: [
      { href: "/spider-network", label: "Spider Network" },
      { href: "/work-with-david", label: "Work With David" },
      { href: "/team", label: "Team" },
      { href: "/events", label: "Electronic Press Kit" },
      { href: "/testimonials", label: "Testimonials" }
    ]
  },
  {
    title: "Advisory",
    links: [
      { href: "/consulting-ai", label: "Consulting & AI" },
      { href: "/media", label: "Media" },
      { href: "/speaking-events", label: "Speaking & Events" }
    ]
  },
  {
    title: "Connect",
    links: [
      { href: "/connections", label: "Music Connections" },
       { href: "/ventures", label: "SoulMatch AI" },
      { href: "/insights", label: "Insights" },
      { href: "/links", label: "Links" },
      { href: "/contact", label: "Contact" }
    ]
  }
];

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary selection:text-primary-foreground dark">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-tighter text-primary hover:text-primary/90 transition-colors z-50 shrink-0">
            JEWSUS
          </Link>
          
          <nav className="hidden lg:flex items-center gap-6 flex-1 justify-center overflow-x-auto no-scrollbar mask-edges px-4">
            <div className="flex items-center gap-5 whitespace-nowrap">
              {DESKTOP_LINKS.slice(0, 7).map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={`text-[13px] uppercase tracking-wider font-medium transition-colors hover:text-primary ${location === link.href ? "text-primary" : "text-muted-foreground"}`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="relative group">
                <button className="flex items-center gap-1 text-[13px] uppercase tracking-wider font-medium text-muted-foreground hover:text-primary transition-colors">
                  More <ChevronDown size={14} />
                </button>
                <div className="absolute top-full right-0 pt-4 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all">
                  <div className="bg-card border border-border/50 rounded-xl p-3 flex flex-col min-w-[200px] shadow-2xl">
                    {DESKTOP_LINKS.slice(7).map((link) => (
                      <Link 
                        key={link.href} 
                        href={link.href}
                        className={`text-sm px-3 py-2 rounded-md transition-colors hover:bg-muted/50 ${location === link.href ? "text-primary font-medium" : "text-muted-foreground"}`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-4 z-50">
            <Button className="hidden md:flex bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 font-bold uppercase tracking-wider text-xs h-10 px-6 rounded-none" asChild>
              <Link href="/contact">Book a Call</Link>
            </Button>
            <button 
              className="lg:hidden p-2 text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden fixed inset-0 z-40 top-16 bg-background border-b border-border/40 flex flex-col p-4 overflow-y-auto"
          >
            <div className="flex flex-col gap-8 pb-20">
              {MOBILE_NAV_GROUPS.map((group) => (
                <div key={group.title} className="flex flex-col gap-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-primary/70 border-b border-border/30 pb-2">{group.title}</h3>
                  <div className="flex flex-col gap-2">
                    {group.links.map((link) => (
                      <Link 
                        key={link.href} 
                        href={link.href}
                        className={`text-lg font-medium transition-colors ${location === link.href ? "text-primary" : "text-muted-foreground"}`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating mobile CTA */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <Button className="bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 font-bold uppercase tracking-wider text-sm h-14 px-8 shadow-2xl rounded-full" asChild>
          <Link href="/contact">Book a Call</Link>
        </Button>
      </div>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border/40 bg-background py-16 mt-20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col gap-4">
            <div className="text-2xl font-bold tracking-tighter text-foreground">
              JEWSUS
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">
              Music as a biohack. Community as infrastructure. Culture as strategy.
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-bold uppercase tracking-wider text-sm">Connect</h4>
            <div className="flex flex-col gap-2">
              <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors text-sm">Contact & Booking</Link>
              <a href="https://thespider.site" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors text-sm">The Spider Network</a>
              <Link href="/links" className="text-muted-foreground hover:text-primary transition-colors text-sm">All Links</Link>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-bold uppercase tracking-wider text-sm">Advisory</h4>
            <div className="flex flex-col gap-2">
              <Link href="/consulting-ai" className="text-muted-foreground hover:text-primary transition-colors text-sm">Consulting & AI</Link>
              <Link href="/media" className="text-muted-foreground hover:text-primary transition-colors text-sm">Media Strategy</Link>
              <Link href="/speaking-events" className="text-muted-foreground hover:text-primary transition-colors text-sm">Speaking & Events</Link>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-border/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            &copy; 2025 David Townshend. All rights reserved.
          </p>
          <a 
            href="https://thespider.site" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs font-bold uppercase tracking-widest text-primary hover:underline"
          >
            A Spider Network Branch
          </a>
        </div>
      </footer>
    </div>
  );
}
