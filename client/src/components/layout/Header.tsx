import { Phone, Menu, X, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/">
              <a className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xl">
                  Mi
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold tracking-tight leading-none text-secondary">
                    LOCK PROS
                  </span>
                  <span className="text-xs font-medium text-muted-foreground tracking-widest">
                    METRO DETROIT
                  </span>
                </div>
              </a>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#services"><a className="text-sm font-medium hover:text-primary transition-colors">Services</a></Link>
            <Link href="#areas"><a className="text-sm font-medium hover:text-primary transition-colors">Service Areas</a></Link>
            <Link href="#why-us"><a className="text-sm font-medium hover:text-primary transition-colors">Why Us</a></Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex flex-col items-end mr-2">
              <span className="text-xs font-bold text-accent uppercase tracking-wider flex items-center gap-1">
                <Clock className="w-3 h-3" /> 24/7 Emergency Service
              </span>
              <a href="tel:7346199452" className="text-lg font-bold text-secondary hover:text-primary transition-colors flex items-center gap-2">
                (734) 619-9452
              </a>
            </div>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold shadow-lg shadow-accent/20 animate-pulse" asChild>
              <a href="tel:7346199452">
                <Phone className="w-4 h-4 mr-2" />
                CALL NOW
              </a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-secondary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background p-4 space-y-4 animate-in slide-in-from-top-5">
          <nav className="flex flex-col gap-4">
            <Link href="#services" onClick={() => setIsMenuOpen(false)}><a className="text-base font-medium p-2 hover:bg-muted rounded-md">Services</a></Link>
            <Link href="#areas" onClick={() => setIsMenuOpen(false)}><a className="text-base font-medium p-2 hover:bg-muted rounded-md">Service Areas</a></Link>
            <Link href="#why-us" onClick={() => setIsMenuOpen(false)}><a className="text-base font-medium p-2 hover:bg-muted rounded-md">Why Us</a></Link>
          </nav>
          <div className="pt-4 border-t">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-center gap-2 text-accent font-bold">
                <Clock className="w-4 h-4" /> 24/7 Emergency Service
              </div>
              <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-white font-bold" asChild>
                <a href="tel:7346199452">
                  <Phone className="w-4 h-4 mr-2" />
                  (734) 619-9452
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
