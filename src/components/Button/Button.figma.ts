// url=https://www.figma.com/design/4weyQfRzmBvmup0AwFbRRT/Test-DS-x-SB-x-GH?node-id=5-54
// source=src/components/Button/Button.tsx
// component=Button
// Gabarit Code Connect : ce que Figma (mode Dev) affiche comme code pour une instance de Button.
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const variant = instance.getEnum('Variant', {
  Primary: 'primary',
  Secondary: 'secondary',
})
// Hover et Focus sont des états du navigateur, pas des props : seul Disabled a un équivalent.
const disabled = instance.getEnum('State', {
  Default: false,
  Hover: false,
  Focus: false,
  Disabled: true,
})

export default {
  example: figma.code`<Button variant="${variant}"${disabled ? ' disabled' : ''}>
  ${label}
</Button>`,
  imports: ['import { Button } from "./components/Button/Button"'],
  id: 'button',
  metadata: { nestable: true },
}
