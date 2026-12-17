import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Badge } from './Badge';

const meta = preview.meta({
  component: Badge,
  args: { children: 'Brouillon' },
});

export const Neutre = meta.story({
  args: { variant: 'neutral' },
});

export const Succes = meta.story({
  name: 'Succès',
  args: { variant: 'success', children: 'Validé' },
});

export const Attention = meta.story({
  args: { variant: 'warning', children: 'En attente' },
});

export const Erreur = meta.story({
  args: { variant: 'error', children: 'Refusé' },
});

/** RGAA 10.11 : dans un espace étroit, le libellé passe à la ligne sans déborder. */
export const LibelleLong = meta.story({
  name: 'Libellé long',
  args: { variant: 'warning', children: 'En attente de pièces justificatives complémentaires' },
  decorators: [
    (Story) => (
      <div style={{ width: '10rem' }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const badge = canvas.getByText(/En attente de pièces/);
    const conteneur = badge.parentElement as HTMLElement;
    await expect(badge.offsetWidth).toBeLessThanOrEqual(conteneur.clientWidth);
    await expect(badge.scrollWidth).toBeLessThanOrEqual(badge.offsetWidth);
  },
});
