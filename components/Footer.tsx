'use client';

import { Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold">E</span>
              </div>
              <span className="font-bold text-lg text-foreground">Ernest</span>
            </div>
            <p className="text-sm text-foreground/60">
              Développeur web passionné créant des expériences digitales exceptionnelles.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Navigation</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li>
                <a href="#home" className="hover:text-accent transition-colors">Accueil</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-accent transition-colors">Projets</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-accent transition-colors">Compétences</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Ressources</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li>
                <a href="#" className="hover:text-accent transition-colors">Blog</a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">Documentation</a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">GitHub</a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">CV</a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Suivez-moi</h4>
            <div className="flex flex-wrap gap-2">
              {[
                { name: 'GitHub', url: 'https://github.com/ernestrandrianarimanana' },
                { name: 'LinkedIn', url: 'https://www.linkedin.com/in/ernest-randrianarimanana-4821873b3/' },
                { name: 'Facebook', url: 'https://www.facebook.com/saro.bidy.815652' },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-foreground/60">
            <p>
              © {currentYear}
            </p>
            <div className="flex items-center gap-1">
              Fait avec <Heart size={16} className="text-accent" /> par Alexandre
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
