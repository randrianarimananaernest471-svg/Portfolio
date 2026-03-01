'use client';

import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'randrianarimanana@gmail.com',
      href: 'mailto:randrianarimananaernest471@gmail.com',
    },
    {
      icon: Phone,
      label: 'Téléphone',
      value: '034 28 333 16',
      href: 'tel:0342833316',
    },
    {
      icon: MapPin,
      label: 'Localisation',
      value: 'Manaotsara , Fianarantsoa',
      href: '#',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-slideUp">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Prêt à Travailler Ensemble ?
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Contactez-moi pour discuter de vos projets ou simplement pour dire bonjour. Je serais ravi de vous entendre !
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex gap-4 p-4 rounded-lg border border-border hover:border-accent/50 hover:bg-accent/5 transition-all duration-300 animate-slideUp group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="p-3 rounded-lg bg-accent/20 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground/60">{info.label}</p>
                    <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                      {info.value}
                    </p>
                  </div>
                </a>
              );
            })}

            {/* Social Links */}
            <div className="pt-4">
              <p className="text-sm font-medium text-foreground/60 mb-4">Suivez-moi</p>
              <div className="flex gap-3">
                {[
                  {
                    label: 'Facebook',
                    href: 'https://www.facebook.com/saro.bidy.815652',
                    icon: (
                      <svg viewBox="0 0 24 24" className="w-5 h-5 text-current" fill="currentColor" aria-hidden>
                        <path d="M22 12.07C22 6.49 17.52 2 11.93 2S2 6.49 2 12.07C2 17.09 5.66 21.18 10.44 21.95v-6.95H7.9v-2.93h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.62.77-1.62 1.56v1.87h2.76l-.44 2.93h-2.32v6.95C18.34 21.18 22 17.09 22 12.07z" />
                      </svg>
                    ),
                  },
                  {
                    label: 'LinkedIn',
                    href: 'https://www.linkedin.com/in/ernest-randrianarimanana-4821873b3/',
                    icon: (
                      <svg viewBox="0 0 24 24" className="w-5 h-5 text-current" fill="currentColor" aria-hidden>
                        <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v13H0zM7.5 8h4.8v1.78h.07c.67-1.27 2.3-2.6 4.74-2.6C22.24 7.18 24 9.6 24 13.67V21H19.2v-6.13c0-1.46-.03-3.34-2.03-3.34-2.03 0-2.34 1.58-2.34 3.22V21H9.42V8z" />
                      </svg>
                    ),
                  },
                  {
                    label: 'WhatsApp',
                    href: 'https://wa.me/0336111541',
                    icon: (
                      <svg viewBox="0 0 24 24" className="w-5 h-5 text-current" fill="currentColor" aria-hidden>
                        <path d="M20.52 3.48A11.93 11.93 0 0012 .5C6.21.5 1.5 5.21 1.5 11c0 1.94.5 3.83 1.44 5.5L.5 22.5l6.21-2.02A11.5 11.5 0 0012 22c5.79 0 10.5-4.71 10.5-10.5 0-1.99-.55-3.84-1.98-5.02zM12 19.5c-1.04 0-2.06-.28-2.95-.8l-.21-.13-3.7 1.2 1.17-3.6-.14-.23A7.5 7.5 0 014.5 11c0-4.14 3.36-7.5 7.5-7.5S19.5 6.86 19.5 11 16.14 19.5 12 19.5zM15.5 14.5c-.24-.12-1.44-.7-1.66-.78-.22-.08-.38-.12-.54.12-.16.24-.66.78-.81.94-.15.16-.31.18-.57.06-.26-.12-1.1-.4-2.08-1.28-.77-.69-1.29-1.54-1.44-1.8-.15-.26-.02-.4.11-.52.11-.11.24-.29.36-.43.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.41-.54-.41-.14 0-.3-.02-.46-.02-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2.01s.86 2.34.98 2.5c.12.16 1.68 2.56 4.07 3.48 2.39.92 2.39.61 2.82.57.43-.04 1.4-.56 1.6-1.1.2-.54.2-1 .14-1.1-.06-.1-.24-.16-.48-.28z" />
                      </svg>
                    ),
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-secondary border border-border hover:border-accent hover:bg-accent/10 flex items-center justify-center text-foreground/60 hover:text-accent transition-all duration-300"
                  >
                    <span className="sr-only">{s.label}</span>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 space-y-4 animate-slideUp"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Votre nom"
                value={formData.name}
                onChange={handleChange}
                required
                className="px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
              />
              <input
                type="email"
                name="email"
                placeholder="Votre email"
                value={formData.email}
                onChange={handleChange}
                required
                className="px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
              />
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Sujet"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
            />
            <textarea
              name="message"
              placeholder="Votre message..."
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none"
            ></textarea>

            {/* Submit Button & Feedback */}
            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="flex items-center gap-2 px-8 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Send size={18} />
                Envoyer
              </button>
              {submitted && (
                <div className="text-green-500 font-medium animate-slideUp">
                  ✓ Message envoyé avec succès !
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
