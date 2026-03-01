'use client';

import { Gamepad2, Film, Users, Music, Book, Zap } from 'lucide-react';

export function Hobbies() {
  const hobbies = [
    {
      id: 1,
      title: 'Football',
      description: 'Passion pour le sport, développe le travail d\'équipe et la discipline',
      icon: Gamepad2,
      color: 'from-green-500 to-emerald-600',
    },
    {
      id: 2,
      title: 'Jeux Vidéo',
      description: 'Exploration de l\'art interactif et des mécaniques de gameplay innovantes',
      icon: Gamepad2,
      color: 'from-purple-500 to-pink-600',
    },
    {
      id: 3,
      title: 'Films & Séries',
      description: 'Cinéphile passionné par la narration visuelle et le storytelling',
      icon: Film,
      color: 'from-red-500 to-orange-600',
    },
    {
      id: 4,
      title: 'Musique',
      description: 'Appréciation de tous les genres, source d\'inspiration créative',
      icon: Music,
      color: 'from-blue-500 to-cyan-600',
    },
    {
      id: 5,
      title: 'Lecture',
      description: 'Lecteur assidu, science-fiction et développement personnel',
      icon: Book,
      color: 'from-yellow-500 to-amber-600',
    },
    {
      id: 6,
      title: 'Technologie',
      description: 'Suivi des innovations tech et des tendances en développement',
      icon: Zap,
      color: 'from-indigo-500 to-purple-600',
    },
  ];

  return (
    <section id="hobbies" className="py-20 px-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-40 right-40 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-slideUp">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">Passions & Intérêts</p>
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-4 leading-tight">
            Mes <span className="gradient-text">Loisirs</span>
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Découvrez ce qui me passionne en dehors du code. Ces intérêts façonnent qui je suis.
          </p>
        </div>

        {/* Hobbies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hobbies.map((hobby, index) => {
            const IconComponent = hobby.icon;
            return (
              <div
                key={hobby.id}
                className="group animate-slideUp card-hover"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-full p-8 rounded-2xl border border-border/50 bg-card/50 blur-bg overflow-hidden">
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${hobby.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10`}></div>

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${hobby.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-foreground mb-2">{hobby.title}</h3>
                  <p className="text-foreground/60 leading-relaxed">{hobby.description}</p>

                  {/* Accent Line */}
                  <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${hobby.color} w-0 group-hover:w-full transition-all duration-300`}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
