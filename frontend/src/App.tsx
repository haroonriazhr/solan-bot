import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Prices from "@/pages/Prices";
import FAQ from "@/pages/FAQ";
import SourceCode from "@/pages/SourceCode";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";
import BotPage from "./pages/BotPage";
import WalletProviders from "./wallet/WalletProviders";
function Router() {
  return (
    <>
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/prices" component={Prices} />
        <Route path="/faq" component={FAQ} />
        <Route path="/source-code" component={SourceCode} />
        <Route path="/contact" component={Contact} />
        <Route path="/bot" component={BotPage} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="dark">
          <Toaster />
<WalletProviders> <Router /></WalletProviders>
         
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
