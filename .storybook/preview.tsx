import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../src/tokens/tokens.css';

// RGAA 8.3 : la langue par défaut de la page est le français.
document.documentElement.lang = 'fr';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  // Une page « Docs » générée pour chaque composant (props, stories, description).
  tags: ['autodocs'],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Une violation axe fait échouer le test de la story (et donc la CI).
    a11y: { test: 'error' },
  },
});
