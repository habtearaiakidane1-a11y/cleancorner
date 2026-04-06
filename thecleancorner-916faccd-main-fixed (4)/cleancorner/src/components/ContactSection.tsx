import { Phone, Mail, MapPin, Clock } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Get in <span className="text-gradient">Touch</span>
        </h2>
        <p className="text-muted-foreground text-center text-lg mb-16 max-w-2xl mx-auto">
          Have a question or ready to book? Reach out and we'll get back to you fast.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <a
            href="tel:3435002280"
            className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:-translate-y-1 transition-all duration-200 group"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Call or Text Us</p>
              <p className="font-bold text-foreground text-lg">343-500-2280</p>
              <p className="text-xs text-primary mt-1">Tap to call</p>
            </div>
          </a>

          <a
            href="mailto:info@thecleancornerr.com"
            className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:-translate-y-1 transition-all duration-200 group"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Email Us</p>
              <p className="font-bold text-foreground">info@thecleancornerr.com</p>
              <p className="text-xs text-primary mt-1">Tap to email</p>
            </div>
          </a>

          <div className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-card border border-border">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Service Area</p>
              <p className="font-bold text-foreground">Ottawa & Surrounding Areas</p>
              <p className="text-xs text-muted-foreground mt-1">Gatineau, Kanata, Barrhaven & more</p>
            </div>
          </div>

          <div className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-card border border-border">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Response Time</p>
              <p className="font-bold text-foreground">Within 24 Hours</p>
              <p className="text-xs text-muted-foreground mt-1">Mon – Sat, 8am – 7pm</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
