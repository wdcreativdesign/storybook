import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Checkbox } from './Checkbox';

const meta = preview.meta({
  component: Checkbox,
  args: { label: 'Recevoir la lettre d’information', onChange: fn() },
});

/** RGAA 7.3 : la case se coche au clic sur l'étiquette et avec la touche Espace. */
export const Defaut = meta.story({
  name: 'Défaut',
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Recevoir la lettre d’information' });
    await userEvent.click(canvas.getByText('Recevoir la lettre d’information'));
    await expect(checkbox).toBeChecked();
    await userEvent.keyboard(' ');
    await expect(checkbox).not.toBeChecked();
    await expect(args.onChange).toHaveBeenCalledTimes(2);
  },
});

export const Cochee = meta.story({
  name: 'Cochée',
  args: { defaultChecked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toBeChecked();
  },
});

export const AvecAide = meta.story({
  name: 'Avec aide',
  args: { hint: 'Un e-mail par mois, désinscription possible à tout moment' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toHaveAccessibleDescription(/Un e-mail par mois/);
  },
});

/** RGAA 3.1, 11.10 : erreur en texte, annoncée avec la case. */
export const Erreur = meta.story({
  args: {
    label: 'J’accepte les conditions générales',
    required: true,
    error: 'cochez cette case pour accepter les conditions générales.',
  },
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole('checkbox', {
      name: 'J’accepte les conditions générales (obligatoire)',
    });
    await expect(checkbox).toBeRequired();
    await expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    await expect(checkbox).toHaveAccessibleDescription(/Erreur : cochez cette case/);
  },
});

export const Desactivee = meta.story({
  name: 'Désactivée',
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toBeDisabled();
  },
});

export const DesactiveeCochee = meta.story({
  name: 'Désactivée et cochée',
  args: { disabled: true, defaultChecked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toBeDisabled();
    await expect(canvas.getByRole('checkbox')).toBeChecked();
  },
});
