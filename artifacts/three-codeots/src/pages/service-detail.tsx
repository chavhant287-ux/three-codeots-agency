import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Clock, Star, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSubmitContact } from "@workspace/api-client-react";
import { useState, useEffect } from "react";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const serviceData: Record<string, {
  title: string;
  price: string;
  tagline: string;
  desc: string;
  gradient: string;
  features: string[];
  benefits: string[];
  process: { step: string; title: string; desc: string }[];
  packages: { name: string; price: string; features: string[] }[];
}> = {
  "business-website": {
    title: "Business Website",
    price: "Starting ₹12,999",
    tagline: "Your Digital Storefront, Built to Convert",
    desc: "We design and develop professional business websites that establish credibility, attract customers, and grow your revenue. Every pixel is crafted with purpose.",
    gradient: "from-blue-500 to-cyan-400",
    features: ["Custom responsive design", "SEO-optimized structure", "Contact & inquiry forms", "Google Maps integration", "Social media links", "Google Analytics setup", "SSL certificate guidance", "Fast page load speed", "Cross-browser compatibility", "3 months post-launch support"],
    benefits: ["Increased online visibility", "Higher customer trust", "More leads & inquiries", "24/7 digital presence", "Competitive advantage"],
    process: [
      { step: "01", title: "Discovery Call", desc: "We understand your business, goals, target audience, and competitors." },
      { step: "02", title: "Design Mockup", desc: "Our team creates wireframes and design mockups for your approval." },
      { step: "03", title: "Development", desc: "We build your website with clean code and modern technologies." },
      { step: "04", title: "Testing & QA", desc: "Rigorous testing across devices, browsers, and screen sizes." },
      { step: "05", title: "Launch & Support", desc: "We deploy your site and provide 3 months of post-launch support." },
    ],
    packages: [
      { name: "Basic", price: "₹12,999", features: ["5 pages", "Responsive design", "Contact form", "Basic SEO", "1 month support"] },
      { name: "Standard", price: "₹18,999", features: ["10 pages", "Custom animations", "Advanced SEO", "Blog section", "3 months support"] },
      { name: "Premium", price: "₹27,999", features: ["Unlimited pages", "CMS integration", "Full SEO setup", "Analytics dashboard", "6 months support"] },
    ],
  },
  "portfolio-website": {
    title: "Portfolio Website",
    price: "Starting ₹8,999",
    tagline: "Showcase Your Work, Win Dream Clients",
    desc: "Stand out from the crowd with a portfolio that tells your story beautifully. We build portfolios for designers, developers, photographers, and creative professionals.",
    gradient: "from-purple-500 to-pink-400",
    features: ["Stunning custom design", "Project gallery with filters", "About me page", "Skills & experience section", "Testimonials section", "Contact form", "Resume download", "Social media links", "Fast loading", "Mobile-first design"],
    benefits: ["Attract higher-paying clients", "Professional online presence", "Stand out in job applications", "Showcase skills effectively", "Build personal brand"],
    process: [
      { step: "01", title: "Portfolio Review", desc: "We review your existing work and understand your style and target clients." },
      { step: "02", title: "Design Direction", desc: "We create a unique design direction that reflects your personal brand." },
      { step: "03", title: "Build & Animate", desc: "We develop the portfolio with smooth animations and interactions." },
      { step: "04", title: "Content Setup", desc: "We help you organize and present your projects effectively." },
      { step: "05", title: "Go Live", desc: "Launch your portfolio and start attracting your dream clients." },
    ],
    packages: [
      { name: "Basic", price: "₹8,999", features: ["5 project showcases", "About page", "Contact form", "Mobile responsive", "1 month support"] },
      { name: "Standard", price: "₹13,999", features: ["15 projects", "Filter gallery", "Animations", "Blog section", "3 months support"] },
      { name: "Premium", price: "₹19,999", features: ["Unlimited projects", "CMS for updates", "SEO setup", "Custom domain help", "6 months support"] },
    ],
  },
  "ecommerce-website": {
    title: "E-commerce Website",
    price: "Starting ₹24,999",
    tagline: "Sell Online, Scale Effortlessly",
    desc: "Launch your online store with a complete e-commerce solution — beautiful product pages, secure checkout, inventory management, and everything you need to grow.",
    gradient: "from-emerald-500 to-teal-400",
    features: ["Product catalog management", "Secure payment gateway (Razorpay/PayPal)", "Shopping cart & wishlist", "Order management system", "Customer accounts", "Admin dashboard", "Inventory tracking", "Coupon & discount system", "Email notifications", "Mobile shopping experience"],
    benefits: ["Sell 24/7 without staff", "Reach customers nationwide", "Automate order processing", "Track business performance", "Scale without limits"],
    process: [
      { step: "01", title: "Business Analysis", desc: "We understand your products, target market, and sales goals." },
      { step: "02", title: "Store Design", desc: "We design a store that builds trust and drives purchases." },
      { step: "03", title: "Development", desc: "We build all features including payments and admin panel." },
      { step: "04", title: "Payment Setup", desc: "We integrate and test payment gateways thoroughly." },
      { step: "05", title: "Launch & Train", desc: "We launch your store and train you to manage it independently." },
    ],
    packages: [
      { name: "Basic", price: "₹24,999", features: ["50 products", "Payment gateway", "Order management", "Basic admin panel", "3 months support"] },
      { name: "Standard", price: "₹39,999", features: ["500 products", "Advanced filters", "Coupon system", "Email automation", "6 months support"] },
      { name: "Premium", price: "₹59,999", features: ["Unlimited products", "Multi-vendor option", "Advanced analytics", "App-like PWA", "1 year support"] },
    ],
  },
  "landing-page": {
    title: "Landing Page",
    price: "Starting ₹6,999",
    tagline: "One Page. Maximum Impact.",
    desc: "A perfectly crafted landing page can transform your marketing. We build conversion-focused landing pages that turn clicks into leads and leads into customers.",
    gradient: "from-orange-500 to-amber-400",
    features: ["Compelling hero section", "Clear value proposition", "Lead capture form", "Social proof section", "FAQ section", "Conversion-optimized CTAs", "A/B testing ready", "Fast load time", "Analytics integration", "WhatsApp integration"],
    benefits: ["Higher conversion rates", "Better ad campaign ROI", "Quick lead generation", "Professional first impression", "Easy to update"],
    process: [
      { step: "01", title: "Goal Setting", desc: "We define the primary goal: lead gen, product launch, or event signup." },
      { step: "02", title: "Copywriting", desc: "We craft compelling headline and copy that speaks to your audience." },
      { step: "03", title: "Design", desc: "We design a visually striking page with strong CTAs." },
      { step: "04", title: "Development", desc: "We code the page with optimal performance and mobile design." },
      { step: "05", title: "Deploy & Track", desc: "We launch and set up analytics to track conversions." },
    ],
    packages: [
      { name: "Basic", price: "₹6,999", features: ["Single page", "Lead form", "Mobile responsive", "Basic animations", "WhatsApp button"] },
      { name: "Standard", price: "₹10,999", features: ["Copywriting included", "Premium animations", "Analytics setup", "A/B test ready", "1 month support"] },
      { name: "Premium", price: "₹15,999", features: ["Multi-section page", "Video integration", "CRM integration", "Heatmap setup", "3 months support"] },
    ],
  },
  "student-projects": {
    title: "Student / College Projects",
    price: "₹3,999 – ₹9,999",
    tagline: "Score Top Marks with a Professional Project",
    desc: "We build complete, submission-ready web projects for college students — from simple CRUD apps to advanced final year projects with ML integration and full documentation.",
    gradient: "from-rose-500 to-red-400",
    features: ["Complete source code", "Project report & documentation", "Database design (ERD)", "Live demo deployment", "PowerPoint presentation", "Working demo video", "Multiple tech stack options", "IEEE/standard format report", "Plagiarism-free code", "Post-submission support"],
    benefits: ["High grade assurance", "Learn from real code", "Ready for viva defense", "Professional documentation", "Quick turnaround"],
    process: [
      { step: "01", title: "Requirement Review", desc: "Share your project title, tech requirements, and submission date." },
      { step: "02", title: "Tech Planning", desc: "We finalize the tech stack and project architecture." },
      { step: "03", title: "Development", desc: "We build your project with clean, well-commented code." },
      { step: "04", title: "Documentation", desc: "We prepare complete project report in required format." },
      { step: "05", title: "Delivery & Support", desc: "We deliver all files and support you through viva/defense." },
    ],
    packages: [
      { name: "Basic", price: "₹3,999", features: ["Simple web app", "MySQL/MongoDB DB", "Basic report", "Source code", "3 days delivery"] },
      { name: "Standard", price: "₹6,999", features: ["Full-stack app", "Admin dashboard", "Complete report", "Live demo", "5 days delivery"] },
      { name: "Premium", price: "₹9,999", features: ["Advanced features", "ML/AI integration", "IEEE report", "PPT included", "7 days delivery"] },
    ],
  },
};

const services = ["Business Website", "Portfolio Website", "E-commerce Website", "Landing Page", "Student / College Projects"];

export function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = serviceData[slug ?? ""] ?? serviceData["business-website"];
  const [form, setForm] = useState({ name: "", mobile: "", email: "", service: service.title, budget: "", requirement: "" });
  const [submitted, setSubmitted] = useState(false);
  const mutation = useSubmitContact();

  useEffect(() => {
    document.title = `${service.title} – Three Codeots`;
  }, [service.title]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ data: { ...form, budget: form.budget || null } }, {
      onSuccess: () => setSubmitted(true),
    });
  };

  return (
    <div>
      {/* Hero */}
      <section className="py-24 relative">
        <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-10`} />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl space-y-6">
            <motion.div variants={fadeUp}>
              <Link href="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                ← Back to Services
              </Link>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-extrabold">
              <span className={`bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>{service.title}</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-xl text-muted-foreground">{service.tagline}</motion.p>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed">{service.desc}</motion.p>
            <motion.div variants={fadeUp} className="flex gap-4">
              <Button asChild className={`bg-gradient-to-r ${service.gradient} hover:opacity-90 text-white`}>
                <Link href="/contact">Get Free Quote</Link>
              </Button>
              <Button asChild variant="outline" className="border-white/20 hover:bg-white/5">
                <a href="https://wa.me/919653625974?text=Hi%2C+I+need+a+website" target="_blank" rel="noreferrer">
                  WhatsApp Us
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold mb-8">What's Included</motion.h2>
            <ul className="space-y-3">
              {service.features.map((f) => (
                <motion.li key={f} variants={fadeUp} className="flex items-center gap-3 text-sm">
                  <CheckCircle size={18} className="text-green-400 shrink-0" />
                  <span>{f}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold mb-8">Key Benefits</motion.h2>
            <ul className="space-y-4">
              {service.benefits.map((b, i) => (
                <motion.li key={b} variants={fadeUp} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${service.gradient} flex items-center justify-center text-xs font-bold text-white shrink-0`}>
                    {i + 1}
                  </div>
                  <span className="font-medium">{b}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white/2">
        <div className="container mx-auto px-4">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-bold text-center mb-12">
            Our Development Process
          </motion.h2>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {service.process.map((p) => (
              <motion.div key={p.step} variants={fadeUp} className="text-center space-y-3">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white font-bold text-lg mx-auto`}>
                  {p.step}
                </div>
                <h3 className="font-bold">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-bold text-center mb-12">
            Pricing Packages
          </motion.h2>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {service.packages.map((pkg, i) => (
              <motion.div key={pkg.name} variants={fadeUp} className={`rounded-2xl p-6 border ${i === 1 ? `bg-gradient-to-b ${service.gradient} border-transparent text-white` : "bg-white/5 border-white/10"}`}>
                {i === 1 && <div className="text-xs font-bold bg-white/20 rounded-full px-3 py-1 inline-block mb-4">MOST POPULAR</div>}
                <h3 className="text-xl font-bold mb-1">{pkg.name}</h3>
                <div className="text-3xl font-extrabold mb-4">{pkg.price}</div>
                <ul className="space-y-2">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle size={15} className={i === 1 ? "text-white" : "text-green-400"} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild className={`w-full mt-6 ${i === 1 ? "bg-white text-blue-600 hover:bg-blue-50" : `bg-gradient-to-r ${service.gradient} text-white hover:opacity-90`}`}>
                  <Link href="/contact">Get Started</Link>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Inline Contact Form */}
      <section className="py-16 bg-white/2">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-center mb-8">Get a Free Quote for {service.title}</h2>
            {submitted ? (
              <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-10 text-center space-y-4">
                <CheckCircle size={48} className="text-green-400 mx-auto" />
                <h3 className="text-xl font-bold">We'll be in touch shortly!</h3>
                <p className="text-muted-foreground">Your inquiry has been received. Expect a response within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name *</label>
                    <input required className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Mobile *</label>
                    <input required className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors" placeholder="+91 XXXXX XXXXX" value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input required type="email" className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Budget</label>
                  <select className="w-full bg-[#0F172A] border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })}>
                    <option value="">Select your budget</option>
                    <option>Under ₹5,000</option>
                    <option>₹5,000 – ₹15,000</option>
                    <option>₹15,000 – ₹30,000</option>
                    <option>Above ₹30,000</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Project Requirements *</label>
                  <textarea required rows={4} className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none" placeholder="Describe your project requirements..." value={form.requirement} onChange={e => setForm({ ...form, requirement: e.target.value })} />
                </div>
                <Button type="submit" disabled={mutation.isPending} className={`w-full bg-gradient-to-r ${service.gradient} hover:opacity-90 text-white font-semibold h-12`}>
                  {mutation.isPending ? "Submitting..." : "Submit Inquiry"}
                </Button>
                {mutation.isError && <p className="text-red-400 text-sm text-center">Something went wrong. Please try again.</p>}
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 p-10 text-center space-y-6">
            <div className="flex justify-center gap-6 mb-4">
              {[{ icon: Clock, text: "Quick Delivery" }, { icon: Star, text: "5-Star Quality" }, { icon: Shield, text: "Satisfaction Guaranteed" }].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon size={16} className="text-blue-400" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
            <h2 className="text-3xl font-bold">Ready to Build Your {service.title}?</h2>
            <p className="text-muted-foreground">Chat with us on WhatsApp for an instant quote.</p>
            <Button asChild size="lg" className="bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 text-white">
              <a href="https://wa.me/919653625974?text=Hi%2C+I+want+to+discuss+my+project" target="_blank" rel="noreferrer">
                Chat on WhatsApp <ArrowRight size={18} className="ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
