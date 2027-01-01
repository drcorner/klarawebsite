import { useEffect } from "react";
import { Router as LocationProvider, Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import About from "@/pages/About";
import GetInvolved from "@/pages/GetInvolved";
import Donate from "@/pages/Donate";
import DonateThankYou from "@/pages/DonateThankYou";
import ManageDonation from "@/pages/ManageDonation";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import NextGeneration from "@/pages/NextGeneration";
import Clarity from "@/pages/Clarity";
import ClarityIssue from "@/pages/ClarityIssue";
import NotFound from "@/pages/not-found";
import CookieConsent, {
  trackPageVisit,
  hasConsent,
} from "@/components/CookieConsent";
import { useSeo } from "@/hooks/use-seo";

function useScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    // Links such as /get-involved#church land on their section, not the page top.
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location]);
}

function usePageTracking() {
  const [location] = useLocation();

  useEffect(() => {
    if (hasConsent()) {
      trackPageVisit(location);
    }
  }, [location]);
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/get-involved" component={GetInvolved} />
      <Route path="/donate" component={Donate} />
      <Route path="/donate/thank-you" component={DonateThankYou} />
      <Route path="/manage-donation" component={ManageDonation} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/next-generation" component={NextGeneration} />
      <Route path="/clarity" component={Clarity} />
      <Route path="/clarity/:slug" component={ClarityIssue} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  useScrollToTop();
  usePageTracking();
  useSeo();

  return (
    <>
      <Router />
      <CookieConsent />
    </>
  );
}

// ssrPath names the page to draw when the build renders it outside a browser.
function App({ ssrPath }: { ssrPath?: string }) {
  const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

  return (
    <QueryClientProvider client={queryClient}>
      <GoogleReCaptchaProvider reCaptchaKey={recaptchaSiteKey || ""}>
        <TooltipProvider>
          <Toaster />
          <LocationProvider ssrPath={ssrPath}>
            <AppContent />
          </LocationProvider>
        </TooltipProvider>
      </GoogleReCaptchaProvider>
    </QueryClientProvider>
  );
}

export default App;
