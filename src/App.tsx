import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Mail, FileText, Code, Linkedin, BookOpen, Sun, Moon, Scale, TrendingUp, Terminal,
  ArrowUpRight, Mic, Sparkles, Play,
} from 'lucide-react';

/* ---------- Datos ---------- */

type Item = {
  title: string;
  href: string;
  description: ReactNode;
  tags: string[];
  year: string;
  image?: string;
  imagePosition?: string;
  emoji?: string;
};

const talks: Item[] = [
  {
    title: 'Jornadas de IA y Derechos Humanos del CIPDH',
    href: 'https://www.youtube.com/watch?v=iYJpMsHKvwM',
    description: 'Introducción a algoritmos, algoritmos de aprendizaje automático, y la posibilidad de daños y sesgos en el marco jurídico argentino.',
    tags: ['Webinario IA y Derechos Humanos'],
    year: '2024',
    image: '/img/yt-iYJpMsHKvwM.webp',
  },
  {
    title: 'Desmitificando machine learning',
    href: 'https://www.youtube.com/watch?v=PuuPAZ6fiUk',
    description: <>Introducción a aprendizaje automático y <em>fairness</em>.</>,
    tags: ['BuzzConf BA'],
    year: '2019',
    image: '/img/desmitificando-ml.webp',
    imagePosition: 'object-left',
  },
];

const projects: Item[] = [
  {
    title: 'Cuánto deben',
    href: 'http://cuantodeben.visualizando.ar/',
    description: 'Aplicación web interactiva que muestra la deuda que tienen mes a mes distintos funcionarios públicos.',
    tags: ['React', 'Full Stack', 'UI/UX'],
    year: '2025',
    image: '/img/cuantodeben.webp',
  },
  {
    title: 'Breaking down the Gender Pay Gap through a machine learning model',
    href: 'https://convergencia.uaemex.mx/article/view/20656',
    description: 'Análisis econométrico sobre la brecha salarial en el sector IT argentino utilizando modelos de aprendizaje automático sobre una base de +5,700 casos.',
    tags: ['Convergencia Revista de Cs. Sociales'],
    year: '2023',
    image: '/img/brecha.webp',
  },
  {
    title: 'Ley Bases comparada',
    href: 'https://seppo0010.github.io/ley-omnibus/',
    description: 'Web para mostrar fácilmente los cambios normativos introducidos por el proyecto de Ley de Bases y Puntos de Partida para la Libertad de los Argentinos.',
    tags: ['Full Stack'],
    year: '2024',
    image: '/img/omnibus.webp',
  },
  {
    title: 'A Crossover Episode',
    href: 'https://acrossoverepisode.com/',
    description: 'Aplicación web interactiva que permite a los usuarios buscar citas textuales y escenas específicas de series de TV.',
    tags: ['React', 'Full Stack', 'UI/UX'],
    year: '2022',
    image: '/img/crossover.webp',
  },
  {
    title: 'Padded Memes',
    href: 'https://paddedmemes.com/',
    description: 'Repositorio de memes (no edgy) compartidos en un grupo de telegram, con buscador por texto y contenido.',
    tags: ['Full Stack'],
    year: '2022',
    image: '/img/memes.webp',
  },
];

const teaching = [
  { title: 'Justicia Digital', where: 'Departamento de Ciencias Sociales • UBA • 2020 en adelante', role: 'Ayudante' },
  { title: 'Análisis Económico y Financiero', where: 'Cátedra Di Pelino • UBA • 2024 en adelante', role: 'Ayudante' },
];

const hats = [
  { icon: Scale, label: 'Derecho' },
  { icon: TrendingUp, label: 'Economía' },
  { icon: Terminal, label: 'Código' },
];

/* ---------- Hooks ---------- */

function useDarkMode() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  return [dark, () => setDark(d => !d)] as const;
}

/* ---------- Componentes ---------- */

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        obs.disconnect();
      }
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

function SectionTitle({ icon: Icon, children }: { icon: typeof BookOpen; children: ReactNode }) {
  return (
    <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-8 flex items-center gap-2">
      <Icon size={14} className="text-accent" /> {children}
      <span className="flex-1 h-px bg-gradient-to-r from-slate-200 dark:from-slate-800 to-transparent ml-2" />
    </h2>
  );
}

function Thumb({ item, video }: { item: Item; video?: boolean }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
      {item.image ? (
        <img
          src={item.image}
          alt=""
          loading="lazy"
          className={`w-full h-full object-cover ${item.imagePosition ?? 'object-top'} transition-transform duration-500 group-hover:scale-105`}
        />
      ) : (
        <div className="thumb-placeholder w-full h-full flex items-center justify-center">
          <span className="text-6xl transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6">{item.emoji}</span>
        </div>
      )}
      {video && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/25 transition-colors">
          <span className="rounded-full bg-white/90 text-accent p-3 shadow-lg scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all">
            <Play size={20} fill="currentColor" />
          </span>
        </div>
      )}
    </div>
  );
}

function Card({ item, video }: { item: Item; video?: boolean }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col h-full bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-lg overflow-hidden shadow-sm hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-1 hover:border-accent/40 transition-all duration-300"
    >
      <div className="print:hidden"><Thumb item={item} video={video} /></div>
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-serif font-bold text-lg leading-snug text-slate-900 dark:text-slate-100 mb-2 group-hover:text-accent transition-colors">
          {item.title}
          <ArrowUpRight size={16} className="inline ml-1 -mt-1 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4 flex-1">{item.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map(t => (
            <span key={t} className="text-[11px] font-mono uppercase tracking-tight px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">{t}</span>
          ))}
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-accent/10 text-accent">{item.year}</span>
        </div>
      </div>
    </a>
  );
}

/* ---------- Página ---------- */

const linkClass = 'flex items-center gap-2 hover:text-accent transition-colors';

const Portfolio = () => {
  const [dark, toggleDark] = useDarkMode();
  return (
    <div className="page-bg min-h-screen text-slate-900 dark:text-slate-100 font-sans py-12 sm:py-20 px-4 sm:px-6">
      <main className="max-w-3xl mx-auto">

        <header className="mb-12 sm:mb-16">
          <Reveal>
            <div className="flex justify-between items-start">
              <h1 className="text-3xl sm:text-5xl font-serif font-bold text-black dark:text-white mb-4 tracking-tight">
                Sebastián Ariel Waisbrot<span className="text-accent">.</span>
              </h1>
              <button
                onClick={toggleDark}
                className="p-2 rounded-full text-slate-400 hover:text-accent hover:bg-accent/10 transition-all hover:rotate-12 print:hidden"
                aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="flex flex-wrap gap-4 sm:gap-6 text-sm text-slate-500 dark:text-slate-400 font-medium">
              <a href="mailto:waisbrotsebastian@gmail.com" className={linkClass}><Mail size={14} /> Email</a>
              <a href="https://www.linkedin.com/in/seppo0010/" target="_blank" rel="noopener noreferrer" className={linkClass}><Linkedin size={14} /> LinkedIn</a>
              <a href="https://github.com/seppo0010" target="_blank" rel="noopener noreferrer" className={linkClass}><Code size={14} /> GitHub</a>
              <a href="/Sebastian%20Waisbrot%20CV.pdf" className={linkClass}><FileText size={14} /> Curriculum Vitae</a>
            </div>
          </Reveal>
        </header>

        <section className="mb-14 sm:mb-20">
          <Reveal delay={200}>
            <p className="text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300 font-serif mb-6">
              <span className="font-semibold text-black dark:text-white">Licenciado en Economía</span> y <span className="font-semibold text-black dark:text-white">Abogado</span> por la Universidad de Buenos Aires.<br />
              Anteriormente <span className="font-semibold text-black dark:text-white">programador</span> en Mural, Anses, Despegar, Brubank, Avature, Twitter.<br />
              Combinación de herramientas jurídicas, económicas e informáticas.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex flex-wrap gap-2">
              {hats.map(({ icon: Icon, label }) => (
                <span key={label} className="hat inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full border border-accent/30 bg-accent/5 text-accent">
                  <Icon size={14} /> {label}
                </span>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="mb-14 sm:mb-20">
          <Reveal><SectionTitle icon={BookOpen}>Docencia</SectionTitle></Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {teaching.map((t, i) => (
              <Reveal key={t.title} delay={i * 100}>
                <div className="h-full bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 border-l-4 border-l-accent dark:border-l-accent p-5 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                  <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-1">{t.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">{t.where}</p>
                  <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded font-medium">{t.role}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <Reveal><SectionTitle icon={Mic}>Presentaciones Seleccionadas</SectionTitle></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {talks.map((t, i) => (
              <Reveal key={t.href} delay={i * 100}><Card item={t} video /></Reveal>
            ))}
          </div>
        </section>

        <section>
          <Reveal><SectionTitle icon={Sparkles}>Proyectos Destacados</SectionTitle></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {projects.map((p, i) => (
              <Reveal key={p.href} delay={(i % 2) * 100}><Card item={p} /></Reveal>
            ))}
          </div>
        </section>

        <footer className="mt-20 sm:mt-24 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-slate-400 dark:text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Sebastián Ariel Waisbrot · hecho con 🧉 en Buenos Aires</p>
        </footer>

      </main>
    </div>
  );
};

export default Portfolio;
