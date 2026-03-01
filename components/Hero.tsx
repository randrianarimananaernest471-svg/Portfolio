'use client';

import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-8 animate-slideUp">
        {/* Profile Image */}
        <div className="relative inline-flex justify-center mb-8">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent to-purple-600 blur-2xl opacity-50 -z-10 animate-float"></div>
          <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-accent/30 shadow-2xl">
            <Image
              src="/profile.jpg"
              alt="Alexandre - Développeur Web"
              width={160}
              height={160}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
          <span className="text-sm font-medium text-accent">Développeur en première année</span>
        </div>

        {/* Main Heading */}
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-7xl font-bold text-foreground leading-tight">
            Créer l'avenir
            <br />
            <span className="gradient-text text-5xl sm:text-7xl font-bold">avec du code</span>
          </h1>
          <p className="text-lg sm:text-xl text-foreground/60 max-w-2xl mx-auto leading-relaxed">
            Étudiant passionné par le développement web. J'aime créer des interfaces modernes et des expériences utilisateur exceptionnelles avec React et les dernières technologies.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Voir mes projets <ArrowRight size={20} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg border-2 border-accent text-accent font-semibold hover:bg-accent/10 transition-all duration-300"
          >
            Me contacter
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4 pt-8">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-secondary hover:bg-accent/20 text-foreground hover:text-accent transition-all duration-300"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-secondary hover:bg-accent/20 text-foreground hover:text-accent transition-all duration-300"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:alex@example.com"
            className="p-3 rounded-lg bg-secondary hover:bg-accent/20 text-foreground hover:text-accent transition-all duration-300"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
