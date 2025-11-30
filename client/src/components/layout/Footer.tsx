import { MapPin, Phone, Mail, Clock, ShieldCheck, Facebook, Instagram, Twitter, Key, Car, Home, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8 border-t-4 border-accent">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xl">
                Mi
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight leading-none text-white">
                  LOCK PROS
                </span>
                <span className="text-xs font-medium text-gray-400 tracking-widest">
                  METRO DETROIT
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted local locksmith partner. Licensed, bonded, and insured. Providing top-tier security solutions for homes, businesses, and vehicles across Wayne, Oakland, and Macomb counties.
            </p>
            <div className="flex gap-4 pt-2">
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-white/10 hover:bg-primary hover:text-white">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-white/10 hover:bg-primary hover:text-white">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-white/10 hover:bg-primary hover:text-white">
                <Twitter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Popular Services - SEO Rich */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-accent">
              Locksmith Services
            </h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2"><Car className="w-3 h-3 text-accent"/> Car Key Replacement</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2"><Car className="w-3 h-3 text-accent"/> Emergency Car Unlock</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2"><Car className="w-3 h-3 text-accent"/> Key Fob Programming</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2"><Home className="w-3 h-3 text-accent"/> House Lockout Service</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2"><Home className="w-3 h-3 text-accent"/> Lock Rekeying & Change</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2"><Building2 className="w-3 h-3 text-accent"/> Commercial Door Locks</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2"><Building2 className="w-3 h-3 text-accent"/> Master Key Systems</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2"><Key className="w-3 h-3 text-accent"/> Broken Key Extraction</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-accent">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent mt-1 shrink-0" />
                <div>
                  <span className="block text-xs text-gray-400 uppercase tracking-wide">24/7 Locksmith Hotline</span>
                  <a href="tel:7346199452" className="text-lg font-bold text-white hover:text-primary transition-colors">(734) 619-9452</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-1 shrink-0" />
                <div>
                  <span className="block text-xs text-gray-400 uppercase tracking-wide">Serving All Areas</span>
                  <span className="text-gray-300">Metro Detroit, Wayne County,<br/>Oakland County, Macomb County</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent mt-1 shrink-0" />
                <div>
                  <span className="block text-xs text-gray-400 uppercase tracking-wide">Hours of Operation</span>
                  <span className="text-gray-300">Open 24 Hours / 7 Days<br/>Including Holidays</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Badge / Cert */}
          <div className="bg-white/5 p-6 rounded-lg border border-white/10">
            <h4 className="font-bold text-white mb-2 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-accent" />
              100% Satisfaction
            </h4>
            <p className="text-sm text-gray-400 mb-4">
              Our mobile technicians are fully equipped, licensed, and ready to help you get back on the road or into your home safely.
            </p>
            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold" asChild>
              <a href="tel:7346199452">Call Now: (734) 619-9452</a>
            </Button>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; {currentYear} Mi Lock Pros. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-4 mt-4 md:mt-0">
              <span className="text-gray-600">Local Locksmith Detroit</span>
              <span className="text-gray-600">•</span>
              <span className="text-gray-600">Car Key Programmer</span>
              <span className="text-gray-600">•</span>
              <span className="text-gray-600">Emergency Door Unlock</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
