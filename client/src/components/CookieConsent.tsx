import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const COOKIE_CONSENT_KEY = "klara_cookie_consent";
const VISITOR_ID_KEY = "klara_visitor_id";

function generateVisitorId(): string {
  return 'v_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

export function getVisitorId(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(VISITOR_ID_KEY);
}

export function hasConsent(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(COOKIE_CONSENT_KEY) === 'accepted';
}

export async function trackPageVisit(page: string): Promise<void> {
  if (!hasConsent()) return;
  
  const visitorId = getVisitorId();
  if (!visitorId) return;
  
  try {
    await fetch('/api/track-visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visitorId, page }),
    });
  } catch (error) {
    console.error('Failed to track visit:', error);
  }
}

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
    
    let visitorId = localStorage.getItem(VISITOR_ID_KEY);
    if (!visitorId) {
      visitorId = generateVisitorId();
      localStorage.setItem(VISITOR_ID_KEY, visitorId);
    }
    
    document.cookie = `klara_visitor=${visitorId}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    
    trackPageVisit(window.location.pathname);
    
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div 
      role="region"
      aria-label="Cookie choice"
      className="fixed bottom-0 inset-x-0 z-40 bg-cream border-t border-charcoal/15 shadow-[0_-6px_24px_rgba(30,41,59,0.10)]"
      data-testid="cookie-consent-banner"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 md:py-4">
        <div className="flex flex-col md:flex-row md:items-center gap-x-8 gap-y-2">
          <div className="flex-1">
            <p className="text-charcoal text-sm md:text-base leading-normal">
              We'd like to use cookies to see how our site is used. Read our{" "}
              <Link 
                href="/privacy-policy" 
                className="text-primary hover:text-primary/80 underline underline-offset-2"
                data-testid="link-privacy-policy"
              >
                Privacy Policy
              </Link>.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDecline}
              className="min-h-11 text-charcoal border-charcoal/30 rounded-full"
              data-testid="button-decline-cookies"
            >
              Decline
            </Button>
            <Button
              size="sm"
              onClick={handleAccept}
              className="min-h-11 bg-primary text-cream rounded-full"
              data-testid="button-accept-cookies"
            >
              Accept
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
