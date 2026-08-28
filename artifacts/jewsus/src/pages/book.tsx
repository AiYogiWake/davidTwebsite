import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { BookOpen, ShoppingBag } from "lucide-react";
import bookCover from "/book-return-to-the-source.png";

export default function Book() {
  return (
    <>
      <Helmet>
        <title>Buy My Book | Return to the Source — David Townshend</title>
        <meta name="description" content="Return to the Source: The Path of Remembering, The Promise of Rebirth by David Townshend. Available now on Amazon." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=1200" />
      </Helmet>

      <section className="pt-32 pb-24 px-4 min-h-screen flex items-center">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 lg:order-1 space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-widest uppercase mb-2 border border-primary/20">
                <BookOpen size={16} /> Official Publication
              </div>
              
              <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
                Return to the Source
              </h1>
              
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  "Return to the Source: The Path of Remembering, The Promise of Rebirth" is the essential companion to the album, taking the listener deeper into the philosophy of source consciousness and living from the inside out.
                </p>
                <p>
                  This manifesto expands on the core themes of the music: claiming radical freedom, untangling societal programming, utilizing sound and intention as biohacking tools, and the urgent need to reconnect with nature and authentic community. 
                </p>
                <p>
                  The album and the book are two sides of the same transmission. While the music bypasses the rational mind to tune the nervous system, the book provides the intellectual framework and practical integration for the awakened mind.
                </p>
              </div>

              <div className="pt-6">
                <Button size="lg" className="h-16 px-10 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/20" asChild>
                  <a href="https://www.amazon.com/-/es/Return-Source-Awakening-Harmony-Potential/dp/B0FQ758PG8" target="_blank" rel="noreferrer">
                    <ShoppingBag className="mr-3 h-6 w-6" /> Order on Amazon
                  </a>
                </Button>
              </div>
            </div>

            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-sm shadow-2xl shadow-black/60">
                <div className="absolute -inset-2 bg-gradient-to-br from-primary/30 to-transparent blur-2xl opacity-50 rounded-none" />
                <img
                  src={bookCover}
                  alt="Return to the Source — The Path of Remembering, The Promise of Rebirth by David Townshend"
                  className="relative w-full h-auto object-cover border border-border/30"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
