import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Button } from './Button';

const meta = preview.meta({
  component: Button,
  args: { children: 'Envoyer la demande', onClick: fn() },
  // Source Figma : https://www.figma.com/design/4weyQfRzmBvmup0AwFbRRT/Test-DS-x-SB-x-GH?node-id=5-54
});

export const Primary = meta.story({
  args: { variant: 'primary' },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Envoyer la demande' });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

export const Secondary = meta.story({
  args: { variant: 'secondary', children: 'Annuler' },
});

/** RGAA 7.3 et 10.7 : le bouton s'atteint à la tabulation et s'active au clavier. */
export const Clavier = meta.story({
  args: { variant: 'primary' },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Envoyer la demande' });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
});

export const Desactive = meta.story({
  name: 'Désactivé',
  args: { disabled: true },
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole('button', { name: 'Envoyer la demande' });
    await expect(button).toBeDisabled();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
});
