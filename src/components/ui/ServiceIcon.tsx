import { Layers, Lightbulb, LayoutGrid, Sparkles, PanelsTopLeft, type LucideProps } from 'lucide-react';
import type { Service } from '@/content/services';

const map = { Layers, Lightbulb, LayoutGrid, Sparkles, PanelsTopLeft };

export function ServiceIcon({ name, ...p }: { name: Service['icon'] } & LucideProps) {
  const I = map[name];
  return <I strokeWidth={1.4} aria-hidden {...p} />;
}
