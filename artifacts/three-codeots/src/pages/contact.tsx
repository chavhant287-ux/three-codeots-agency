import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Phone, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSubmitContact } from "@workspace/api-client-react";
import { useState, useEffect } from "react";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const services = [
  "Business Website",
  "Portfolio Website",
  "E-commerce Website",
  "Landing Page",
  "Student / College Project",
  "Other",
];

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    service: "",
    budget: "",
    requirement: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const mutation = useSubmitContact();

  useEffect(() => {
    document.title = "Contact Us – Three Codeots";
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(
      { data: { ...form, budget: form.budget || null } },
      { onSuccess: () => setSubmitted(true) }
    );
  };

  return (
    <div>
      {/* Hero */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-green-600/10 to-transparent" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6 max-w-3xl mx-auto">
            <motion.p variants={fadeUp} className="text-green-400 font-medium tracking-widest text-sm uppercase">Get In Touch</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-extrabold">
              Let's Build Something{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Amazing Together</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg">
              Tell us about your project. We'll get back to you within 24 hours with a detailed quote.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="pb-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            
            {/* Contact Info */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-6">
              <motion.h2 variants={fadeUp} className="text-2xl font-bold">Contact Information</motion.h2>
              
              <div className="space-y-4">
                {[
                  { icon: MessageCircle, label: "WhatsApp", value: "+91 96536 25974", link: "https://wa.me/919653625974?text=Hi%2C+I+need+a+website", color: "text-green-400" },
                  { icon: Mail, label: "Email", value: "threecodeots@gmail.com", link: "mailto:threecodeots@gmail.com", color: "text-blue-400" },
                  { icon: Phone, label: "Phone", value: "+91 96536 25974", link: "tel:+919653625974", color: "text-purple-400" },
                  { icon: MapPin, label: "Location", value: "India (Remote)", link: null, color: "text-rose-400" },
                ].map(({ icon: Icon, label, value, link, color }) => (
                  <motion.div key={label} variants={fadeUp} className="flex items-start gap-4 p-4 bg-white/5 border border-white/10 rounded-xl">
                    <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0`}>
                      <Icon size={18} className={color} />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground font-medium">{label}</div>
                      {link ? (
                        <a href={link} target={link.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={`font-semibold text-sm hover:underline ${color}`}>
                          {value}
                        </a>
                      ) : (
                        <div className="font-semibold text-sm">{value}</div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div variants={fadeUp} className="bg-green-500/10 border border-green-500/20 rounded-xl p-5 space-y-3">
                <h3 className="font-bold text-green-400 text-sm">Quick Response on WhatsApp</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">For the fastest response, message us on WhatsApp. We typically reply within 30 minutes during business hours.</p>
                <a
                  href="https://wa.me/919653625974?text=Hi%2C+I+need+a+website+for+my+business"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-green-500 hover:bg-green-600 transition-colors text-white px-4 py-2.5 rounded-lg text-sm font-semibold w-full justify-center"
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp Now
                </a>
              </motion.div>

              <motion.div variants={fadeUp} className="space-y-3">
                <h3 className="font-bold text-sm">Business Hours</h3>
                {[["Monday – Saturday", "9:00 AM – 9:00 PM IST"], ["Sunday", "Emergency support only"]].map(([day, time]) => (
                  <div key={day} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{day}</span>
                    <span>{time}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-green-500/10 border border-green-500/30 rounded-2xl p-16 text-center space-y-5 h-full flex flex-col items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
                    <CheckCircle size={40} className="text-green-400" />
                  </div>
                  <h2 className="text-2xl font-bold">Message Sent!</h2>
                  <p className="text-muted-foreground max-w-sm leading-relaxed">
                    Thank you for reaching out! We've received your message and will get back to you within 24 hours with a detailed quote.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    For urgent inquiries, WhatsApp us at{" "}
                    <a href="https://wa.me/919653625974" target="_blank" rel="noreferrer" className="text-green-400 hover:underline">+91 96536 25974</a>
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline" className="border-white/20 hover:bg-white/5">
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  onSubmit={handleSubmit}
                  className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6"
                >
                  <h2 className="text-2xl font-bold">Send Us a Message</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <input
                        required
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Mobile Number *</label>
                      <input
                        required
                        name="mobile"
                        value={form.mobile}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-muted-foreground/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address *</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-muted-foreground/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-2">Service Required *</label>
                      <select
                        required
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full bg-[#0F172A] border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option value="">Select a service</option>
                        {services.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Budget Range</label>
                      <select
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        className="w-full bg-[#0F172A] border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option value="">Select your budget</option>
                        <option>Under ₹5,000</option>
                        <option>₹5,000 – ₹15,000</option>
                        <option>₹15,000 – ₹30,000</option>
                        <option>Above ₹30,000</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Project Requirements *</label>
                    <textarea
                      required
                      name="requirement"
                      value={form.requirement}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us about your project — what you need, any references you like, your timeline, or any specific requirements..."
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none placeholder:text-muted-foreground/50"
                    />
                  </div>

                  {mutation.isError && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">
                      Something went wrong. Please try again or WhatsApp us directly.
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 text-white font-semibold h-13 text-base rounded-xl"
                    size="lg"
                  >
                    {mutation.isPending ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      "Send Message & Get Free Quote"
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    We'll respond within 24 hours. For urgent projects, WhatsApp us directly.
                  </p>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
