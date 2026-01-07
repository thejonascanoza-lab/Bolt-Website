import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Pricing from "./pages/Pricing";
import Capture from "./pages/Capture";
import Nurture from "./pages/Nurture";
import Close from "./pages/Close";
import FAQ from "./pages/FAQ";
import Integrations from "./pages/Integrations";
import Blog from "./pages/Blog";
import AIEmployee from "./pages/AIEmployee";
import Addons from "./pages/Addons";
import DownloadApp from "./pages/DownloadApp";
import Affiliate from "./pages/Affiliate";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/capture" element={<Capture />} />
          <Route path="/nurture" element={<Nurture />} />
          <Route path="/close" element={<Close />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/ai-employee" element={<AIEmployee />} />
          <Route path="/addons" element={<Addons />} />
          <Route path="/download-app" element={<DownloadApp />} />
          <Route path="/affiliate" element={<Affiliate />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
