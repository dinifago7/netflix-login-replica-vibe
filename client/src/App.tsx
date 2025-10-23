import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Switch } from "wouter";
import BotProtection from "@/components/BotProtection";
import Index from "./pages/Index";
import Billing from "./pages/Billing";
import Thanks from "./pages/Thanks";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BotProtection>
        <Switch>
          <Route path="/" component={Index} />
          <Route path="/billing" component={Billing} />
          <Route path="/thanks" component={Thanks} />
          <Route component={NotFound} />
        </Switch>
      </BotProtection>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
