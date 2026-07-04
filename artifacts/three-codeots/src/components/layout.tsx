import { Link, useLocation } from "wouter";
import { Menu, X, MessageCircle, User, LogIn, LogOut } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@workspace/replit-auth-web";

export function Layout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { user, isAuthenticated, login, logout } = useAuth();

  const links = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-white">
              3C
            </div>
            <span className="font-bold text-xl tracking-tight">Three Codeots</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? "text-primary" : "text-muted-foreground"}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 ml-4">
              {isAuthenticated ? (
                <Link href="/account" className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
                  {user?.profileImageUrl ? (
                    <img src={user.profileImageUrl} alt="" className="w-6 h-6 rounded-full object-cover" />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <User size={12} className="text-white" />
                    </div>
                  )}
                  <span className="text-sm font-medium">{user?.firstName || "Account"}</span>
                </Link>
              ) : (
                <Button onClick={login} variant="outline" size="sm" className="border-white/20 hover:bg-white/5 gap-2">
                  <LogIn size={14} />
                  Sign In
                </Button>
              )}
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/contact">Get Free Quote</Link>
              </Button>
            </div>
          </nav>

          <button className="md:hidden p-2 text-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden border-t border-white/10 bg-background">
            <nav className="flex flex-col p-4 space-y-4">
              {links.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-sm font-medium ${location === link.href ? "text-primary" : "text-muted-foreground"}`}
                >
                  {link.label}
                </Link>
              ))}
              {isAuthenticated ? (
                <div className="flex items-center gap-3 py-2">
                  {user?.profileImageUrl ? (
                    <img src={user.profileImageUrl} alt="" className="w-8 h-8 rounded-full object-cover" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <User size={14} className="text-white" />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="text-sm font-medium">{user?.firstName || "Account"}</div>
                    <div className="text-xs text-muted-foreground">{user?.email}</div>
                  </div>
                  <button onClick={() => { logout(); setIsOpen(false); }} className="text-xs text-muted-foreground hover:text-red-400 flex items-center gap-1">
                    <LogOut size={12} /> Sign out
                  </button>
                </div>
              ) : (
                <Button onClick={() => { login(); setIsOpen(false); }} variant="outline" className="w-full border-white/20 gap-2">
                  <LogIn size={14} /> Sign In
                </Button>
              )}
              <Button asChild className="w-full bg-primary text-primary-foreground">
                <Link href="/contact" onClick={() => setIsOpen(false)}>Get Free Quote</Link>
              </Button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-white/10 bg-background/50 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-white">
                  3C
                </div>
                <span className="font-bold text-xl tracking-tight">Three Codeots</span>
              </Link>
              <p className="text-muted-foreground text-sm">
                We build crazy good websites. Premium web applications, portfolios, and e-commerce solutions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
                <li><Link href="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link></li>
                <li><Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
                <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/services/business-website" className="hover:text-primary transition-colors">Business Website</Link></li>
                <li><Link href="/services/ecommerce-website" className="hover:text-primary transition-colors">E-commerce Website</Link></li>
                <li><Link href="/services/portfolio-website" className="hover:text-primary transition-colors">Portfolio Website</Link></li>
                <li><Link href="/services/student-projects" className="hover:text-primary transition-colors">Student Projects</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>India</li>
                <li>
                  <a href="tel:+919653625974" className="hover:text-primary transition-colors">+91 96536 25974</a>
                </li>
                <li>
                  <a href="mailto:threecodeots@gmail.com" className="hover:text-primary transition-colors">threecodeots@gmail.com</a>
                </li>
                <li>
                  <a href="https://www.instagram.com/three_codeots/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors flex items-center gap-1.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    @three_codeots
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-sm text-muted-foreground">
            © 2024 Three Codeots. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-50">
        <a 
          href="https://wa.me/919653625974?text=Hi%2C%20I%20need%20a%20website" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:scale-110 transition-transform"
        >
          <MessageCircle size={28} />
        </a>
      </div>
      <div className="fixed bottom-6 left-6 z-50">
        <Button asChild className="rounded-full shadow-lg bg-gradient-to-r from-primary to-secondary hover:opacity-90 h-14 px-6 text-white font-semibold">
          <Link href="/contact">Get Free Quote</Link>
        </Button>
      </div>
    </div>
  );
}
