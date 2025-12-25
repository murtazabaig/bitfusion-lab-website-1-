import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";

const footerLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Vision 2030", path: "/vision-2030" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

export function Footer() {
  return (
    <footer className="glass-morphism border-t border-white/10 py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/assets/logo.png" alt="BitFusion Labs" className="h-10 w-auto" />
              <span className="text-xl font-bold text-foreground">BitFusion Labs</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Building Intelligent Software That Drives Your Business Forward
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="mailto:contact@bitfusionlabs.com" className="hover:text-primary transition-colors">
                  contact@bitfusionlabs.com
                </a>
              </li>
              <li>+92 XXX XXXXXXX</li>
              <li>Pakistan</li>
              <li className="pt-2">
                <a
                  href="https://www.instagram.com/bitfusionlabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Instagram size={18} />
                  Follow us on Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 BitFusion Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
