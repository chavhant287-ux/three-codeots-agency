import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const plans = [
  {
    name: "Basic",
    price: "₹12,999",
    desc: "Perfect for small businesses and individuals just starting out online.",
    gradient: "from-blue-500 to-cyan-500",
    features: [
      "Up to 5 pages",
      "Responsive design",
      "Contact form",
      "Basic SEO setup",
      "Google Analytics",
      "WhatsApp button",
      "3 months support",
    ],
    notIncluded: [
      "CMS / Admin panel",
      "E-commerce features",
      "Custom animations",
      "Blog section",
    ],
  },
  {
    name: "Standard",
    price: "₹19,999",
    desc: "The sweet spot for growing businesses that want more features and flexibility.",
    gradient: "from-blue-500 to-purple-600",
    popular: true,
    features: [
      "Up to 10 pages",
      "Custom animations",
      "Advanced SEO",
      "Blog section",
      "CMS integration",
      "Social media integration",
      "Performance optimization",
      "6 months support",
    ],
    notIncluded: [
      "E-commerce / payments",
      "Custom API integrations",
    ],
  },
  {
    name: "Premium",
    price: "₹29,999",
    desc: "For businesses that need the full package — enterprise-grade with all the bells and whistles.",
    gradient: "from-purple-500 to-pink-500",
    features: [
      "Unlimited pages",
      "E-commerce features",
      "Payment gateway",
      "Custom API integrations",
      "Admin dashboard",
      "Advanced analytics",
      "PWA support",
      "1 year support",
    ],
    notIncluded: [],
  },
];

const comparisonRows = [
  { feature: "Number of pages", basic: "5 pages", standard: "10 pages", premium: "Unlimited" },
  { feature: "Responsive design", basic: true, standard: true, premium: true },
  { feature: "SEO optimization", basic: "Basic", standard: "Advanced", premium: "Full" },
  { feature: "Contact form", basic: true, standard: true, premium: true },
  { feature: "Blog / CMS", basic: false, standard: true, premium: true },
  { feature: "Custom animations", basic: false, standard: true, premium: true },
  { feature: "E-commerce / payments", basic: false, standard: false, premium: true },
  { feature: "Admin dashboard", basic: false, standard: false, premium: true },
  { feature: "Custom API integrations", basic: false, standard: false, premium: true },
  { feature: "Performance optimization", basic: false, standard: true, premium: true },
  { feature: "WhatsApp integration", basic: true, standard: true, premium: true },
  { feature: "Post-launch support", basic: "3 months", standard: "6 months", premium: "1 year" },
];

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === "boolean") {
    return value
      ? <CheckCircle size={18} className="text-green-400 mx-auto" />
      : <X size={18} className="text-muted-foreground/30 mx-auto" />;
  }
  return <span className="text-sm font-medium">{value}</span>;
}

export function Pricing() {
  useEffect(() => {
    document.title = "Pricing – Three Codeots";
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 to-transparent" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6 max-w-3xl mx-auto">
            <motion.p variants={fadeUp} className="text-blue-400 font-medium tracking-widest text-sm uppercase">Transparent Pricing</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-extrabold">
              Simple,{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Honest Pricing</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg">
              No hidden fees. No surprises. Just great websites at fair prices.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-24">
        <div className="container mx-auto px-4">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className={`relative rounded-2xl border p-8 flex flex-col ${plan.popular ? "bg-gradient-to-b from-[#1a2544] to-[#0f1b3d] border-blue-500/50 shadow-xl shadow-blue-500/10" : "bg-white/5 border-white/10"}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold">
                    MOST POPULAR
                  </div>
                )}
                <div className={`text-xl font-bold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent mb-2`}>{plan.name}</div>
                <div className="text-4xl font-extrabold mb-2">{plan.price}</div>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{plan.desc}</p>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-sm">
                      <CheckCircle size={16} className="text-green-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                  {plan.notIncluded.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-muted-foreground/50">
                      <X size={16} className="shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild className={`w-full bg-gradient-to-r ${plan.gradient} hover:opacity-90 text-white font-semibold`}>
                  <Link href="/contact">Get Started</Link>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-white/2">
        <div className="container mx-auto px-4">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-bold text-center mb-12">
            Full Feature Comparison
          </motion.h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full">
              <thead>
                <tr className="bg-white/5">
                  <th className="text-left p-4 text-sm font-semibold text-muted-foreground w-1/2">Feature</th>
                  {plans.map(p => (
                    <th key={p.name} className="p-4 text-sm font-bold text-center">
                      <div className={`bg-gradient-to-r ${p.gradient} bg-clip-text text-transparent`}>{p.name}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.feature} className={`border-t border-white/5 ${i % 2 === 0 ? "" : "bg-white/2"}`}>
                    <td className="p-4 text-sm">{row.feature}</td>
                    <td className="p-4 text-center"><Cell value={row.basic} /></td>
                    <td className="p-4 text-center"><Cell value={row.standard} /></td>
                    <td className="p-4 text-center"><Cell value={row.premium} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              ["Can I upgrade my plan later?", "Absolutely! You can upgrade from Basic to Standard or Premium at any time. We'll only charge the difference."],
              ["Do you offer custom quotes?", "Yes! If your project has unique requirements, contact us and we'll give you a custom quote tailored to your needs."],
              ["What's your payment process?", "We take 50% upfront and 50% upon completion. All payments are accepted via bank transfer, UPI, or Razorpay."],
              ["How long does delivery take?", "Basic projects: 5-7 days. Standard: 10-14 days. Premium: 3-4 weeks. We always deliver on time."],
              ["Do you offer ongoing support?", "Yes! Every plan includes post-launch support. After that, we offer affordable monthly maintenance packages."],
            ].map(([q, a]) => (
              <div key={q as string} className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="font-bold mb-2">{q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Still unsure? Let's talk.</h2>
            <p className="text-blue-100">Get a free consultation and we'll recommend the right plan for your budget and goals.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-bold">
                <Link href="/contact">Schedule a Free Call</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                <a href="https://wa.me/919653625974?text=Hi%2C+I+want+to+discuss+pricing" target="_blank" rel="noreferrer">
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
