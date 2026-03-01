'use client';

import { ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: 'Gestion d actualités - Application de Tâches',
    description: 'Une application complète de gestion de tâches avec priorités, filtres et synchronisation en temps réel.',
    tags: ['HTML', 'CSS'],
    image: '/capture.PNG',
    github: 'https://github.com/randrianarimananaernest471-svg',
    live: 'https://example.com',
  },
  {
    id: 2,
    title: 'Portfolio - Création de Portfolio Web',
    description: 'Un portfolio personnel mettant en avant mes compétences, projets et expériences, avec un design moderne et responsive.',
    tags: ['Next.js', 'Tailwind CSS', 'Vercel'],
    image: '/Capture2.PNG',
    github: 'https://github.com/randrianarimananaernest471-svg',
    live: 'https://example.com',
  }
];

export function Projects() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-slideUp">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Mes Projets
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Une sélection de mes meilleurs projets académiques et personnels. Chaque projet représente une expérience d'apprentissage unique.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-xl border border-border hover:border-accent/50 transition-all duration-300 animate-slideUp"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden bg-secondary">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-foreground/60 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground/60 hover:text-accent transition-colors"
                  >
                    <Github size={16} /> Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground/60 hover:text-accent transition-colors"
                  >
                    <ExternalLink size={16} /> Voir
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
