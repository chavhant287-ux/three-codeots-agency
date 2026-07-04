import { useAuth } from "@workspace/replit-auth-web";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { User, Mail, LogOut, LogIn, Shield, Clock, FileText, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

export function Account() {
  const { user, isLoading, isAuthenticated, login, logout } = useAuth();

  useEffect(() => {
    document.title = "My Account – Three Codeots";
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
          <p className="text-muted-foreground text-sm">Loading your account...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="max-w-md w-full mx-auto px-4 text-center space-y-8"
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mx-auto">
            <User size={36} className="text-white" />
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-bold">Sign In to Your Account</h1>
            <p className="text-muted-foreground leading-relaxed">
              Log in to view your project inquiries, track submissions, and manage your profile.
            </p>
          </div>
          <Button
            onClick={login}
            size="lg"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 text-white font-semibold h-14 text-base rounded-xl"
          >
            <LogIn size={20} className="mr-2" />
            Sign In
          </Button>
          <p className="text-xs text-muted-foreground">
            Secure sign-in powered by Replit. No password needed.
          </p>
        </motion.div>
      </div>
    );
  }

  const displayName = [user?.firstName, user?.lastName].filter(Boolean).join(" ") || "User";
  const initials = [user?.firstName?.[0], user?.lastName?.[0]].filter(Boolean).join("").toUpperCase() || "U";

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="mb-12"
        >
          <motion.div variants={fadeUp} className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
            <div className="relative">
              {user?.profileImageUrl ? (
                <img
                  src={user.profileImageUrl}
                  alt={displayName}
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-white/10"
                />
              ) : (
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-2xl font-bold text-white">
                  {initials}
                </div>
              )}
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-background" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold">{displayName}</h1>
              {user?.email && (
                <p className="text-muted-foreground flex items-center gap-2 mt-1">
                  <Mail size={14} />
                  {user.email}
                </p>
              )}
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  Active Member
                </span>
              </div>
            </div>
            <Button
              onClick={logout}
              variant="outline"
              className="border-white/20 hover:bg-white/5 hover:border-red-500/30 hover:text-red-400 transition-colors"
            >
              <LogOut size={16} className="mr-2" />
              Sign Out
            </Button>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          {[
            { icon: FileText, label: "Inquiries Sent", value: "—", color: "text-blue-400", bg: "bg-blue-500/10" },
            { icon: Clock, label: "Active Projects", value: "—", color: "text-purple-400", bg: "bg-purple-500/10" },
            { icon: Shield, label: "Account Status", value: "Verified", color: "text-green-400", bg: "bg-green-500/10" },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <motion.div
              key={label}
              variants={fadeUp}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center gap-4"
            >
              <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center shrink-0`}>
                <Icon size={22} className={color} />
              </div>
              <div>
                <div className="text-2xl font-bold">{value}</div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Profile details */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          <motion.div variants={fadeUp} className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
            <h2 className="font-bold text-lg">Profile Information</h2>
            <div className="space-y-4">
              {[
                { label: "Full Name", value: displayName },
                { label: "Email Address", value: user?.email || "Not provided" },
                { label: "Account ID", value: user?.id ? `${user.id.slice(0, 8)}...` : "—" },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-start py-2 border-b border-white/5 last:border-0">
                  <span className="text-sm text-muted-foreground">{label}</span>
                  <span className="text-sm font-medium text-right max-w-[200px] break-all">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
            <h2 className="font-bold text-lg">Quick Actions</h2>
            <div className="space-y-3">
              {[
                {
                  icon: MessageCircle,
                  label: "Chat on WhatsApp",
                  desc: "Quick project discussion",
                  href: "https://wa.me/919653625974",
                  external: true,
                  gradient: "from-green-500 to-emerald-500",
                },
                {
                  icon: FileText,
                  label: "Submit New Inquiry",
                  desc: "Tell us about your project",
                  href: "/contact",
                  external: false,
                  gradient: "from-blue-500 to-cyan-500",
                },
                {
                  icon: Shield,
                  label: "View Services",
                  desc: "Explore what we offer",
                  href: "/services",
                  external: false,
                  gradient: "from-purple-500 to-pink-500",
                },
              ].map(({ icon: Icon, label, desc, href, external, gradient }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0`}>
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-sm group-hover:text-white transition-colors">{label}</div>
                    <div className="text-xs text-muted-foreground">{desc}</div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Sign out section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6 flex items-center justify-between"
        >
          <div>
            <h3 className="font-bold text-sm">Sign Out</h3>
            <p className="text-xs text-muted-foreground mt-1">You'll need to sign in again to access your account.</p>
          </div>
          <Button
            onClick={logout}
            variant="outline"
            className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500/50 transition-colors"
          >
            <LogOut size={16} className="mr-2" />
            Sign Out
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
