import { CheckCircle, Star, Clock, Shield, UserCheck, PenTool } from "lucide-react";

const reasons = [
  {
    icon: Clock,
    title: "Fast Response Time",
    description: "We arrive in 15-30 minutes anywhere in Metro Detroit. We know your time is valuable."
  },
  {
    icon: Shield,
    title: "Licensed & Insured",
    description: "Fully licensed, bonded, and insured for your peace of mind. Professional service guaranteed."
  },
  {
    icon: UserCheck,
    title: "Experienced Technicians",
    description: "Our team consists of highly trained, background-checked professionals with years of experience."
  },
  {
    icon: Star,
    title: "Top Rated Service",
    description: "Hundreds of 5-star reviews from satisfied customers across Detroit and surrounding suburbs."
  },
  {
    icon: PenTool,
    title: "Latest Tools",
    description: "We use state-of-the-art equipment to open locks without damage whenever possible."
  },
  {
    icon: CheckCircle,
    title: "Fair Pricing",
    description: "Upfront pricing with no hidden fees. We believe in honest work for an honest price."
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4">Why Choose Mi Lock Pros?</h2>
          <p className="text-lg text-muted-foreground">
            We take pride in being the most reliable and professional locksmith service in the area.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-muted/30 transition-colors border border-transparent hover:border-border/50">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                <reason.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">{reason.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
