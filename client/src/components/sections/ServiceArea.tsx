import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const cities = [
  "Detroit", "Dearborn", "Livonia", "Canton", "Troy", 
  "Farmington Hills", "Southfield", "Westland", "Rochester Hills", 
  "Novi", "Pontiac", "Taylor", "Royal Oak", "St. Clair Shores", 
  "Sterling Heights", "Warren", "Bloomfield Hills", "Birmingham",
  "Redford", "Roseville", "Eastpointe", "Grosse Pointe",
  "Romulus", "Garden City", "Inkster", "Allen Park",
  "Dearborn Heights", "Lincoln Park", "Madison Heights", "Oak Park",
  "Wyandotte", "Northville", "Plymouth", "Ferndale", "Auburn Hills"
];

const counties = ["Wayne County", "Oakland County", "Macomb County", "Washtenaw County"];

export default function ServiceArea() {
  return (
    <section id="areas" className="py-20 bg-secondary text-white relative overflow-hidden">
      {/* Abstract map pattern background */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/shattered-island.png')] opacity-10 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-accent text-white px-3 py-1 rounded-full text-xs font-bold mb-6 uppercase tracking-widest">
              <MapPin className="w-3 h-3" /> Mobile Locksmith Near Me
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Locksmith Service Area</h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Mi Lock Pros operates a fleet of mobile locksmith vans throughout Metro Detroit. We provide fast, local service to <span className="text-white font-bold">Wayne, Oakland, and Macomb counties</span>.
            </p>
            
            <div className="mb-8">
              <h3 className="text-lg font-bold text-primary mb-3">Counties Served:</h3>
              <div className="flex flex-wrap gap-2">
                {counties.map((county) => (
                  <span key={county} className="bg-white/10 px-3 py-1 rounded-md text-sm border border-white/20">
                    {county}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-8 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-4 text-primary">Average Response Times</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <span>Detroit & Dearborn</span>
                  <span className="font-bold text-accent">15-20 Mins</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <span>Troy & Rochester</span>
                  <span className="font-bold text-accent">20-25 Mins</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <span>Canton & Plymouth</span>
                  <span className="font-bold text-accent">20-30 Mins</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Warren & Sterling Heights</span>
                  <span className="font-bold text-accent">20-30 Mins</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white text-secondary rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-primary" /> Cities We Serve
              </h3>
              <p className="text-muted-foreground mb-6 text-sm">
                Searching for "locksmith near me"? We have technicians stationed in and around these major Metro Detroit locations:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-4">
                {cities.map((city, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors cursor-default">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent/50" />
                    {city}
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  Don't see your city? We likely cover it! We travel up to 50 miles from Detroit.
                </p>
                <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-white font-bold" asChild>
                  <a href="tel:7346199452">Check Availability: (734) 619-9452</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
