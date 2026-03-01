'use client';

import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export function About() {
  const highlights = [
    'Développeur full-stack passionné',
    'Spécialisé en React et Next.js',
    'Créateur d\'interfaces modernes et responsives',
    'Résolveur de problèmes créatif',
    'Apprenant constant et motivé',
    'Travail en équipe collaboratif',
  ];

  return (
    <section id="about" className="min-h-screen flex items-center py-20 px-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="relative animate-slideUp flex flex-col items-center">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/30 to-purple-600/30 blur-3xl opacity-60 -z-10 animate-float"></div>
            <div className="relative w-80 h-80 rounded-2xl overflow-hidden border-4 border-accent/30 shadow-2xl">
              <Image
                src="/Ernest.jpeg"
                alt="RANDRIANARIMANANA Solofotiako Ernest - Développeur Web"
                width={320}
                height={320}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="mt-8 text-center">
              <h3 className="text-2xl font-bold text-foreground">RANDRIANARIMANANA</h3>
              <h4 className="text-xl font-semibold text-accent mt-1">Solofotiako Ernest</h4>
              <p className="text-accent text-lg font-medium mt-3">Développeur Web React</p>
              <p className="text-foreground/60 text-sm mt-2">Étudiant en 1ère année</p>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 animate-slideUp" style={{ animationDelay: '0.2s' }}>
            <div>
              <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">À Propos</p>

              <p className="text-xl text-foreground/70 leading-relaxed">
                Je suis un étudiant en première année en DA2I à l'EMIT passionné par le développement web. Mon parcours m'a permis de maîtriser les technologies modernes et de créer des applications web impressionnantes. Je m'engage à apprendre continuellement et à transformer des idées en réalité numérique.
              </p>
            </div>


            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Travaillons ensemble →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
