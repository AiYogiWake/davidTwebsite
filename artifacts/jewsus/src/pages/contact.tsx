import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Contact() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent, type: string) => {
    e.preventDefault();
    setSubmitted(type);
    // Would normally fire API here
  };

  return (
    <>
      <Helmet>
        <title>Contact & Booking | David Townshend</title>
        <meta name="description" content="Select the type of inquiry below and we will be in touch within 48 hours." />
      </Helmet>

      <section className="pt-32 pb-16 px-4 bg-background">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6"
          >
            Let's <span className="text-primary">Connect</span>.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto"
          >
            Select the type of inquiry below and we will be in touch within 48 hours.
          </motion.p>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <Tabs defaultValue="call" className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto gap-2 bg-transparent p-0 mb-12">
              <TabsTrigger value="call" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border border-border/50 py-4 uppercase tracking-widest text-xs font-bold rounded-none">
                Book a Call
              </TabsTrigger>
              <TabsTrigger value="media" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border border-border/50 py-4 uppercase tracking-widest text-xs font-bold rounded-none">
                Media Inquiry
              </TabsTrigger>
              <TabsTrigger value="speaking" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border border-border/50 py-4 uppercase tracking-widest text-xs font-bold rounded-none">
                Speaking & Events
              </TabsTrigger>
            </TabsList>
            
            {/* BOOK A CALL TAB */}
            <TabsContent value="call" className="mt-0">
              <div className="bg-card border border-border p-8 md:p-12 shadow-2xl relative overflow-hidden">
                {submitted === 'call' ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-primary/20 text-primary flex items-center justify-center rounded-full mx-auto mb-6 text-2xl">✓</div>
                    <h3 className="text-2xl font-bold uppercase mb-4">Inquiry Received</h3>
                    <p className="text-muted-foreground">Your inquiry has been received. We review all priority inquiries within 48 hours and will reach out with next steps.</p>
                    <Button variant="outline" className="mt-8 uppercase tracking-widest text-xs" onClick={() => setSubmitted(null)}>Send Another</Button>
                  </div>
                ) : (
                  <form onSubmit={(e) => handleSubmit(e, 'call')} className="space-y-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="c-name" className="uppercase text-xs tracking-widest text-muted-foreground">Full Name</Label>
                        <Input id="c-name" required className="bg-background/50 border-border/50 h-12 rounded-none" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="c-email" className="uppercase text-xs tracking-widest text-muted-foreground">Email Address</Label>
                        <Input id="c-email" type="email" required className="bg-background/50 border-border/50 h-12 rounded-none" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="c-company" className="uppercase text-xs tracking-widest text-muted-foreground">Company / Role</Label>
                        <Input id="c-company" required className="bg-background/50 border-border/50 h-12 rounded-none" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="c-intent" className="uppercase text-xs tracking-widest text-muted-foreground">Intent</Label>
                        <Select required>
                          <SelectTrigger className="bg-background/50 border-border/50 h-12 rounded-none">
                            <SelectValue placeholder="Select intent..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="performance">Performance Booking</SelectItem>
                            <SelectItem value="consulting">Consulting</SelectItem>
                            <SelectItem value="media">Media Partnership</SelectItem>
                            <SelectItem value="speaking">Speaking/Events</SelectItem>
                            <SelectItem value="spider">Spider Network</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="c-outcome" className="uppercase text-xs tracking-widest text-muted-foreground">What outcome are you aiming for?</Label>
                      <Input id="c-outcome" required className="bg-background/50 border-border/50 h-12 rounded-none" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="c-message" className="uppercase text-xs tracking-widest text-muted-foreground">Message Details</Label>
                      <Textarea id="c-message" required className="bg-background/50 border-border/50 min-h-[120px] rounded-none resize-y" />
                    </div>
                    <Button type="submit" size="lg" className="w-full bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 h-14 text-base font-bold uppercase tracking-wider rounded-none mt-4">
                      Submit Inquiry
                    </Button>
                  </form>
                )}
              </div>
            </TabsContent>

            {/* MEDIA INQUIRY TAB */}
            <TabsContent value="media" className="mt-0">
              <div className="bg-card border border-border p-8 md:p-12 shadow-2xl relative overflow-hidden">
                {submitted === 'media' ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-primary/20 text-primary flex items-center justify-center rounded-full mx-auto mb-6 text-2xl">✓</div>
                    <h3 className="text-2xl font-bold uppercase mb-4">Media Inquiry Received</h3>
                    <p className="text-muted-foreground">Your media inquiry has been received. We review all submissions within 48 hours.</p>
                    <Button variant="outline" className="mt-8 uppercase tracking-widest text-xs" onClick={() => setSubmitted(null)}>Send Another</Button>
                  </div>
                ) : (
                  <form onSubmit={(e) => handleSubmit(e, 'media')} className="space-y-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="m-name" className="uppercase text-xs tracking-widest text-muted-foreground">Full Name</Label>
                        <Input id="m-name" required className="bg-background/50 border-border/50 h-12 rounded-none" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="m-email" className="uppercase text-xs tracking-widest text-muted-foreground">Email Address</Label>
                        <Input id="m-email" type="email" required className="bg-background/50 border-border/50 h-12 rounded-none" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="m-pub" className="uppercase text-xs tracking-widest text-muted-foreground">Publication / Brand</Label>
                        <Input id="m-pub" required className="bg-background/50 border-border/50 h-12 rounded-none" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="m-type" className="uppercase text-xs tracking-widest text-muted-foreground">Type of Inquiry</Label>
                        <Select required>
                          <SelectTrigger className="bg-background/50 border-border/50 h-12 rounded-none">
                            <SelectValue placeholder="Select type..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="coverage">Event Coverage</SelectItem>
                            <SelectItem value="content">Content Partnership</SelectItem>
                            <SelectItem value="interview">Interview</SelectItem>
                            <SelectItem value="story">Brand Story</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="m-story" className="uppercase text-xs tracking-widest text-muted-foreground">What story are you trying to tell?</Label>
                      <Input id="m-story" required className="bg-background/50 border-border/50 h-12 rounded-none" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="m-message" className="uppercase text-xs tracking-widest text-muted-foreground">Message Details</Label>
                      <Textarea id="m-message" required className="bg-background/50 border-border/50 min-h-[120px] rounded-none resize-y" />
                    </div>
                    <Button type="submit" size="lg" className="w-full bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 h-14 text-base font-bold uppercase tracking-wider rounded-none mt-4">
                      Send Media Inquiry
                    </Button>
                  </form>
                )}
              </div>
            </TabsContent>

            {/* SPEAKING TAB */}
            <TabsContent value="speaking" className="mt-0">
              <div className="bg-card border border-border p-8 md:p-12 shadow-2xl relative overflow-hidden">
                {submitted === 'speaking' ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-primary/20 text-primary flex items-center justify-center rounded-full mx-auto mb-6 text-2xl">✓</div>
                    <h3 className="text-2xl font-bold uppercase mb-4">Speaking Inquiry Received</h3>
                    <p className="text-muted-foreground">Your event inquiry has been received. We review all submissions within 48 hours.</p>
                    <Button variant="outline" className="mt-8 uppercase tracking-widest text-xs" onClick={() => setSubmitted(null)}>Send Another</Button>
                  </div>
                ) : (
                  <form onSubmit={(e) => handleSubmit(e, 'speaking')} className="space-y-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="s-name" className="uppercase text-xs tracking-widest text-muted-foreground">Full Name</Label>
                        <Input id="s-name" required className="bg-background/50 border-border/50 h-12 rounded-none" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="s-email" className="uppercase text-xs tracking-widest text-muted-foreground">Email Address</Label>
                        <Input id="s-email" type="email" required className="bg-background/50 border-border/50 h-12 rounded-none" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="s-org" className="uppercase text-xs tracking-widest text-muted-foreground">Organization</Label>
                        <Input id="s-org" required className="bg-background/50 border-border/50 h-12 rounded-none" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="s-type" className="uppercase text-xs tracking-widest text-muted-foreground">Event Type</Label>
                        <Select required>
                          <SelectTrigger className="bg-background/50 border-border/50 h-12 rounded-none">
                            <SelectValue placeholder="Select type..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="conference">Conference / Summit</SelectItem>
                            <SelectItem value="corporate">Corporate Event</SelectItem>
                            <SelectItem value="private">Private Gathering</SelectItem>
                            <SelectItem value="festival">Festival</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="s-date" className="uppercase text-xs tracking-widest text-muted-foreground">Event Date</Label>
                        <Input id="s-date" type="date" required className="bg-background/50 border-border/50 h-12 rounded-none [color-scheme:dark]" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="s-location" className="uppercase text-xs tracking-widest text-muted-foreground">Location</Label>
                        <Input id="s-location" required className="bg-background/50 border-border/50 h-12 rounded-none" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="s-outcome" className="uppercase text-xs tracking-widest text-muted-foreground">What outcome should this appearance create?</Label>
                      <Input id="s-outcome" required className="bg-background/50 border-border/50 h-12 rounded-none" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="s-message" className="uppercase text-xs tracking-widest text-muted-foreground">Message Details</Label>
                      <Textarea id="s-message" required className="bg-background/50 border-border/50 min-h-[120px] rounded-none resize-y" />
                    </div>
                    <Button type="submit" size="lg" className="w-full bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 h-14 text-base font-bold uppercase tracking-wider rounded-none mt-4">
                      Submit Speaking Inquiry
                    </Button>
                  </form>
                )}
              </div>
            </TabsContent>

          </Tabs>
          
          <div className="text-center mt-10">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              We review all inquiries carefully. You will receive a response within 48 hours.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
