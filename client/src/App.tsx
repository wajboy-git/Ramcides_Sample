import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FloatingBanner } from "@/components/ui/FloatingBanner";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Media from "@/pages/Media";
import Corporate from "@/pages/Corporate";
import Events from "@/pages/Events";
import Research from "@/pages/Research";
import Sustainability from "@/pages/Sustainability";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/products" component={Products} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/media" component={Media} />
      <Route path="/corporate" component={Corporate} />
      <Route path="/events/cac-2026" component={Events} />
      <Route path="/research" component={Research} />
      <Route path="/sustainability" component={Sustainability} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <FloatingBanner />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
