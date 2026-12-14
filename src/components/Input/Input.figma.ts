// url=https://www.figma.com/design/4weyQfRzmBvmup0AwFbRRT/Test-DS-x-SB-x-GH?node-id=6-31
// source=src/components/Input/Input.tsx
// component=Input
// Gabarit Code Connect : ce que Figma (mode Dev) affiche comme code pour une instance d'Input.
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const hint = instance.getString('Hint')
const state = instance.getEnum('State', {
  Default: 'default',
  Focus: 'default',
  Error: 'error',
  Disabled: 'disabled',
})
// Le composant ajoute lui-même « Erreur : » devant le message.
const errorLayer = state === 'error' ? instance.findText('Error text') : null
const error =
  errorLayer && errorLayer.type === 'TEXT' ? errorLayer.textContent.replace(/^Erreur\s*:\s*/, '') : ''

export default {
  example: figma.code`<Input
  label="${label}"
  hint="${hint}"${error ? figma.code`
  error="${error}"` : ''}${state === 'disabled' ? '\n  disabled' : ''}
  /* RGAA 11.13 : ajouter autoComplete selon la finalité (name, email, tel…) */
/>`,
  imports: ['import { Input } from "./components/Input/Input"'],
  id: 'input',
  metadata: { nestable: true },
}
