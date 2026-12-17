import type { HTMLAttributes } from 'react';
import './badge.css';

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Ton visuel. Il renforce le libellé, il ne le remplace pas (RGAA 3.1). */
  variant?: 'neutral' | 'success' | 'warning' | 'error';
  /** Statut écrit en toutes lettres, ex. « Validé » ou « Refusé ». */
  children: string;
}

/**
 * Badge de statut : indique l'état d'un élément (dossier, demande, paiement…).
 *
 * Accessibilité (RGAA 4.1.2) :
 * - le statut est toujours écrit en texte, jamais donné par la couleur seule (3.1) :
 *   évitez un libellé vague comme « Statut » ;
 * - texte à 5,9:1 de contraste au minimum, dans toutes les variantes (3.2) ;
 * - taille en rem et retour à la ligne possible : lisible à 200 % et à 320 px (10.4, 10.11) ;
 * - élément non interactif : pas de focus ni d'action. Pour une action, utilisez `Button`.
 */
export function Badge({ variant = 'neutral', className, children, ...rest }: BadgeProps) {
  const classes = ['ds-badge', `ds-badge--${variant}`, className].filter(Boolean).join(' ');
  return (
    <span className={classes} {...rest}>
      {children}
    </span>
  );
}
