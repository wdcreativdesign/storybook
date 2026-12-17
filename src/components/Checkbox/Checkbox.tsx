import { useId, type InputHTMLAttributes } from 'react';
import './checkbox.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Étiquette visible, affichée à droite de la case (RGAA 11.1, 11.4). */
  label: string;
  /** Aide liée à la case par `aria-describedby`. */
  hint?: string;
  /** Message d'erreur. Il doit dire comment corriger (RGAA 11.10, 11.11). */
  error?: string;
  /** Identifiant de la case ; généré automatiquement si absent. */
  id?: string;
}

/**
 * Case à cocher du design system. Pour plusieurs cases liées, utilisez `CheckboxGroup`.
 *
 * Accessibilité (RGAA 4.1.2) :
 * - `<input type="checkbox">` natif : rôle, état coché et touche Espace sans code en plus (7.1, 7.3) ;
 * - `<label for>` visible, à droite de la case et cliquable (11.1, 11.4) ;
 * - état coché donné par une coche, pas seulement par la couleur (3.1) ;
 * - aide et erreur reliées par `aria-describedby`, erreur signalée par `aria-invalid` (11.10) ;
 * - « (obligatoire) » écrit dans l'étiquette quand `required` (11.10) ;
 * - focus visible : contour de 3 px (10.7).
 */
export function Checkbox({ label, hint, error, id, required, className, ...rest }: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className={['ds-checkbox', error && 'ds-checkbox--error', className].filter(Boolean).join(' ')}>
      <div className="ds-checkbox__row">
        <input
          {...rest}
          type="checkbox"
          id={inputId}
          className="ds-checkbox__input"
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
        />
        <label className="ds-checkbox__label" htmlFor={inputId}>
          {label}
          {required && ' (obligatoire)'}
        </label>
      </div>
      {hint && (
        <p className="ds-checkbox__hint" id={hintId}>
          {hint}
        </p>
      )}
      {error && (
        <p className="ds-checkbox__error" id={errorId}>
          <span className="ds-checkbox__error-icon" aria-hidden="true">
            !
          </span>
          <span>Erreur : {error}</span>
        </p>
      )}
    </div>
  );
}
