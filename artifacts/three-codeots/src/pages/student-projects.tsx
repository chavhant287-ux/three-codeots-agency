import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle, GraduationCap, Code2, Database, Globe, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const projects = [
  {
    title: "Online Examination System",
    tech: ["React", "Node.js", "MongoDB", "JWT Auth"],
    features: ["MCQ & subjective tests", "Auto-grading", "Admin panel", "Result analytics", "Timer-based exams"],
    price: "₹4,999",
    gradient: "from-blue-500 to-cyan-500",
    icon: Globe,
    category: "Web Application",
  },
  {
    title: "Hospital Management System",
    tech: ["React", "Express", "MySQL", "Chart.js"],
    features: ["Patient registration", "Doctor scheduling", "Prescription management", "Billing system", "Reports"],
    price: "₹6,999",
    gradient: "from-emerald-500 to-teal-500",
    icon: Database,
    category: "Management System",
  },
  {
    title: "E-learning Platform",
    tech: ["React", "Node.js", "MongoDB", "AWS S3"],
    features: ["Course creation", "Video lectures", "Quiz system", "Progress tracking", "Certificates"],
    price: "₹7,999",
    gradient: "from-purple-500 to-violet-500",
    icon: GraduationCap,
    category: "Education",
  },
  {
    title: "Library Management System",
    tech: ["React", "Express", "MySQL", "Barcode API"],
    features: ["Book catalog", "Issue & return", "Fine calculation", "Student dashboard", "Reports"],
    price: "₹3,999",
    gradient: "from-orange-500 to-amber-500",
    icon: Code2,
    category: "Management System",
  },
  {
    title: "AI Chatbot Web App",
    tech: ["React", "Python Flask", "OpenAI API", "MongoDB"],
    features: ["Natural language chat", "Conversation history", "Context awareness", "Multi-topic support", "Admin analytics"],
    price: "₹9,999",
    gradient: "from-rose-500 to-pink-500",
    icon: Cpu,
    category: "AI / ML Project",
  },
  {
    title: "Job Portal System",
    tech: ["React", "Node.js", "PostgreSQL", "Nodemailer"],
    features: ["Job listings", "Resume upload", "Application tracking", "Employer dashboard", "Email alerts"],
    price: "₹5,999",
    gradient: "from-indigo-500 to-blue-500",
    icon: Globe,
    category: "Web Application",
  },
];

const techStacks = [
  { name: "MERN Stack", items: ["MongoDB", "Express", "React", "Node.js"] },
  { name: "MEAN Stack", items: ["MongoDB", "Express", "Angular", "Node.js"] },
  { name: "PHP + MySQL", items: ["PHP", "MySQL", "Bootstrap", "jQuery"] },
  { name: "Python + Django", items: ["Python", "Django", "PostgreSQL", "React"] },
  { name: "Java + Spring", items: ["Java", "Spring Boot", "MySQL", "React"] },
];

export function StudentProjects() {
  useEffect(() => {
    document.title = "Student Projects – Three Codeots";
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-rose-600/10 to-transparent" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6 max-w-3xl mx-auto">
            <motion.p variants={fadeUp} className="text-rose-400 font-medium tracking-widest text-sm uppercase">For Students</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-extrabold">
              Final Year Projects{" "}
              <span className="bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">That Score A+</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg">
              Complete web-based academic projects with source code, documentation, live demo, and presentation support.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-rose-500 to-orange-500 hover:opacity-90 text-white">
                <Link href="/contact">Get Your Project Built</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/20 hover:bg-white/5">
                <a href="https://wa.me/919653625974?text=Hi%2C+I+need+a+college+project" target="_blank" rel="noreferrer">
                  WhatsApp for Instant Quote
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What's included banner */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              ["Source Code", "Complete, well-commented code"],
              ["Documentation", "IEEE / university format report"],
              ["Live Demo", "Deployed project link"],
              ["PPT + Viva Support", "Presentation and Q&A prep"],
            ].map(([title, desc]) => (
              <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center space-y-2">
                <CheckCircle size={22} className="text-green-400 mx-auto" />
                <div className="font-bold text-sm">{title}</div>
                <div className="text-xs text-muted-foreground">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-bold text-center mb-12">
            Sample Projects We Build
          </motion.h2>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <motion.div key={p.title} variants={fadeUp} whileHover={{ y: -4 }} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all">
                <div className={`h-2 bg-gradient-to-r ${p.gradient}`} />
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs text-muted-foreground font-medium">{p.category}</span>
                      <h3 className="font-bold text-lg mt-1">{p.title}</h3>
                    </div>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.gradient} flex items-center justify-center shrink-0`}>
                      <p.icon size={18} className="text-white" />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map(t => (
                      <span key={t} className="text-xs bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">{t}</span>
                    ))}
                  </div>
                  <ul className="space-y-1.5">
                    {p.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between pt-2">
                    <span className={`font-bold text-lg bg-gradient-to-r ${p.gradient} bg-clip-text text-transparent`}>{p.price}</span>
                    <Button asChild size="sm" className={`bg-gradient-to-r ${p.gradient} text-white hover:opacity-90 text-xs`}>
                      <Link href="/contact">Get This</Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            Don't see your project idea? <Link href="/contact" className="text-blue-400 hover:underline">Contact us</Link> — we build custom projects too.
          </p>
        </div>
      </section>

      {/* Tech Stacks */}
      <section className="py-16 bg-white/2">
        <div className="container mx-auto px-4">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-bold text-center mb-12">
            Technology Stacks We Work With
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {techStacks.map((stack) => (
              <div key={stack.name} className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3">
                <h4 className="font-bold text-sm text-blue-400">{stack.name}</h4>
                <ul className="space-y-1">
                  {stack.items.map(item => (
                    <li key={item} className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <div className="w-1 h-1 rounded-full bg-blue-400" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-bold text-center mb-12">
            Project Pricing
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Basic", price: "₹3,999", timeline: "3 days", features: ["Simple web app", "MySQL / MongoDB", "Basic report", "Source code", "WhatsApp support"] },
              { name: "Standard", price: "₹6,999", timeline: "5 days", features: ["Full-stack app", "Admin dashboard", "Complete report", "Live demo", "Presentation PPT"], popular: true },
              { name: "Premium", price: "₹9,999", timeline: "7 days", features: ["Advanced features", "ML / AI module", "IEEE format report", "PPT + video demo", "Viva preparation"] },
            ].map((pkg) => (
              <div key={pkg.name} className={`rounded-2xl p-6 border ${pkg.popular ? "bg-gradient-to-b from-rose-500 to-orange-500 border-transparent" : "bg-white/5 border-white/10"}`}>
                {pkg.popular && <div className="text-xs font-bold bg-white/20 rounded-full px-3 py-1 inline-block mb-4">MOST POPULAR</div>}
                <div className="text-xl font-bold mb-1">{pkg.name}</div>
                <div className="text-3xl font-extrabold mb-1">{pkg.price}</div>
                <div className="text-xs opacity-70 mb-4">Delivery in {pkg.timeline}</div>
                <ul className="space-y-2 mb-6">
                  {pkg.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle size={14} className={pkg.popular ? "text-white" : "text-green-400"} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild className={`w-full ${pkg.popular ? "bg-white text-orange-600 hover:bg-orange-50" : "bg-gradient-to-r from-rose-500 to-orange-500 text-white hover:opacity-90"}`}>
                  <Link href="/contact">Order Now</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl bg-gradient-to-r from-rose-600/20 to-orange-600/20 border border-white/10 p-10 text-center space-y-5">
            <GraduationCap size={48} className="text-rose-400 mx-auto" />
            <h2 className="text-3xl font-bold">Submission deadline approaching?</h2>
            <p className="text-muted-foreground">WhatsApp us now for the fastest turnaround. We've saved hundreds of students.</p>
            <Button asChild size="lg" className="bg-gradient-to-r from-rose-500 to-orange-500 hover:opacity-90 text-white">
              <a href="https://wa.me/919653625974?text=Hi%2C+I+urgently+need+a+college+project" target="_blank" rel="noreferrer">
                WhatsApp Now — Get Instant Help
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
