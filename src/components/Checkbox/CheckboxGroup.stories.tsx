import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Checkbox } from './Checkbox';
import { CheckboxGroup } from './CheckboxGroup';

const meta = preview.meta({
  component: CheckboxGroup,
  args: {
    legend: 'Comment souhaitez-vous être contacté ?',
    hint: 'Plusieurs réponses possibles',
    children: (
      <>
        <Checkbox label="E-mail" name="contact" value="email" />
        <Checkbox label="Téléphone" name="contact" value="telephone" />
        <Checkbox label="Courrier" name="contact" value="courrier" />
      </>
    ),
  },
});

/** RGAA 11.5, 11.6 : les cases sont regroupées sous une légende ; on peut en cocher plusieurs au clavier. */
export const Defaut = meta.story({
  name: 'Défaut',
  play: async ({ canvas, userEvent }) => {
    const groupe = canvas.getByRole('group', { name: 'Comment souhaitez-vous être contacté ?' });
    await expect(groupe).toHaveAccessibleDescription('Plusieurs réponses possibles');
    await userEvent.tab();
    await userEvent.keyboard(' ');
    await userEvent.tab();
    await userEvent.keyboard(' ');
    await expect(canvas.getByLabelText('E-mail')).toBeChecked();
    await expect(canvas.getByLabelText('Téléphone')).toBeChecked();
    await expect(canvas.getByLabelText('Courrier')).not.toBeChecked();
  },
});

/** RGAA 11.10, 11.11 : l'erreur est liée au groupe et dit comment corriger. */
export const Erreur = meta.story({
  args: { required: true, error: 'cochez au moins un moyen de contact.' },
  play: async ({ canvas }) => {
    const groupe = canvas.getByRole('group', { name: /\(obligatoire\)$/ });
    await expect(groupe).toHaveAccessibleDescription(/Erreur : cochez au moins un moyen de contact/);
  },
});
