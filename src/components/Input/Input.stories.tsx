import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Input } from './Input';

// Source Figma : https://www.figma.com/design/4weyQfRzmBvmup0AwFbRRT/Test-DS-x-SB-x-GH?node-id=6-31
const meta = preview.meta({
  component: Input,
  args: {
    label: 'Nom complet',
    hint: 'Tel qu’indiqué sur votre pièce d’identité',
    autoComplete: 'name',
  },
});

/** RGAA 11.1 : le champ est trouvé par son étiquette ; l'aide est lue avec lui. */
export const Defaut = meta.story({
  name: 'Défaut',
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Nom complet');
    await expect(input).toHaveAccessibleDescription('Tel qu’indiqué sur votre pièce d’identité');
    await userEvent.tab();
    await expect(input).toHaveFocus();
    await userEvent.keyboard('Marie Dupont');
    await expect(input).toHaveValue('Marie Dupont');
  },
});

export const Obligatoire = meta.story({
  args: { required: true },
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText('Nom complet (obligatoire)');
    await expect(input).toBeRequired();
  },
});

/** RGAA 3.1, 11.10, 11.11 : erreur en texte, annoncée avec le champ, avec une suggestion. */
export const ErreurState = meta.story({
  name: 'Erreur',
  args: { required: true, error: 'saisissez votre nom complet, par exemple « Marie Dupont ».' },
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText('Nom complet (obligatoire)');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription(/Erreur : saisissez votre nom complet/);
  },
});

export const Desactive = meta.story({
  name: 'Désactivé',
  args: { disabled: true, defaultValue: 'Marie Dupont' },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Nom complet')).toBeDisabled();
  },
});
