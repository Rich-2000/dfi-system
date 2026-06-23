import { HardHat, Cog, LineChart, Gavel, PieChart, Users } from 'lucide-react';
import type { Directorate } from '../data/directorates';

export const directorateIcons: Record<Directorate['icon'], typeof HardHat> = {
  ops: HardHat,
  tech: Cog,
  policy: LineChart,
  legal: Gavel,
  finance: PieChart,
  hr: Users,
};
