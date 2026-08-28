import { useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from "react-helmet-async";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/layout";

import Home from "@/pages/home";
import Album from "@/pages/album";
import Music from "@/pages/music";
import Videos from "@/pages/videos";
import Live from "@/pages/live";
import Freestyles from "@/pages/freestyles";
import Book from "@/pages/book";
import Press from "@/pages/press";
import Booking from "@/pages/booking";
import SpiderNetwork from "@/pages/spider-network";
import Links from "@/pages/links";

// New Pages
import About from "@/pages/about";
import WorkWithDavid from "@/pages/work-with-david";
import ConsultingAI from "@/pages/consulting-ai";
import Media from "@/pages/media";
import SpeakingEvents from "@/pages/speaking-events";
import Insights from "@/pages/insights";
import Team from "@/pages/team";
import Testimonials from "@/pages/testimonials";
import Events from "@/pages/events";
import Contact from "@/pages/contact";
import Ventures from "@/pages/ventures";
import Connections from "@/pages/connections";

const queryClient = new QueryClient();

// Scroll to top on route change
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  return (
    <Layout>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/work-with-david" component={WorkWithDavid} />
        <Route path="/consulting-ai" component={ConsultingAI} />
        <Route path="/media" component={Media} />
        <Route path="/speaking-events" component={SpeakingEvents} />
        <Route path="/insights" component={Insights} />
        <Route path="/team" component={Team} />
        <Route path="/testimonials" component={Testimonials} />
        <Route path="/events" component={Events} />
        <Route path="/contact" component={Contact} />
        <Route path="/ventures" component={Ventures} />
        <Route path="/connections" component={Connections} />
        
        <Route path="/album" component={Album} />
        <Route path="/music" component={Music} />
        <Route path="/videos" component={Videos} />
        <Route path="/live" component={Live} />
        <Route path="/freestyles" component={Freestyles} />
        <Route path="/book" component={Book} />
        <Route path="/press" component={Press} />
        <Route path="/booking" component={Booking} />
        <Route path="/spider-network" component={SpiderNetwork} />
        <Route path="/links" component={Links} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
