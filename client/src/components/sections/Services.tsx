import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Car, Home, Building2, Clock, Key, Wrench, ShieldCheck, Unlock } from "lucide-react";
import carImage from "@assets/generated_images/automotive_locksmith_with_car_keys.png";
import commercialImage from "@assets/generated_images/commercial_high_security_lock.png";

const services = [
  {
    id: "automotive",
    title: "Automotive Locksmith",
    description: "Complete car locksmith services for all makes and models. We come to you for on-site key generation and programming.",
    icon: Car,
    image: carImage,
    features: [
      "Car Lockout Service", 
      "Lost Car Key Replacement", 
      "Transponder Key Programming", 
      "Laser Cut Keys", 
      "Ignition Switch Repair", 
      "Broken Key Extraction",
      "Key Fob Duplication",
      "Trunk Unlocking"
    ]
  },
  {
    id: "residential",
    title: "Residential Locksmith",
    description: "Secure your home and family with our professional residential services. From emergency house lockouts to security upgrades.",
    icon: Home,
    image: null, 
    features: [
      "Emergency House Lockout", 
      "Lock Rekeying & Key Change", 
      "Deadbolt Installation", 
      "Smart Lock Installation", 
      "High-Security Locks", 
      "Mailbox Lock Replacement", 
      "Sliding Door Locks",
      "Garage Door Keypads"
    ]
  },
  {
    id: "commercial",
    title: "Commercial Locksmith",
    description: "Heavy-duty security solutions for businesses, offices, schools, and retail stores. Licensed and insured commercial specialists.",
    icon: Building2,
    image: commercialImage,
    features: [
      "Commercial Lockout Service", 
      "Master Key Systems", 
      "Panic Bars / Push Bars", 
      "Access Control Systems", 
      "File Cabinet Locks", 
      "Safe Opening & Repair", 
      "Door Closer Installation",
      "High-Security Cylinders"
    ]
  },
  {
    id: "emergency",
    title: "24/7 Emergency Service",
    description: "Fastest mobile locksmith in Metro Detroit. Our emergency units are fully equipped to handle any lock or key situation on the spot.",
    icon: Clock,
    image: null,
    features: [
      "15-30 Minute Response", 
      "24 Hour Locksmith Near Me", 
      "Weekend & Holiday Service", 
      "Mobile Locksmith Unit", 
      "Burglary Damage Repair", 
      "Emergency Board Up",
      "Car Unlock Service",
      "Safe Cracking"
    ]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4">Comprehensive Locksmith Services</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Mi Lock Pros is your one-stop shop for all security needs. We specialize in <span className="font-semibold text-secondary">automotive key generation</span>, <span className="font-semibold text-secondary">residential rekeying</span>, and <span className="font-semibold text-secondary">commercial access control</span>.
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm font-medium text-muted-foreground">
            <span className="bg-white px-3 py-1 rounded-full border shadow-sm">Key Cutting</span>
            <span className="bg-white px-3 py-1 rounded-full border shadow-sm">Lock Picking</span>
            <span className="bg-white px-3 py-1 rounded-full border shadow-sm">Security Upgrades</span>
            <span className="bg-white px-3 py-1 rounded-full border shadow-sm">Mobile Service</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card key={service.id} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col h-full">
              {service.image ? (
                <div className="h-48 overflow-hidden relative group">
                  <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={service.image} 
                    alt={service.title + " Metro Detroit"} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white p-2 rounded-full z-20 shadow-md">
                    <service.icon className="w-6 h-6 text-accent" />
                  </div>
                </div>
              ) : (
                <div className="h-48 bg-secondary flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors" />
                  <service.icon className="w-20 h-20 text-white/20 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-white p-2 rounded-full z-20 shadow-md">
                    <service.icon className="w-6 h-6 text-accent" />
                  </div>
                </div>
              )}
              
              <CardHeader>
                <CardTitle className="text-xl font-bold text-secondary">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-base mb-4">{service.description}</CardDescription>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-0 mt-auto">
                <Button className="w-full bg-secondary hover:bg-secondary/90 text-white" asChild>
                  <a href="tel:7346199452">Call for {service.title}</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
