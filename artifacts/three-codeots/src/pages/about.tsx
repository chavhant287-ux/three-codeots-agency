import { motion } from "framer-motion";
import { Link } from "wouter";
import { Heart, Target, Lightbulb, Users, Star, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const team = [
  {
    name: "Dev Sharma",
    role: "Full Stack Developer & Co-Founder",
    desc: "3+ years building production web apps. Loves clean code, coffee, and solving hard problems. The engine behind every project.",
    skills: ["React", "Node.js", "MongoDB", "AWS"],
    gradient: "from-blue-500 to-cyan-500",
    avatar: "DS",
    gender: "male",
  },
  {
    name: "Aryan Patel",
    role: "Backend Developer & Co-Founder",
    desc: "Database wizard and API architect. If it involves scalability and performance, Aryan has already solved it twice.",
    skills: ["Express", "PostgreSQL", "Docker", "Redis"],
    gradient: "from-purple-500 to-indigo-500",
    avatar: "AP",
    gender: "male",
  },
  {
    name: "Priya Singh",
    role: "UI/UX Designer & Co-Founder",
    desc: "The creative force behind our stunning designs. Turns complex requirements into beautiful, intuitive user experiences.",
    skills: ["Figma", "Tailwind CSS", "Framer Motion", "Adobe XD"],
    gradient: "from-rose-500 to-pink-500",
    avatar: "PS",
    gender: "female",
  },
];

const values = [
  { icon: Heart, title: "Client-First Always", desc: "Every decision we make starts with one question: does this help our client?" },
  { icon: Star, title: "Quality Without Compromise", desc: "We don't ship mediocre work. Period. Every line of code, every pixel matters." },
  { icon: Lightbulb, title: "Innovation Driven", desc: "We stay ahead of the curve so our clients always get modern, future-proof solutions." },
  { icon: Users, title: "Transparent Partnership", desc: "No surprises, no hidden costs. We keep you informed at every step." },
];

const stats = [
  ["50+", "Projects Delivered"],
  ["30+", "Happy Clients"],
  ["3+", "Years Experience"],
  ["100%", "On-Time Delivery"],
];

export function About() {
  useEffect(() => {
    document.title = "About Us – Three Codeots";
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-600/10 to-transparent" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6 max-w-3xl mx-auto">
            <motion.p variants={fadeUp} className="text-indigo-400 font-medium tracking-widest text-sm uppercase">Our Story</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-extrabold">
              Three Friends.{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">One Mission.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed">
              Three Codeots started as a late-night idea between three engineering friends who believed every business deserves a website that actually works — not just one that exists.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-10 md:p-16 space-y-6">
            <Code2 size={40} className="text-blue-400" />
            <h2 className="text-3xl font-bold">How It All Started</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                In 2021, Dev, Aryan, and Priya were final-year engineering students frustrated by one thing: every web development agency they'd seen either charged a fortune for mediocre work, or delivered something that looked like it was built in 2010.
              </p>
              <p>
                So they made a decision — build an agency that actually cares. One where every project gets real thought, real craft, and real results. They called it <span className="text-white font-semibold">Three Codeots</span> — because there are three of them, and "codeots" is their inside joke for developers who push code like pirates push limits.
              </p>
              <p>
                What started as freelance work from college dorms turned into a growing agency serving startups, established businesses, and students across India. The philosophy remains unchanged: <span className="text-white font-semibold">we build crazy good websites.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(([num, label]) => (
              <motion.div key={label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="text-center p-6 bg-white/5 border border-white/10 rounded-2xl">
                <div className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{num}</div>
                <div className="text-sm text-muted-foreground mt-2">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white/2">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12 space-y-4">
            <motion.p variants={fadeUp} className="text-blue-400 font-medium tracking-widest text-sm uppercase">The Team</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl font-bold">Meet the Founders</motion.h2>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member) => (
              <motion.div key={member.name} variants={fadeUp} whileHover={{ y: -4 }} className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center space-y-4 hover:border-white/20 transition-colors">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-2xl font-bold text-white mx-auto relative`}>
                  {member.avatar}
                  {member.gender === "female" && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center">
                      <Heart size={12} className="text-white fill-white" />
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className={`text-sm bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent font-medium mt-1`}>{member.role}</p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.desc}</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {member.skills.map(s => (
                    <span key={s} className="text-xs bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">{s}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            { icon: Target, title: "Our Mission", gradient: "from-blue-500 to-cyan-500", text: "To make premium web development accessible to every business — from solo freelancers to growing enterprises — without compromising on quality, speed, or transparency." },
            { icon: Lightbulb, title: "Our Vision", gradient: "from-purple-500 to-pink-500", text: "To become India's most trusted web development agency — known not just for beautiful websites, but for the relationships we build and the results we deliver for every client." },
          ].map(({ icon: Icon, title, gradient, text }) => (
            <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                <Icon size={22} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white/2">
        <div className="container mx-auto px-4">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-bold text-center mb-12">
            Our Core Values
          </motion.h2>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <motion.div key={v.title} variants={fadeUp} className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-3 text-center">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto">
                  <v.icon size={22} className="text-blue-400" />
                </div>
                <h3 className="font-bold">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why clients choose us */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why Clients Choose Three Codeots</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "We treat your project like it's our own business",
              "We don't disappear after delivery — we're always reachable",
              "We write clean, maintainable code you can build on",
              "We design with your users in mind, not just aesthetics",
              "Flat pricing — what we quote is what you pay",
              "We've delivered over 50 projects with zero missed deadlines",
            ].map((reason, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-xl">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <p className="text-sm leading-relaxed">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 p-12 text-center space-y-5">
            <h2 className="text-3xl font-bold text-white">Work With Us</h2>
            <p className="text-blue-100">Join 30+ clients who trust Three Codeots to build their digital presence.</p>
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-bold">
              <Link href="/contact">Start a Project</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
