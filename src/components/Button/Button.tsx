import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './button.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Style visuel, comme la propriété « Variant » du composant Figma. */
  variant?: 'primary' | 'secondary';
  /** Libellé visible. Il doit décrire l'action (RGAA 11.9). */
  children: ReactNode;
}

/**
 * Bouton d'action du design system.
 *
 * [Maquette Figma](https://www.figma.com/design/4weyQfRzmBvmup0AwFbRRT/Test-DS-x-SB-x-GH?node-id=5-54)
 *
 * Accessibilité (RGAA 4.1.2) :
 * - élément `<button>` natif : rôle, clavier (Entrée, Espace) et focus sans code en plus (7.1, 7.3) ;
 * - `type="button"` par défaut, pour ne pas soumettre un formulaire par accident ;
 * - focus visible : contour 3 px de 17,7:1 de contraste (10.7, 3.3) ;
 * - si vous ajoutez un `aria-label`, il doit contenir le libellé visible (11.9).
 */
export function Button({
  variant = 'primary',
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = ['ds-button', `ds-button--${variant}`, className].filter(Boolean).join(' ');
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
