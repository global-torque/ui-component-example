import type { BadgeVariants } from '@/components/ui/badge';

import type { Tone } from '../models';

export function toneBadgeVariant(tone: Tone): BadgeVariants['variant'] {
  if (tone === 'critical') {
    return 'destructive';
  }

  if (tone === 'neutral') {
    return 'outline';
  }

  if (tone === 'positive') {
    return 'default';
  }

  return 'secondary';
}
