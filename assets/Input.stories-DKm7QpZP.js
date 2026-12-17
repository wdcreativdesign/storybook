import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,H as n,U as r,W as i,n as a,r as o}from"./iframe-C4Hhs1TX.js";function s({label:e,hint:t,error:n,id:r,required:i,className:a,...o}){let s=(0,c.useId)(),u=r??s,d=t?`${u}-hint`:void 0,f=n?`${u}-error`:void 0,p=[d,f].filter(Boolean).join(` `)||void 0;return(0,l.jsxs)(`div`,{className:[`ds-input`,n&&`ds-input--error`,a].filter(Boolean).join(` `),children:[(0,l.jsxs)(`label`,{className:`ds-input__label`,htmlFor:u,children:[e,i&&(0,l.jsx)(`span`,{className:`ds-input__required`,children:` (obligatoire)`})]}),t&&(0,l.jsx)(`p`,{className:`ds-input__hint`,id:d,children:t}),(0,l.jsx)(`input`,{id:u,className:`ds-input__field`,required:i,"aria-invalid":n?!0:void 0,"aria-describedby":p,...o}),n&&(0,l.jsxs)(`p`,{className:`ds-input__error`,id:f,children:[(0,l.jsx)(`span`,{className:`ds-input__error-icon`,"aria-hidden":`true`,children:`!`}),(0,l.jsxs)(`span`,{children:[`Erreur : `,n]})]})]})}var c,l;function u(){return(u=e((()=>{c=n(),l=t()})))()}var d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),a(),u(),i(),{expect:d}=__STORYBOOK_MODULE_TEST__,f=o.meta({component:s,args:{label:`Nom complet`,hint:`Tel qu’indiqué sur votre pièce d’identité`,autoComplete:`name`}}),p=f.story({name:`Défaut`,play:async({canvas:e,userEvent:t})=>{let n=e.getByLabelText(`Nom complet`);await d(n).toHaveAccessibleDescription(`Tel qu’indiqué sur votre pièce d’identité`),await t.tab(),await d(n).toHaveFocus(),await t.keyboard(`Marie Dupont`),await d(n).toHaveValue(`Marie Dupont`)}}),m=f.story({args:{required:!0},play:async({canvas:e})=>{let t=e.getByLabelText(`Nom complet (obligatoire)`);await d(t).toBeRequired()}}),h=f.story({name:`Erreur`,args:{required:!0,error:`saisissez votre nom complet, par exemple « Marie Dupont ».`},play:async({canvas:e})=>{let t=e.getByLabelText(`Nom complet (obligatoire)`);await d(t).toHaveAttribute(`aria-invalid`,`true`),await d(t).toHaveAccessibleDescription(/Erreur : saisissez votre nom complet/)}}),g=f.story({name:`Désactivé`,args:{disabled:!0,defaultValue:`Marie Dupont`},play:async({canvas:e})=>{await d(e.getByLabelText(`Nom complet`)).toBeDisabled()}}),_=[`Defaut`,`Obligatoire`,`ErreurState`,`Desactive`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  name: 'Défaut',
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Nom complet');
    await expect(input).toHaveAccessibleDescription('Tel qu’indiqué sur votre pièce d’identité');
    await userEvent.tab();
    await expect(input).toHaveFocus();
    await userEvent.keyboard('Marie Dupont');
    await expect(input).toHaveValue('Marie Dupont');
  },
})`,...p.input.parameters?.docs?.source},description:{story:`RGAA 11.1 : le champ est trouvé par son étiquette ; l'aide est lue avec lui.`,...p.input.parameters?.docs?.description}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText('Nom complet (obligatoire)');
    await expect(input).toBeRequired();
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  name: 'Erreur',
  args: { required: true, error: 'saisissez votre nom complet, par exemple « Marie Dupont ».' },
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText('Nom complet (obligatoire)');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription(/Erreur : saisissez votre nom complet/);
  },
})`,...h.input.parameters?.docs?.source},description:{story:`RGAA 3.1, 11.10, 11.11 : erreur en texte, annoncée avec le champ, avec une suggestion.`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  name: 'Désactivé',
  args: { disabled: true, defaultValue: 'Marie Dupont' },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Nom complet')).toBeDisabled();
  },
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{p as Defaut,g as Desactive,h as ErreurState,m as Obligatoire,_ as __namedExportsOrder};