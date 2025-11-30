import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ServiceArea from "@/components/sections/ServiceArea";
import { Phone } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        <Services />
        <WhyChooseUs />
        <ServiceArea />
        
        {/* Final CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Need a Locksmith Now?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Don't wait outside. Our expert technicians are ready to help you get back to your day.
            </p>
            <a 
              href="tel:7346199452" 
              className="inline-flex items-center justify-center gap-2 bg-white text-primary hover:bg-gray-100 text-xl font-bold py-4 px-8 rounded-full shadow-lg transition-all hover:scale-105"
            >
              <Phone className="w-6 h-6" />
              Call (734) 619-9452
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
