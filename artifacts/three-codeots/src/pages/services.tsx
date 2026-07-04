import { Link } from "wouter";
import { motion } from "framer-motion";
import { Globe, Layout, ShoppingCart, Zap, GraduationCap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const services = [
  {
    icon: Globe,
    title: "Business Website",
    price: "Starting ₹12,999",
    desc: "Professional, conversion-optimized websites for businesses of all sizes. We create digital presences that attract customers and build trust in your brand.",
    features: ["Responsive Design", "SEO Optimized", "Contact Forms", "Google Analytics", "Social Media Integration", "3 Months Support"],
    slug: "business-website",
    gradient: "from-blue-500 to-cyan-400",
    image: "💼",
  },
  {
    icon: Layout,
    title: "Portfolio Website",
    price: "Starting ₹8,999",
    desc: "Showcase your work beautifully. Whether you're a designer, photographer, or developer, we'll build a portfolio that lands you better clients.",
    features: ["Custom Design", "Project Gallery", "About Me Section", "Contact Form", "Mobile First", "Fast Loading"],
    slug: "portfolio-website",
    gradient: "from-purple-500 to-pink-400",
    image: "🎨",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Website",
    price: "Starting ₹24,999",
    desc: "Complete online stores with inventory management, secure payment gateways, and a shopping experience that converts visitors into buyers.",
    features: ["Product Catalog", "Payment Integration", "Order Management", "Admin Dashboard", "Inventory System", "Customer Accounts"],
    slug: "ecommerce-website",
    gradient: "from-emerald-500 to-teal-400",
    image: "🛒",
  },
  {
    icon: Zap,
    title: "Landing Page",
    price: "Starting ₹6,999",
    desc: "High-converting single-page websites for product launches, campaigns, or lead generation. Designed to turn visitors into leads.",
    features: ["Compelling Copy", "CTA Optimization", "Lead Capture Form", "A/B Testing Ready", "Analytics Setup", "Fast Delivery"],
    slug: "landing-page",
    gradient: "from-orange-500 to-amber-400",
    image: "⚡",
  },
  {
    icon: GraduationCap,
    title: "Student / College Projects",
    price: "₹3,999 – ₹9,999",
    desc: "Complete academic web projects with source code, documentation, and presentation support. Get a project that scores top marks.",
    features: ["Full Source Code", "Project Documentation", "Live Demo", "Presentation Support", "Multiple Technologies", "Quick Delivery"],
    slug: "student-projects",
    gradient: "from-rose-500 to-red-400",
    image: "🎓",
  },
];

export function Services() {
  useEffect(() => {
    document.title = "Services – Three Codeots";
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 to-transparent" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6 max-w-3xl mx-auto">
            <motion.p variants={fadeUp} className="text-blue-400 font-medium tracking-widest text-sm uppercase">What We Offer</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-extrabold">
              Our{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Services</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg">
              From affordable student projects to premium enterprise solutions — we build websites that deliver results.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-24">
        <div className="container mx-auto px-4">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <motion.div key={s.slug} variants={fadeUp} whileHover={{ y: -6 }} className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300">
                {/* Card header */}
                <div className={`h-40 bg-gradient-to-br ${s.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <span className="text-6xl">{s.image}</span>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold">{s.title}</h3>
                      <p className={`text-sm font-bold bg-gradient-to-r ${s.gradient} bg-clip-text text-transparent mt-1`}>{s.price}</p>
                    </div>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center`}>
                      <s.icon size={18} className="text-white" />
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                  <ul className="grid grid-cols-2 gap-1.5">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className={`w-full bg-gradient-to-r ${s.gradient} hover:opacity-90 text-white font-semibold`}>
                    <Link href={`/services/${s.slug}`}>View Details <ArrowRight size={16} className="ml-2" /></Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 p-10 text-center space-y-6">
            <h2 className="text-3xl font-bold">Not sure which service fits you?</h2>
            <p className="text-muted-foreground">Talk to us and we'll recommend the perfect solution for your needs and budget.</p>
            <Button asChild size="lg" className="bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 text-white">
              <Link href="/contact">Get Free Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
