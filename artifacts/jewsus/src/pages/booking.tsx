import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function Booking() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Inquiry Sent",
      description: "Your priority inquiry has been received. We review all submissions within 48 hours.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      <Helmet>
        <title>Work With JEWSUS | Booking & Collaborations</title>
        <meta name="description" content="Book JEWSUS for performances, speaking, collaborations, and brand partnerships." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=1200" />
      </Helmet>

      <section className="pt-32 pb-24 px-4 min-h-screen">
        <div className="container mx-auto max-w-6xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            <div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase mb-8">
                Work With <span className="text-primary">JEWSUS</span>
              </h1>
              
              <div className="space-y-6 text-lg text-muted-foreground mb-12">
                <p>
                  JEWSUS is an artist, journalist, and strategic connector. With deep roots in conscious music culture and an ecosystem of event organizers, artists, brands, and media partners, he bridges performance to purpose — and art to impact.
                </p>
                <p>
                  Through our ecosystem of partners and event relationships, we facilitate high-level engagements across multiple domains. We do not do standard industry business; we build strategic cultural alignment.
                </p>
                <ul className="space-y-2 font-medium text-foreground pt-4 border-t border-border/50">
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-primary rounded-full" /> Live Performances & Ceremonies</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-primary rounded-full" /> Keynote Speaking & Panels</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-primary rounded-full" /> Musical Features & Collaborations</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-primary rounded-full" /> Strategic Brand Partnerships</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-primary rounded-full" /> Press & Media Appearances</li>
                </ul>
              </div>
            </div>

            <div className="bg-card border border-border/50 rounded-2xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
              
              <h2 className="text-2xl font-bold mb-8">Inquiry Form</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" required className="bg-background/50 border-border/50 focus-visible:ring-primary" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" required className="bg-background/50 border-border/50 focus-visible:ring-primary" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="organization">Organization / Company</Label>
                  <Input id="organization" className="bg-background/50 border-border/50 focus-visible:ring-primary" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Type of Inquiry</Label>
                  <Select required>
                    <SelectTrigger className="bg-background/50 border-border/50 focus-visible:ring-primary">
                      <SelectValue placeholder="Select inquiry type..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="performance">Performance</SelectItem>
                      <SelectItem value="speaking">Speaking</SelectItem>
                      <SelectItem value="collaboration">Collaboration</SelectItem>
                      <SelectItem value="press">Press / Media</SelectItem>
                      <SelectItem value="brand">Brand Partnership</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message Details</Label>
                  <Textarea 
                    id="message" 
                    required 
                    className="min-h-[120px] bg-background/50 border-border/50 focus-visible:ring-primary resize-y" 
                    placeholder="Provide details about dates, budget, and vision..."
                  />
                </div>

                <div className="pt-4">
                  <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-lg">
                    Send Priority Inquiry
                  </Button>
                  <p className="text-center text-xs text-muted-foreground mt-4 uppercase tracking-widest">
                    We review all priority inquiries within 48 hours.
                  </p>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
