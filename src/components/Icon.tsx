import type { LucideIcon } from 'lucide-react';
import {
  Atom, BarChart3, Brain, Building2, Check, CircleCheck, CircleHelp, Cloud, Compass,
  Cpu, Dna, FastForward, FileText, Flame, Globe, House, Landmark, Lightbulb, Lock, MessageCircle,
  Microscope, Minimize2, Monitor, Package, Palette, Puzzle, Recycle, Repeat, Rocket,
  Scale, ScrollText, Search, ShieldCheck, Shuffle, SlidersHorizontal, Sparkles, Sprout, Tag,
  Target, Users, Wrench, Zap
} from 'lucide-react';

// Los textos usan emojis como identificador de icono; aquí se traducen a
// iconos de línea (Lucide) para un aspecto más limpio y homogéneo.
const ICONS: Record<string, LucideIcon> = {
  '🎯': Target, '⚡': Zap, '📊': BarChart3, '🔧': Wrench, '🎨': Palette,
  '✨': Sparkles, '🚀': Rocket, '🌱': Sprout, '💡': Lightbulb, '🏛️': Landmark,
  '🖥️': Monitor, '🏠': House, '🗜️': Minimize2, '♻️': Recycle, '📦': Package,
  '🛡️': ShieldCheck, '⚖️': Scale, '❓': CircleHelp, '🔎': Search, '✅': CircleCheck,
  '📜': ScrollText, '💭': MessageCircle, '🏷️': Tag, '🔁': Repeat, '🧭': Compass,
  '🔐': Lock, '🧠': Brain, '📄': FileText, '☁️': Cloud, '🏢': Building2,
  '🔀': Shuffle, '👥': Users, '🧬': Dna, '🔬': Microscope, '🧮': Cpu, '⏩': FastForward, '🌐': Globe, '⚛️': Atom, '🔥': Flame, '🧩': Puzzle, '🎛️': SlidersHorizontal, '✓': Check
};

const SIZES = {
  sm: { box: 'w-6 h-6', icon: 16 },
  md: { box: 'w-11 h-11', icon: 22 },
  lg: { box: 'w-14 h-14', icon: 28 }
} as const;

interface IconProps {
  /** Emoji que identifica el icono (p. ej. '🧭'). */
  name: string;
  size?: keyof typeof SIZES;
  className?: string;
}

/** Icono de línea en un recuadro suave, en la paleta morada del sitio. */
const Icon = ({ name, size = 'md', className = '' }: IconProps) => {
  const Glyph = ICONS[name];
  const s = SIZES[size];
  if (!Glyph) {
    // Sin equivalente: se muestra el emoji original, para no perder contenido.
    return <span className={className} aria-hidden="true">{name}</span>;
  }
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center flex-shrink-0 rounded-xl border border-purple-400/30 bg-purple-500/10 text-purple-300 ${s.box} ${className}`}
    >
      <Glyph size={s.icon} strokeWidth={1.75} />
    </span>
  );
};

export default Icon;
