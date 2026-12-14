import { useId, type InputHTMLAttributes } from 'react';
import './input.css';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  /** Étiquette visible, toujours affichée au-dessus du champ (RGAA 11.1, 11.4). */
  label: string;
  /** Aide ou format attendu, lié au champ par `aria-describedby` (RGAA 11.10). */
  hint?: string;
  /**
   * Message d'erreur. Il doit dire comment corriger, par exemple
   * « Saisissez votre nom complet, par exemple Marie Dupont » (RGAA 11.11).
   */
  error?: string;
  /** Identifiant du champ ; généré automatiquement si absent. */
  id?: string;
}

/**
 * Champ de saisie du design system.
 *
 * [Maquette Figma](https://www.figma.com/design/4weyQfRzmBvmup0AwFbRRT/Test-DS-x-SB-x-GH?node-id=6-31)
 *
 * Accessibilité (RGAA 4.1.2) :
 * - `<label for>` visible et accolé au champ (11.1, 11.2, 11.4) ; un placeholder ne le remplace jamais ;
 * - aide et erreur reliées par `aria-describedby`, lues par le lecteur d'écran à l'arrivée sur le champ ;
 * - erreur signalée par `aria-invalid`, par le préfixe « Erreur : » et une icône, pas seulement par le rouge (3.1, 11.10) ;
 * - « (obligatoire) » écrit dans l'étiquette quand `required` (11.10) ;
 * - passez `autoComplete` selon la finalité du champ, ex. `name`, `email` (11.13).
 */
export function Input({ label, hint, error, id, required, className, ...rest }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={['ds-input', error && 'ds-input--error', className].filter(Boolean).join(' ')}>
      <label className="ds-input__label" htmlFor={inputId}>
        {label}
        {required && <span className="ds-input__required"> (obligatoire)</span>}
      </label>
      {hint && (
        <p className="ds-input__hint" id={hintId}>
          {hint}
        </p>
      )}
      <input
        id={inputId}
        className="ds-input__field"
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {error && (
        <p className="ds-input__error" id={errorId}>
          <span className="ds-input__error-icon" aria-hidden="true">
            !
          </span>
          <span>Erreur : {error}</span>
        </p>
      )}
    </div>
  );
}
