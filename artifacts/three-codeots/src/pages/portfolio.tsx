import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const projects = [
  {
    title: "FreshMart E-commerce",
    desc: "A full-featured grocery delivery platform with real-time inventory, payment gateway, and delivery tracking for a local supermarket chain.",
    category: "E-commerce",
    tech: ["React", "Node.js", "MongoDB", "Razorpay"],
    gradient: "from-emerald-500 to-teal-600",
    color: "emerald",
  },
  {
    title: "DevFolio Pro",
    desc: "A stunning portfolio for a senior software engineer that landed him a ₹40 LPA offer. Features 3D animations and interactive project showcases.",
    category: "Portfolio",
    tech: ["React", "Three.js", "Framer Motion", "Tailwind"],
    gradient: "from-purple-500 to-pink-600",
    color: "purple",
  },
  {
    title: "MedConsult Platform",
    desc: "Doctor appointment booking system with video consultation, prescription management, and payment integration for a healthcare startup.",
    category: "Business",
    tech: ["React", "Express", "PostgreSQL", "WebRTC"],
    gradient: "from-blue-500 to-cyan-600",
    color: "blue",
  },
  {
    title: "SkillBridge LMS",
    desc: "A learning management system for an ed-tech startup with course creation, progress tracking, quizzes, and certificate generation.",
    category: "Education",
    tech: ["React", "Node.js", "MongoDB", "AWS S3"],
    gradient: "from-orange-500 to-amber-600",
    color: "orange",
  },
  {
    title: "RealEstate Hub",
    desc: "Property listing platform with advanced search filters, virtual tours, agent profiles, and lead management for a real estate agency.",
    category: "Business",
    tech: ["React", "Express", "MySQL", "Google Maps"],
    gradient: "from-rose-500 to-red-600",
    color: "rose",
  },
  {
    title: "CryptoTracker Dashboard",
    desc: "Real-time cryptocurrency tracking dashboard with portfolio management, price alerts, and news aggregation for retail investors.",
    category: "Finance",
    tech: ["React", "Chart.js", "WebSocket", "CoinGecko API"],
    gradient: "from-violet-500 to-indigo-600",
    color: "violet",
  },
];

const categories = ["All", "E-commerce", "Portfolio", "Business", "Education", "Finance"];

export function Portfolio() {
  const [active, setActive] = useState("All");

  useEffect(() => {
    document.title = "Portfolio – Three Codeots";
  }, []);

  const filtered = active === "All" ? projects : projects.filter(p => p.category === active);

  return (
    <div>
      {/* Hero */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-600/10 to-transparent" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6 max-w-3xl mx-auto">
            <motion.p variants={fadeUp} className="text-purple-400 font-medium tracking-widest text-sm uppercase">Our Work</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-extrabold">
              Projects We're{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Proud Of</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg">
              Every project is a new challenge. Every delivery is a success story.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${active === cat ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white" : "bg-white/5 border border-white/10 hover:border-white/20"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="pb-24">
        <div className="container mx-auto px-4">
          <motion.div layout variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <motion.div key={p.title} layout variants={fadeUp} whileHover={{ y: -6 }} className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300">
                <div className={`h-48 bg-gradient-to-br ${p.gradient} relative overflow-hidden flex items-center justify-center`}>
                  <div className="absolute inset-0 bg-black/30" />
                  <div className="relative z-10 text-center px-6">
                    <div className="text-white font-bold text-xl">{p.title}</div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="text-xs bg-white/20 backdrop-blur px-3 py-1 rounded-full text-white font-medium">
                      {p.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="font-bold text-lg">{p.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map(t => (
                      <span key={t} className="text-xs bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full border-white/20 hover:bg-white/5 text-sm">
                    <ExternalLink size={14} className="mr-2" /> View Demo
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
          <div className="rounded-3xl bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-white/10 p-10 text-center space-y-6">
            <h2 className="text-3xl font-bold">Your Project Could Be Next</h2>
            <p className="text-muted-foreground">Let's create something you'll be proud to show the world.</p>
            <Button asChild size="lg" className="bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90 text-white">
              <a href="/contact">Start Your Project</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
