import { Button } from "@/components/ui/button";
import { Phone, Shield, Clock, MapPin, Key, Car, Lock, Home } from "lucide-react";
import heroImage from "@assets/generated_images/professional_locksmith_working_on_a_door_lock.png";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden bg-secondary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-transparent z-10" />
        <img 
          src={heroImage} 
          alt="Professional Locksmith Metro Detroit" 
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-20 pt-10">
        <div className="max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-full text-sm font-bold mb-6 uppercase tracking-wide"
          >
            <Clock className="w-4 h-4" /> 24/7 Mobile Locksmith Service
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            METRO DETROIT'S <br />
            <span className="text-primary">#1 LOCKSMITH</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed"
          >
            Fast, affordable, and reliable locksmith services. From <strong className="text-white">car key replacement</strong> and <strong className="text-white">house lockouts</strong> to <strong className="text-white">commercial lock installation</strong>. We are the local experts you can trust.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button size="lg" className="h-14 px-8 text-lg bg-accent hover:bg-accent/90 text-white font-bold shadow-xl shadow-accent/20" asChild>
              <a href="tel:7346199452">
                <Phone className="w-5 h-5 mr-2" />
                CALL (734) 619-9452
              </a>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg text-white border-white/30 hover:bg-white/10 font-medium" asChild>
              <a href="#services">
                Our Services
              </a>
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-4 text-gray-400 text-sm font-medium"
          >
            <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
              <Car className="w-4 h-4 text-primary" /> Car Keys Made
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
              <Home className="w-4 h-4 text-primary" /> House Unlocks
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
              <Lock className="w-4 h-4 text-primary" /> Rekey Service
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
              <Shield className="w-4 h-4 text-primary" /> Licensed
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
