import { motion, useScroll, useTransform, useInView, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Wrench, 
  ShieldCheck, 
  Users, 
  Building2, 
  ArrowRight,
  Fan,
  Clock,
  CheckCircle2,
  ChevronUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logoPath from "@assets/logo_1775712687016.jpeg";

/* ─── animation variants ────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};
const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};
const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};
const scaleIn = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};
const staggerFast = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } }
};

function inViewProps(margin = "-80px") {
  return { initial: "hidden", whileInView: "visible", viewport: { once: true, margin } };
}

/* ─── animated counter ──────────────────────────────────────── */
function AnimatedCounter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate(v) {
        if (ref.current) ref.current.textContent = Math.round(v) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

/* ─── scroll-to-top button ──────────────────────────────────── */
function ScrollTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const h = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 24 }}
      transition={{ duration: 0.3 }}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30 cursor-pointer"
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.94 }}
      aria-label="Scroll to top"
    >
      <ChevronUp className="w-5 h-5" />
    </motion.button>
  );
}

/* ─── service card ──────────────────────────────────────────── */
function ServiceCard({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -8, boxShadow: "0 24px 48px -8px rgba(54,116,160,0.18)" }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="bg-background rounded-3xl p-8 border border-border/50 shadow-sm cursor-default"
    >
      <motion.div
        className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6"
        whileHover={{ scale: 1.15, rotate: 6 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {icon}
      </motion.div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3 text-muted-foreground">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"
              whileHover={{ scale: 2 }}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/* ─── client card ───────────────────────────────────────────── */
function ClientCard({ name }: { name: string }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ scale: 1.04, borderColor: "hsl(var(--primary) / 0.5)", boxShadow: "0 8px 28px -4px rgba(54,116,160,0.15)" }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="bg-background border border-border/50 rounded-2xl p-6 flex items-center justify-center text-center min-h-[100px] shadow-sm cursor-default"
    >
      <span className="font-semibold text-foreground/80">{name}</span>
    </motion.div>
  );
}

/* ─── team member ───────────────────────────────────────────── */
function TeamMember({ name, years }: { name: string; years: string }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ x: 6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="flex items-center gap-3 cursor-default"
    >
      <motion.div
        className="w-2 h-2 rounded-full bg-primary shrink-0"
        whileHover={{ scale: 2.5 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      />
      <div>
        <h4 className="font-bold text-lg text-foreground">{name}</h4>
        <p className="text-primary font-medium text-sm">{years}</p>
      </div>
    </motion.div>
  );
}

/* ─── stat item ─────────────────────────────────────────────── */
function StatItem({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) {
  return (
    <motion.div
      variants={fadeUp}
      className="flex flex-col items-center text-center"
    >
      <span className="text-4xl md:text-5xl font-bold text-primary mb-2">
        <AnimatedCounter to={value} suffix={suffix} />
      </span>
      <span className="text-sm text-muted-foreground font-medium">{label}</span>
    </motion.div>
  );
}

/* ─── page ──────────────────────────────────────────────────── */
export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroImgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <div className="min-h-[100dvh] bg-background selection:bg-primary/20 selection:text-primary">
      <ScrollTop />

      {/* ── Navbar ── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b transition-shadow duration-300 ${scrolled ? "border-border/50 shadow-md shadow-black/5" : "border-transparent"}`}
      >
        <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <motion.div
            className="flex items-center gap-3 cursor-pointer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="w-12 h-12 rounded-lg overflow-hidden bg-white flex items-center justify-center border border-border/50 shadow-sm">
              <img src={logoPath} alt="Rai Air Conditioner Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="font-bold text-lg md:text-xl text-primary tracking-tight leading-none">Rai Air Conditioner</h1>
              <p className="text-xs text-muted-foreground font-medium tracking-wide uppercase">Pvt. Ltd.</p>
            </div>
          </motion.div>
          <div className="hidden md:flex items-center gap-8">
            {["About", "Products", "Services", "Team", "Clients"].map((link) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="relative text-sm font-medium text-foreground/80 hover:text-primary transition-colors group"
                whileHover={{ y: -1 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
              >
                {link}
                <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 bg-primary rounded-full transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button asChild className="rounded-full shadow-md shadow-primary/20">
                <a href="#contact">Contact Us</a>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* ── Hero ── */}
      <section ref={heroRef} className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50 z-10" />
          <motion.img
            src="/images/hero-hvac.png"
            alt="Commercial HVAC Installation"
            style={{ y: heroImgY }}
            className="w-full h-full object-cover object-center scale-110"
          />
        </div>
        <motion.div style={{ opacity: heroOpacity }} className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 mb-6"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="text-sm font-semibold tracking-wide">20+ Years of Excellence in East Delhi</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
              Climate Control You Can{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Trust.</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Expert installation, repair, and maintenance for factories, commercial offices, and residential spaces. Your trusted neighborhood contractor, scaled for industrial performance.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" className="rounded-full text-base h-14 px-8 shadow-lg shadow-primary/20" asChild>
                  <a href="#services" className="flex items-center gap-2">
                    Explore Services <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}><ArrowRight className="w-5 h-5" /></motion.span>
                  </a>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" variant="outline" className="rounded-full text-base h-14 px-8 bg-background/50 backdrop-blur" asChild>
                  <a href="#contact" className="flex items-center gap-2"><Phone className="w-5 h-5" /> +91 9899 556 605</a>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="py-14 bg-primary/5 border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...inViewProps()} variants={stagger} className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatItem value={20} suffix="+" label="Years Experience" />
            <StatItem value={25} suffix="+" label="Expert Technicians" />
            <StatItem value={100} suffix="%" label="East Delhi Coverage" />
            <motion.div variants={fadeUp} className="flex flex-col items-center text-center">
              <span className="text-4xl md:text-5xl font-bold text-primary mb-2">24/7</span>
              <span className="text-sm text-muted-foreground font-medium">Support Available</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...inViewProps()} variants={stagger}>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
                A Legacy of <br /><span className="text-primary">Honest Dedication.</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Founded by Vipin Rai, with over two decades of hands-on experience, and co-directed by Reema Rai, we have grown from a small neighborhood contractor into East Delhi's most reliable HVAC partner.
              </motion.p>
              <motion.p variants={fadeUp} className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We believe in delivering technical excellence without compromising on flexibility, honesty, and innovation. Whether it's a massive industrial plant or a single window AC, we bring the same rigorous dedication to every project.
              </motion.p>
              <motion.div variants={stagger} className="grid grid-cols-2 gap-6 mt-8">
                {[
                  { icon: <CheckCircle2 className="w-6 h-6 text-primary" />, title: "Uncompromising Quality", desc: "Rigorous standards for every installation and repair." },
                  { icon: <Clock className="w-6 h-6 text-primary" />, title: "On-Time Delivery", desc: "We respect your schedule and operational uptime." },
                ].map((v) => (
                  <motion.div
                    key={v.title}
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="flex gap-4 items-start"
                  >
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0"
                      whileHover={{ scale: 1.15, rotate: 8 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      {v.icon}
                    </motion.div>
                    <div>
                      <h4 className="font-bold text-foreground">{v.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{v.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className="relative"
              {...inViewProps()}
              variants={fadeRight}
            >
              <motion.div
                className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-[2rem] transform rotate-3"
                animate={{ rotate: [3, 1.5, 3] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.img
                src="/images/tech-repair.png"
                alt="Technician repairing AC"
                className="relative rounded-2xl shadow-2xl object-cover w-full aspect-[4/3]"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 24 }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      <section id="products" className="py-24 bg-primary/5 border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...inViewProps()} variants={stagger} className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
              Our <span className="text-primary">Products</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground">
              We supply, install, and service the full spectrum of air conditioning systems — from compact window units to large-scale central plants for industrial facilities.
            </motion.p>
          </motion.div>

          <motion.div {...inViewProps()} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Window AC", desc: "Compact and cost-effective cooling for single rooms. Easy installation with minimal structural requirements." },
              { name: "Split AC", desc: "Quiet indoor unit with separate outdoor compressor. Ideal for homes, offices, and retail spaces." },
              { name: "Package AC", desc: "All-in-one self-contained units delivering high-capacity cooling for medium to large commercial spaces." },
              { name: "Centre Plant", desc: "Centralised air handling systems for large buildings, factories, and institutional complexes." },
              { name: "VRF Systems", desc: "Variable Refrigerant Flow technology for precise, zoned climate control across multi-room and multi-floor buildings." },
              { name: "VRB Systems", desc: "Variable Refrigerant Branch systems offering flexible, energy-efficient multi-zone climate management." },
            ].map((product) => (
              <motion.div
                key={product.name}
                variants={fadeUp}
                whileHover={{ y: -8, boxShadow: "0 24px 48px -8px rgba(54,116,160,0.18)" }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="bg-background rounded-3xl p-8 border border-border/50 shadow-sm cursor-default"
              >
                <motion.div
                  className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-5"
                  whileHover={{ scale: 1.15, rotate: 6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Fan className="w-7 h-7 text-primary" />
                </motion.div>
                <h3 className="text-xl font-bold text-foreground mb-3">{product.name}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{product.desc}</p>
                <div className="mt-5 pt-5 border-t border-border/50 flex items-center gap-2 text-primary text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  Supply, Installation &amp; Maintenance
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Authorized Brands */}
          <motion.div {...inViewProps()} variants={stagger} className="mt-12">
            <motion.p variants={fadeUp} className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8">
              Authorized Channel Partners
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {[
                {
                  name: "Daikin",
                  logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Daikin_logo.svg/320px-Daikin_logo.svg.png",
                  desc: "World's leading air conditioning manufacturer. Daikin units are renowned for inverter technology, energy efficiency, and long-lasting reliability across residential and commercial applications.",
                  badge: "Global Leader in Inverter AC",
                },
                {
                  name: "Mitsubishi Electric",
                  logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Mitsubishi_Electric_new_logo.svg/320px-Mitsubishi_Electric_new_logo.svg.png",
                  desc: "Japanese precision engineering at its finest. Mitsubishi Electric air conditioners deliver whisper-quiet operation, advanced filtration, and industry-leading VRF/VRB solutions for large installations.",
                  badge: "Precision Japanese Engineering",
                },
              ].map((brand) => (
                <motion.div
                  key={brand.name}
                  variants={fadeUp}
                  whileHover={{ y: -8, boxShadow: "0 24px 48px -8px rgba(54,116,160,0.2)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="bg-background rounded-3xl p-8 border-2 border-primary/20 shadow-sm cursor-default relative overflow-hidden"
                >
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
                    {brand.badge}
                  </div>
                  <motion.div
                    className="h-14 flex items-center mb-6"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <img
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      className="h-10 w-auto object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </motion.div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{brand.name}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{brand.desc}</p>
                  <div className="mt-5 pt-5 border-t border-border/50 flex items-center gap-2 text-primary text-sm font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    Authorized Service &amp; Supply Partner
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...inViewProps()}
            variants={fadeUp}
            className="mt-12 text-center"
          >
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block"
            >
              <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-base" asChild>
                <a href="#contact" className="flex items-center gap-2">
                  Get a Product Quote <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="py-24 bg-card border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...inViewProps()} variants={stagger} className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
              Comprehensive <span className="text-primary">Climate Solutions</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground">
              From single-unit residential repairs to massive industrial Centre Plants, our technical competency spans the entire spectrum of HVAC systems.
            </motion.p>
          </motion.div>

          <motion.div {...inViewProps()} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon={<Fan className="w-7 h-7 text-primary" />}
              title="Systems & Products"
              items={["Window AC & Split AC", "Package AC Units", "Centre Plant Systems", "VRF & VRB Technologies"]}
            />
            <ServiceCard
              icon={<Wrench className="w-7 h-7 text-primary" />}
              title="Core Services"
              items={["New System Installation", "Preventative Maintenance", "Emergency Repairs", "System Upgrades & Retrofits"]}
            />
            <ServiceCard
              icon={<Building2 className="w-7 h-7 text-primary" />}
              title="Sectors We Serve"
              items={["Factories & Industries", "Schools & Universities", "Commercial Offices", "Retail Shops & Residential"]}
            />
          </motion.div>

          <motion.div
            {...inViewProps()}
            variants={scaleIn}
            className="mt-16 rounded-3xl overflow-hidden relative h-[400px]"
          >
            <div className="absolute inset-0 bg-black/40 z-10 mix-blend-multiply" />
            <motion.img
              src="/images/vrf-system.png"
              alt="VRF System"
              className="w-full h-full object-cover scale-105"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            <motion.div
              className="absolute inset-0 z-20 flex items-center justify-center text-center p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div>
                <h3 className="text-3xl font-bold text-white mb-4">Advanced VRF/VRB Implementation</h3>
                <p className="text-white/90 max-w-2xl mx-auto text-lg">We specialize in modern variable refrigerant flow systems for optimal energy efficiency and zoned climate control in large commercial spaces.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Team ── */}
      <section id="team" className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div className="order-2 lg:order-1 relative" {...inViewProps()} variants={fadeLeft}>
              <motion.div
                className="absolute -inset-4 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-[2rem] transform -rotate-3"
                animate={{ rotate: [-3, -1.5, -3] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.img
                src="/images/team-photo.png"
                alt="Our Team"
                className="relative rounded-2xl shadow-2xl object-cover w-full aspect-[4/3]"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 24 }}
              />
            </motion.div>

            <motion.div className="order-1 lg:order-2" {...inViewProps()} variants={stagger}>
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary-foreground border border-secondary/20 mb-6"
              >
                <Users className="w-4 h-4" />
                <span className="text-sm font-semibold tracking-wide">Our Backbone</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
                Technical Expertise <br /><span className="text-secondary">You Can Rely On.</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our strength lies in our people. With over 25 experienced service technicians, our core team brings decades of combined troubleshooting and installation expertise to every site.
              </motion.p>
              <motion.div variants={stagger} className="grid grid-cols-2 gap-x-8 gap-y-5">
                <TeamMember name="Anil Kumar" years="15+ Years Experience" />
                <TeamMember name="Rohit" years="15+ Years Experience" />
                <TeamMember name="Sumit" years="10+ Years Experience" />
                <TeamMember name="Shivam" years="8+ Years Experience" />
                <TeamMember name="Amerendra" years="7+ Years Experience" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Clients ── */}
      <section id="clients" className="py-24 bg-primary/5 border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...inViewProps()} variants={stagger} className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
              Trusted by <span className="text-primary">Industry Leaders</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground">
              We are proud to maintain the environments of some of the most demanding industrial and commercial facilities in the region.
            </motion.p>
          </motion.div>

          <motion.div {...inViewProps()} variants={staggerFast} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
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
              "Various Govt. Projects",
            ].map((client) => (
              <ClientCard key={client} name={client} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            {...inViewProps()}
            variants={scaleIn}
            className="max-w-5xl mx-auto bg-card rounded-[3rem] border border-border/50 shadow-xl overflow-hidden"
          >
            <div className="grid md:grid-cols-5 h-full">
              <div className="md:col-span-2 bg-primary p-10 text-primary-foreground flex flex-col">
                <motion.h3
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-3xl font-bold mb-4"
                >
                  Get in Touch
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="text-primary-foreground/80 mb-12"
                >
                  Need emergency repair or a quote for a new installation? We're ready to help.
                </motion.p>

                <div className="space-y-8 mt-auto">
                  {[
                    { icon: <Phone className="w-6 h-6 shrink-0" />, label: "Call Us", lines: ["+91 9899 556 605", "+91 11 2247 1677"] },
                    { icon: <Mail className="w-6 h-6 shrink-0" />, label: "Email Us", lines: ["RAIAIRCONDITIONS@GMAIL.COM"] },
                    { icon: <MapPin className="w-6 h-6 shrink-0" />, label: "Visit Us", lines: ["E-11A, Street No. 1,", "West Vinod Nagar,", "Delhi - 110092"] },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      className="flex items-start gap-4"
                      initial={{ opacity: 0, x: -24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.4 + i * 0.12 }}
                      whileHover={{ x: 4 }}
                    >
                      {item.icon}
                      <div>
                        <p className="font-semibold">{item.label}</p>
                        {item.lines.map((l) => <p key={l} className="text-primary-foreground/80 mt-1 text-sm">{l}</p>)}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-3 p-10 flex flex-col justify-center bg-card">
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="text-2xl font-bold text-foreground mb-8"
                >
                  Send us a message
                </motion.h3>
                <motion.form
                  className="space-y-6"
                  onSubmit={(e) => e.preventDefault()}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.25 }}
                >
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
                      <option>Repair &amp; Maintenance</option>
                      <option>AMC Contract</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Message</label>
                    <textarea className="w-full p-4 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all min-h-[120px]" placeholder="Tell us about your requirement..." />
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button size="lg" className="w-full h-14 rounded-xl text-base shadow-md shadow-primary/20">
                      Send Request
                    </Button>
                  </motion.div>
                </motion.form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#111827] pt-20 pb-10 text-white border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            {...inViewProps()}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
          >
            <motion.div variants={fadeUp} className="col-span-1 lg:col-span-2">
              <motion.div className="flex items-center gap-3 mb-6" whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
                <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center p-1">
                  <img src={logoPath} alt="Logo" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="font-bold text-xl tracking-tight leading-none text-white">Rai Air Conditioner</h4>
                  <p className="text-xs text-white/60 font-medium uppercase tracking-widest mt-1">Pvt. Ltd.</p>
                </div>
              </motion.div>
              <p className="text-white/60 max-w-sm mb-6 leading-relaxed">
                Professional climate control solutions for East Delhi. Delivering excellence, honesty, and innovation for over 20 years.
              </p>
              <div className="flex gap-4">
                {[
                  { label: "CIN", value: "U52603DL2012PTC241656" },
                  { label: "GSTN", value: "07AAGCR0360P1Z3" },
                ].map((reg) => (
                  <motion.div
                    key={reg.label}
                    whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.25)" }}
                    className="text-xs text-white/50 border border-white/10 rounded-lg px-3 py-2 bg-white/5 cursor-default"
                  >
                    <span className="block text-white/40 mb-1">{reg.label}</span>
                    {reg.value}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-4 text-white/60">
                {["About Us", "Services", "Major Clients", "Contact"].map((link) => (
                  <li key={link}>
                    <motion.a
                      href={`#${link.toLowerCase().replace(" ", "").replace("us", "")}`}
                      className="relative hover:text-white transition-colors group inline-flex"
                      whileHover={{ x: 4 }}
                      transition={{ type: "spring", stiffness: 400, damping: 24 }}
                    >
                      {link}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-white/60 transition-all duration-300 group-hover:w-full" />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeUp}>
              <h4 className="font-bold text-lg mb-6">Values</h4>
              <ul className="space-y-4 text-white/60">
                {["Flexibility", "Honesty", "Dedication", "Delivery", "Innovation"].map((v) => (
                  <motion.li key={v} whileHover={{ x: 4, color: "rgba(255,255,255,0.9)" }} transition={{ type: "spring", stiffness: 400, damping: 24 }} className="cursor-default">
                    {v}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40"
          >
            <p>© {new Date().getFullYear()} Rai Air Conditioner Pvt. Ltd. All rights reserved.</p>
            <p>PAN: AAGCR0360P</p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
