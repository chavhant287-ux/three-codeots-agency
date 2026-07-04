import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Globe, ShoppingCart, Layout, GraduationCap, Star, CheckCircle, Zap, Shield, Headphones, TrendingUp, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const services = [
  {
    icon: Globe,
    title: "Business Website",
    price: "Starting ₹12,999",
    desc: "Professional websites that represent your brand and convert visitors into customers.",
    slug: "business-website",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    icon: Layout,
    title: "Portfolio Website",
    price: "Starting ₹8,999",
    desc: "Stunning portfolio sites that showcase your work and attract dream clients.",
    slug: "portfolio-website",
    gradient: "from-purple-500 to-pink-400",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Website",
    price: "Starting ₹24,999",
    desc: "Full-featured online stores with secure payments and seamless shopping experience.",
    slug: "ecommerce-website",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    icon: Zap,
    title: "Landing Page",
    price: "Starting ₹6,999",
    desc: "High-converting landing pages designed to maximize your marketing ROI.",
    slug: "landing-page",
    gradient: "from-orange-500 to-amber-400",
  },
  {
    icon: GraduationCap,
    title: "Student Projects",
    price: "₹3,999 – ₹9,999",
    desc: "Complete college projects and final year submissions with documentation.",
    slug: "student-projects",
    gradient: "from-rose-500 to-red-400",
  },
];

const whyUs = [
  { icon: Zap, title: "Lightning Fast Delivery", desc: "We deliver projects on time, every time. No delays, no excuses." },
  { icon: Shield, title: "100% Custom Design", desc: "Every website is crafted from scratch — no templates, no shortcuts." },
  { icon: Headphones, title: "24/7 Support", desc: "We're always here when you need us. Real support from real developers." },
  { icon: TrendingUp, title: "Results-Driven", desc: "We build websites that don't just look good — they grow your business." },
];

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "CEO, TechStart India",
    rating: 5,
    text: "Three Codeots delivered a stunning website for my startup in just 10 days. The quality is exceptional and my leads have doubled since launch.",
    avatar: "RS",
  },
  {
    name: "Priyanka Patel",
    role: "Freelance Designer",
    rating: 5,
    text: "My portfolio website gets so many compliments. They understood exactly what I wanted and brought my vision to life beautifully.",
    avatar: "PP",
  },
  {
    name: "Amit Kumar",
    role: "E-commerce Founder",
    rating: 5,
    text: "Our online store revenue increased by 3x after Three Codeots rebuilt it. The UX is smooth and the design is premium.",
    avatar: "AK",
  },
];

export function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-transparent" />
        <div className="absolute top-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-8">
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium">
                <Zap size={14} /> Premium Web Development Agency
              </span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              We Build Modern Websites That{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Grow Your Business
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Premium websites, web applications, portfolios, student projects and e-commerce solutions — built by a passionate team that cares about your success.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 text-white font-semibold h-14 px-8 text-base rounded-xl">
                <Link href="/services">Explore Services <ArrowRight size={18} className="ml-2" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/20 hover:bg-white/5 text-white h-14 px-8 text-base rounded-xl">
                <Link href="/portfolio">View Portfolio</Link>
              </Button>
            </motion.div>
            <motion.div variants={fadeUp} className="flex items-center gap-8 pt-4">
              {[["50+", "Projects Delivered"], ["100%", "Client Satisfaction"], ["3+", "Years Experience"]].map(([num, label]) => (
                <div key={label}>
                  <div className="text-2xl font-bold text-white">{num}</div>
                  <div className="text-xs text-muted-foreground">{label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Illustration */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative flex items-center justify-center">
            <div className="relative w-full max-w-lg">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl" />
              <div className="relative bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
                {/* Team SVG Illustration */}
                <svg viewBox="0 0 420 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                  {/* Background glow */}
                  <ellipse cx="210" cy="290" rx="180" ry="20" fill="#3B82F6" fillOpacity="0.15" />
                  
                  {/* Code screen center */}
                  <rect x="140" y="60" width="140" height="110" rx="8" fill="#1E293B" stroke="#3B82F6" strokeWidth="1.5"/>
                  <rect x="148" y="75" width="124" height="6" rx="3" fill="#3B82F6" fillOpacity="0.6"/>
                  <rect x="148" y="87" width="90" height="5" rx="2.5" fill="#8B5CF6" fillOpacity="0.5"/>
                  <rect x="148" y="98" width="110" height="5" rx="2.5" fill="#3B82F6" fillOpacity="0.4"/>
                  <rect x="148" y="109" width="70" height="5" rx="2.5" fill="#8B5CF6" fillOpacity="0.4"/>
                  <rect x="148" y="120" width="100" height="5" rx="2.5" fill="#3B82F6" fillOpacity="0.3"/>
                  <rect x="148" y="131" width="80" height="5" rx="2.5" fill="#8B5CF6" fillOpacity="0.3"/>
                  <rect x="148" y="142" width="50" height="5" rx="2.5" fill="#22D3EE" fillOpacity="0.5"/>
                  <rect x="140" y="67" width="140" height="10" rx="4" fill="#334155"/>
                  <circle cx="152" cy="72" r="3" fill="#EF4444"/>
                  <circle cx="162" cy="72" r="3" fill="#F59E0B"/>
                  <circle cx="172" cy="72" r="3" fill="#22C55E"/>

                  {/* Boy 1 - left */}
                  <circle cx="80" cy="120" r="28" fill="#1E293B" stroke="#3B82F6" strokeWidth="1.5"/>
                  <circle cx="80" cy="113" r="12" fill="#FBBF24"/>
                  <rect x="60" y="148" width="40" height="55" rx="8" fill="#3B82F6"/>
                  <rect x="52" y="152" width="14" height="35" rx="7" fill="#3B82F6"/>
                  <rect x="74" y="152" width="14" height="35" rx="7" fill="#3B82F6"/>
                  <rect x="66" y="203" width="14" height="40" rx="7" fill="#1E293B"/>
                  <rect x="83" y="203" width="14" height="40" rx="7" fill="#1E293B"/>
                  {/* laptop */}
                  <rect x="90" y="163" width="50" height="35" rx="4" fill="#1E293B" stroke="#3B82F6" strokeWidth="1"/>
                  <rect x="94" y="167" width="42" height="24" rx="2" fill="#0F172A"/>
                  <rect x="94" y="170" width="30" height="3" rx="1.5" fill="#3B82F6" fillOpacity="0.7"/>
                  <rect x="94" y="176" width="22" height="3" rx="1.5" fill="#8B5CF6" fillOpacity="0.6"/>
                  <rect x="94" y="182" width="26" height="3" rx="1.5" fill="#3B82F6" fillOpacity="0.5"/>
                  <rect x="86" y="198" width="58" height="4" rx="2" fill="#334155"/>
                  {/* hair */}
                  <path d="M68 110 Q80 98 92 110" stroke="#1E293B" strokeWidth="6" fill="none"/>

                  {/* Girl - center */}
                  <circle cx="210" cy="220" r="30" fill="#1E293B" stroke="#8B5CF6" strokeWidth="1.5"/>
                  <circle cx="210" cy="213" r="13" fill="#FB923C"/>
                  <rect x="188" y="250" width="44" height="58" rx="8" fill="#8B5CF6"/>
                  <rect x="178" y="255" width="15" height="38" rx="7.5" fill="#8B5CF6"/>
                  <rect x="207" y="255" width="15" height="38" rx="7.5" fill="#8B5CF6"/>
                  <rect x="192" y="308" width="15" height="42" rx="7.5" fill="#1E293B"/>
                  <rect x="213" y="308" width="15" height="42" rx="7.5" fill="#1E293B"/>
                  {/* girl hair */}
                  <path d="M197 202 Q210 188 223 202 Q228 215 223 218 Q210 225 197 218 Q192 215 197 202Z" fill="#1E293B"/>
                  <path d="M197 215 Q194 225 195 240" stroke="#1E293B" strokeWidth="5"/>
                  <path d="M223 215 Q226 225 225 240" stroke="#1E293B" strokeWidth="5"/>

                  {/* Boy 2 - right */}
                  <circle cx="340" cy="120" r="28" fill="#1E293B" stroke="#8B5CF6" strokeWidth="1.5"/>
                  <circle cx="340" cy="113" r="12" fill="#A78BFA"/>
                  <rect x="320" y="148" width="40" height="55" rx="8" fill="#8B5CF6"/>
                  <rect x="306" y="152" width="14" height="35" rx="7" fill="#8B5CF6"/>
                  <rect x="320" y="152" width="14" height="35" rx="7" fill="#8B5CF6"/>
                  <rect x="317" y="203" width="14" height="40" rx="7" fill="#1E293B"/>
                  <rect x="334" y="203" width="14" height="40" rx="7" fill="#1E293B"/>
                  {/* tablet */}
                  <rect x="256" y="155" width="55" height="42" rx="5" fill="#1E293B" stroke="#8B5CF6" strokeWidth="1"/>
                  <rect x="260" y="159" width="47" height="30" rx="2" fill="#0F172A"/>
                  <rect x="263" y="162" width="35" height="3" rx="1.5" fill="#8B5CF6" fillOpacity="0.7"/>
                  <rect x="263" y="168" width="25" height="3" rx="1.5" fill="#3B82F6" fillOpacity="0.6"/>
                  <rect x="263" y="174" width="30" height="3" rx="1.5" fill="#8B5CF6" fillOpacity="0.5"/>
                  <rect x="283" y="197" width="15" height="4" rx="2" fill="#334155"/>
                  {/* hair2 */}
                  <path d="M328 109 Q340 100 352 109" stroke="#2D1B69" strokeWidth="6" fill="none"/>

                  {/* floating code badges */}
                  <rect x="30" y="60" width="80" height="28" rx="6" fill="#1E293B" stroke="#3B82F6" strokeWidth="1"/>
                  <text x="44" y="78" fill="#3B82F6" fontSize="10" fontFamily="monospace">&lt;/React&gt;</text>
                  
                  <rect x="310" y="55" width="88" height="28" rx="6" fill="#1E293B" stroke="#8B5CF6" strokeWidth="1"/>
                  <text x="322" y="73" fill="#8B5CF6" fontSize="10" fontFamily="monospace">Node.js</text>

                  <rect x="160" y="20" width="100" height="28" rx="6" fill="#1E293B" stroke="#22D3EE" strokeWidth="1"/>
                  <text x="178" y="38" fill="#22D3EE" fontSize="10" fontFamily="monospace">MongoDB</text>
                </svg>
                <div className="mt-4 text-center">
                  <p className="text-sm text-muted-foreground">Meet our founding team — 2 developers + 1 designer</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16 space-y-4">
            <motion.p variants={fadeUp} className="text-blue-400 font-medium tracking-widest text-sm uppercase">What We Build</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold">Our Services</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground max-w-xl mx-auto">
              From simple landing pages to complex e-commerce platforms — we build it all with precision.
            </motion.p>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <motion.div key={s.slug} variants={fadeUp} whileHover={{ y: -4 }} className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center mb-4`}>
                  <s.icon size={22} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-1">{s.title}</h3>
                <p className={`text-sm font-semibold bg-gradient-to-r ${s.gradient} bg-clip-text text-transparent mb-3`}>{s.price}</p>
                <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{s.desc}</p>
                <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-1 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
                  View Details <ChevronRight size={16} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
          <div className="text-center mt-10">
            <Button asChild size="lg" className="bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 text-white">
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Student Projects Highlight */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 p-10 md:p-16">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
              <div className="space-y-6">
                <span className="text-sm font-medium text-purple-400 uppercase tracking-widest">For Students</span>
                <h2 className="text-4xl font-bold">College & Final Year Projects</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Struggling with your final year project? We build complete, submission-ready web projects with full documentation, presentation support, and demo setup.
                </p>
                <ul className="space-y-3">
                  {["Web-based projects with full source code", "Complete documentation & reports", "Live demo deployment", "Presentation guidance included"].map(item => (
                    <li key={item} className="flex items-center gap-3 text-sm">
                      <CheckCircle size={16} className="text-green-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90 text-white">
                  <Link href="/student-projects">Explore Student Projects</Link>
                </Button>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium">Student Project Pricing</span>
                  <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded">Best Value</span>
                </div>
                {[
                  ["Basic Project", "₹3,999", "Simple web app with DB"],
                  ["Standard Project", "₹6,999", "Full-stack with dashboard"],
                  ["Premium Project", "₹9,999", "Advanced with ML/AI features"],
                ].map(([name, price, desc]) => (
                  <div key={name} className="flex items-center justify-between py-3 border-b border-white/10 last:border-0">
                    <div>
                      <div className="font-medium text-sm">{name}</div>
                      <div className="text-xs text-muted-foreground">{desc}</div>
                    </div>
                    <span className="font-bold text-blue-400">{price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16 space-y-4">
            <motion.p variants={fadeUp} className="text-blue-400 font-medium tracking-widest text-sm uppercase">Why Three Codeots</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold">Built Different</motion.h2>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((w) => (
              <motion.div key={w.title} variants={fadeUp} className="text-center space-y-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto">
                  <w.icon size={26} className="text-blue-400" />
                </div>
                <h3 className="font-bold text-lg">{w.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{w.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white/2">
        <div className="container mx-auto px-4">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16 space-y-4">
            <motion.p variants={fadeUp} className="text-blue-400 font-medium tracking-widest text-sm uppercase">Client Reviews</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold">What Our Clients Say</motion.h2>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <motion.div key={t.name} variants={fadeUp} className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4 hover:border-white/20 transition-colors">
                <div className="flex gap-1">
                  {Array(t.rating).fill(0).map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 p-12 md:p-20 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1),transparent)]" />
            <div className="relative z-10 space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white">Ready to Get Started?</h2>
              <p className="text-blue-100 text-lg max-w-xl mx-auto">
                Let's build something amazing together. Get your free quote today — no obligations, no commitments.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-bold h-14 px-8 text-base rounded-xl">
                  <a href="https://wa.me/919653625974?text=Hi%2C%20I%20need%20a%20website" target="_blank" rel="noreferrer">
                    Chat on WhatsApp
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 h-14 px-8 text-base rounded-xl">
                  <Link href="/contact">Get Free Quote</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
