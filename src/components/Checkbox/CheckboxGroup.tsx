import { useId, type FieldsetHTMLAttributes, type ReactNode } from 'react';
import './checkbox.css';

export interface CheckboxGroupProps extends FieldsetHTMLAttributes<HTMLFieldSetElement> {
  /** Légende du groupe : la question à laquelle répondent les cases (RGAA 11.6, 11.7). */
  legend: string;
  /** Aide commune à toutes les cases. */
  hint?: string;
  /** Message d'erreur du groupe. Il doit dire comment corriger (RGAA 11.10, 11.11). */
  error?: string;
  /** Ajoute « (obligatoire) » à la légende. La vérification reste à faire dans le formulaire. */
  required?: boolean;
  /** Les composants `Checkbox` du groupe. */
  children: ReactNode;
}

/**
 * Groupe de cases à cocher qui répondent à une même question.
 *
 * Accessibilité (RGAA 4.1.2) :
 * - `<fieldset>` et `<legend>` natifs : le lecteur d'écran annonce la question avec les cases (11.5, 11.6) ;
 * - aide et erreur reliées au groupe par `aria-describedby` (11.10) ;
 * - ne mettez pas `required` sur chaque `Checkbox` : il obligerait à toutes les cocher.
 */
export function CheckboxGroup({
  legend,
  hint,
  error,
  required,
  className,
  children,
  ...rest
}: CheckboxGroupProps) {
  const groupId = useId();
  const hintId = hint ? `${groupId}-hint` : undefined;
  const errorId = error ? `${groupId}-error` : undefined;

  return (
    <fieldset
      {...rest}
      className={['ds-checkbox-group', className].filter(Boolean).join(' ')}
      aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
    >
      <legend className="ds-checkbox-group__legend">
        {legend}
        {required && ' (obligatoire)'}
      </legend>
      {hint && (
        <p className="ds-checkbox-group__hint" id={hintId}>
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p className="ds-checkbox__error" id={errorId}>
          <span className="ds-checkbox__error-icon" aria-hidden="true">
            !
          </span>
          <span>Erreur : {error}</span>
        </p>
      )}
    </fieldset>
  );
}
