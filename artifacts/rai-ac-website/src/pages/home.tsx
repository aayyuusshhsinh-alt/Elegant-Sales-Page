import { motion } from "framer-motion";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Settings, 
  Wrench, 
  ShieldCheck, 
  Users, 
  Building2, 
  ArrowRight,
  Fan,
  ThermometerSnowflake,
  Clock,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logoPath from "@assets/logo_1775712687016.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-[100dvh] bg-background selection:bg-primary/20 selection:text-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg overflow-hidden bg-white flex items-center justify-center border border-border/50 shadow-sm">
              <img src={logoPath} alt="Rai Air Conditioner Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="font-bold text-lg md:text-xl text-primary tracking-tight leading-none">Rai Air Conditioner</h1>
              <p className="text-xs text-muted-foreground font-medium tracking-wide uppercase">Pvt. Ltd.</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">About</a>
            <a href="#services" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Services</a>
            <a href="#team" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Team</a>
            <a href="#clients" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Clients</a>
            <Button asChild className="rounded-full shadow-md shadow-primary/20">
              <a href="#contact">Contact Us</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50 z-10" />
          <img 
            src="/images/hero-hvac.png" 
            alt="Commercial HVAC Installation" 
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 mb-6">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-sm font-semibold tracking-wide">20+ Years of Excellence in East Delhi</span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
              Climate Control You Can <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Trust.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Expert installation, repair, and maintenance for factories, commercial offices, and residential spaces. Your trusted neighborhood contractor, scaled for industrial performance.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-full text-base h-14 px-8 shadow-lg shadow-primary/20 hover-elevate">
                <a href="#services" className="flex items-center gap-2">Explore Services <ArrowRight className="w-5 h-5" /></a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full text-base h-14 px-8 bg-background/50 backdrop-blur hover-elevate">
                <a href="#contact" className="flex items-center gap-2"><Phone className="w-5 h-5" /> +91 9899 556 605</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats / Quick Info */}
      <section className="py-12 bg-primary/5 border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl font-bold text-primary mb-2">20+</span>
              <span className="text-sm text-muted-foreground font-medium">Years Experience</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl font-bold text-primary mb-2">25+</span>
              <span className="text-sm text-muted-foreground font-medium">Expert Technicians</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl font-bold text-primary mb-2">100%</span>
              <span className="text-sm text-muted-foreground font-medium">East Delhi Coverage</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl font-bold text-primary mb-2">24/7</span>
              <span className="text-sm text-muted-foreground font-medium">Support Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
                A Legacy of <br/><span className="text-primary">Honest Dedication.</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Founded by Vipin Rai, with over two decades of hands-on experience, and co-directed by Reema Rai, we have grown from a small neighborhood contractor into East Delhi's most reliable HVAC partner.
              </motion.p>
              <motion.p variants={fadeUp} className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We believe in delivering technical excellence without compromising on flexibility, honesty, and innovation. Whether it's a massive industrial plant or a single window AC, we bring the same level of rigorous dedication to every project.
              </motion.p>
              
              <motion.div variants={fadeUp} className="grid grid-cols-2 gap-6 mt-8">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Uncompromising Quality</h4>
                    <p className="text-sm text-muted-foreground mt-1">Rigorous standards for every installation and repair.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">On-Time Delivery</h4>
                    <p className="text-sm text-muted-foreground mt-1">We respect your schedule and operational uptime.</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-[2rem] transform rotate-3" />
              <img 
                src="/images/tech-repair.png" 
                alt="Technician repairing AC" 
                className="relative rounded-2xl shadow-2xl object-cover w-full aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services & Products */}
      <section id="services" className="py-24 bg-card border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Comprehensive <span className="text-primary">Climate Solutions</span></h2>
            <p className="text-lg text-muted-foreground">From single-unit residential repairs to massive industrial Centre Plants, our technical competency spans the entire spectrum of HVAC systems.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Products */}
            <div className="bg-background rounded-3xl p-8 border border-border/50 shadow-sm hover-elevate transition-all group">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Fan className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Systems & Products</h3>
              <ul className="space-y-3">
                {['Window AC & Split AC', 'Package AC Units', 'Centre Plant Systems', 'VRF & VRB Technologies'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="bg-background rounded-3xl p-8 border border-border/50 shadow-sm hover-elevate transition-all group">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Wrench className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Core Services</h3>
              <ul className="space-y-3">
                {['New System Installation', 'Preventative Maintenance', 'Emergency Repairs', 'System Upgrades & Retrofits'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sectors */}
            <div className="bg-background rounded-3xl p-8 border border-border/50 shadow-sm hover-elevate transition-all group">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Building2 className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Sectors We Serve</h3>
              <ul className="space-y-3">
                {['Factories & Industries', 'Schools & Universities', 'Commercial Offices', 'Retail Shops & Residential'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-16 rounded-3xl overflow-hidden relative h-[400px]">
            <div className="absolute inset-0 bg-black/40 z-10 mix-blend-multiply" />
            <img src="/images/vrf-system.png" alt="VRF System" className="w-full h-full object-cover" />
            <div className="absolute inset-0 z-20 flex items-center justify-center text-center p-8">
              <div>
                <h3 className="text-3xl font-bold text-white mb-4 shadow-sm">Advanced VRF/VRB Implementation</h3>
                <p className="text-white/90 max-w-2xl mx-auto text-lg">We specialize in modern variable refrigerant flow systems for optimal energy efficiency and zoned climate control in large commercial spaces.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-[2rem] transform -rotate-3" />
              <img 
                src="/images/team-photo.png" 
                alt="Our Team" 
                className="relative rounded-2xl shadow-2xl object-cover w-full aspect-[4/3]"
              />
            </div>
            
            <motion.div 
              className="order-1 lg:order-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary-foreground border border-secondary/20 mb-6">
                <Users className="w-4 h-4" />
                <span className="text-sm font-semibold tracking-wide">Our Backbone</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
                Technical Expertise <br/><span className="text-secondary">You Can Rely On.</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our strength lies in our people. With over 25 experienced service technicians, our core team brings decades of combined troubleshooting and installation expertise to every site.
              </motion.p>
              
              <motion.div variants={fadeUp} className="grid grid-cols-2 gap-x-8 gap-y-6">
                <div>
                  <h4 className="font-bold text-lg text-foreground">Anil Kumar</h4>
                  <p className="text-primary font-medium text-sm">15+ Years Experience</p>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground">Rohit</h4>
                  <p className="text-primary font-medium text-sm">15+ Years Experience</p>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground">Sumit</h4>
                  <p className="text-primary font-medium text-sm">10+ Years Experience</p>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground">Shivam</h4>
                  <p className="text-primary font-medium text-sm">8+ Years Experience</p>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground">Amerendra</h4>
                  <p className="text-primary font-medium text-sm">7+ Years Experience</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Major Clients */}
      <section id="clients" className="py-24 bg-primary/5 border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Trusted by <span className="text-primary">Industry Leaders</span></h2>
            <p className="text-lg text-muted-foreground">We are proud to maintain the environments of some of the most demanding industrial and commercial facilities in the region.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              "Shimhaoli Sugars Ltd.",
              "Anu Worls Pvt. Ltd.",
              "Anu Extrussions Pvt. Ltd.",
              "Anu Overseas Pvt. Ltd.",
              "Maharishi University of IT",
              "Nova Kota House Nevel Mess",
              "Bansal Wire Industries Ltd.",
              "Erco Travels Pvt. Ltd.",
              "Regent Lighting Pvt. Ltd.",
              "Various Govt. Projects"
            ].map((client, idx) => (
              <div key={idx} className="bg-background border border-border/50 rounded-2xl p-6 flex items-center justify-center text-center min-h-[100px] shadow-sm hover:border-primary/30 transition-colors">
                <span className="font-semibold text-foreground/80">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto bg-card rounded-[3rem] border border-border/50 shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-5 h-full">
              <div className="md:col-span-2 bg-primary p-10 text-primary-foreground flex flex-col">
                <h3 className="text-3xl font-bold mb-4">Get in Touch</h3>
                <p className="text-primary-foreground/80 mb-12">Need emergency repair or a quote for a new installation? We're ready to help.</p>
                
                <div className="space-y-8 mt-auto">
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 shrink-0" />
                    <div>
                      <p className="font-semibold">Call Us</p>
                      <p className="text-primary-foreground/80 mt-1">+91 9899 556 605</p>
                      <p className="text-primary-foreground/80">+91 11 2247 1677</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 shrink-0" />
                    <div>
                      <p className="font-semibold">Email Us</p>
                      <p className="text-primary-foreground/80 mt-1 uppercase text-sm">RAIAIRCONDITIONS@GMAIL.COM</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 shrink-0" />
                    <div>
                      <p className="font-semibold">Visit Us</p>
                      <p className="text-primary-foreground/80 mt-1">E-11A, Street No. 1,<br/>West Vinod Nagar,<br/>Delhi - 110092</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="md:col-span-3 p-10 flex flex-col justify-center bg-card">
                <h3 className="text-2xl font-bold text-foreground mb-8">Send us a message</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Name</label>
                      <input type="text" className="w-full h-12 px-4 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Your name" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Phone</label>
                      <input type="tel" className="w-full h-12 px-4 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Your phone number" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Service Required</label>
                    <select className="w-full h-12 px-4 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-foreground">
                      <option>New Installation</option>
                      <option>Repair & Maintenance</option>
                      <option>AMC Contract</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Message</label>
                    <textarea className="w-full p-4 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all min-h-[120px]" placeholder="Tell us about your requirement..."></textarea>
                  </div>
                  <Button size="lg" className="w-full h-14 rounded-xl text-base shadow-md shadow-primary/20 hover-elevate">
                    Send Request
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111827] pt-20 pb-10 text-white border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center p-1">
                  <img src={logoPath} alt="Logo" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="font-bold text-xl tracking-tight leading-none text-white">Rai Air Conditioner</h4>
                  <p className="text-xs text-white/60 font-medium uppercase tracking-widest mt-1">Pvt. Ltd.</p>
                </div>
              </div>
              <p className="text-white/60 max-w-sm mb-6 leading-relaxed">
                Professional climate control solutions for East Delhi. Delivering excellence, honesty, and innovation for over 20 years.
              </p>
              <div className="flex gap-4">
                <div className="text-xs text-white/50 border border-white/10 rounded-lg px-3 py-2 bg-white/5">
                  <span className="block text-white/40 mb-1">CIN</span>
                  U52603DL2012PTC241656
                </div>
                <div className="text-xs text-white/50 border border-white/10 rounded-lg px-3 py-2 bg-white/5">
                  <span className="block text-white/40 mb-1">GSTN</span>
                  07AAGCR0360P1Z3
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-4 text-white/60">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#clients" className="hover:text-white transition-colors">Major Clients</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Values</h4>
              <ul className="space-y-4 text-white/60">
                <li>Flexibility</li>
                <li>Honesty</li>
                <li>Dedication</li>
                <li>Delivery</li>
                <li>Innovation</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
            <p>© {new Date().getFullYear()} Rai Air Conditioner Pvt. Ltd. All rights reserved.</p>
            <p>PAN: AAGCR0360P</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
