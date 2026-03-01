'use client';

import { useState, useEffect } from 'react';

const skillCategories = [
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML/CSS', level: 92 },
      { name: 'CSS', level: 80 },
      { name: 'React', level: 50 },
      { name: 'Next.js', level: 50 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 75 },
    ],
  },
  {
    category: 'Outils & DevOps',
    skills: [
      { name: 'Git/GitHub', level: 88 },
      { name: 'Vercel', level: 85 },
      { name: 'VS Code', level: 95 },
    ],
  },
];

interface SkillBarProps {
  level: number;
  isVisible: boolean;
}

function SkillBar({ level, isVisible }: SkillBarProps) {
  const [displayLevel, setDisplayLevel] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    
    let current = 0;
    const interval = setInterval(() => {
      if (current < level) {
        current += 2;
        setDisplayLevel(Math.min(current, level));
      }
    }, 10);

    return () => clearInterval(interval);
  }, [level, isVisible]);

  return (
    <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-accent to-purple-600 rounded-full transition-all duration-500"
        style={{ width: `${displayLevel}%` }}
      ></div>
    </div>
  );
}

export function Skills() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="skills" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-slideUp">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Compétences Techniques
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Un aperçu des technologies et outils que j'utilise pour créer des applications web modernes et performantes.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((cat, catIndex) => (
            <div
              key={cat.category}
              className="space-y-6 animate-slideUp"
              style={{ animationDelay: `${catIndex * 0.1}s` }}
            >
              <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <div className="w-1 h-8 rounded-full bg-gradient-to-b from-accent to-purple-600"></div>
                {cat.category}
              </h3>

              <div className="space-y-4">
                {cat.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-foreground">{skill.name}</span>
                      <span className="text-sm text-accent font-semibold">{skill.level}%</span>
                    </div>
                    <SkillBar level={skill.level} isVisible={isVisible} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-16 border-t border-border">
          {[
            { label: 'Projets Complétés', value: '3+' },
            { label: 'Lignes de Code', value: '50K+' },
            { label: 'Technologies', value: '3+' },
            { label: 'Années d\'Expérience', value: '0.5' },
          ].map((stat) => (
            <div key={stat.label} className="text-center animate-slideUp">
              <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</div>
              <p className="text-sm text-foreground/60 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
