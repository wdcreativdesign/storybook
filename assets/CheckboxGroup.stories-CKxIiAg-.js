import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,H as n,U as r,W as i,n as a,r as o}from"./iframe-C4Hhs1TX.js";import{n as s,t as c}from"./Checkbox-8AZyoA8u.js";function l({legend:e,hint:t,error:n,required:r,className:i,children:a,...o}){let s=(0,u.useId)(),c=t?`${s}-hint`:void 0,l=n?`${s}-error`:void 0;return(0,d.jsxs)(`fieldset`,{...o,className:[`ds-checkbox-group`,i].filter(Boolean).join(` `),"aria-describedby":[c,l].filter(Boolean).join(` `)||void 0,children:[(0,d.jsxs)(`legend`,{className:`ds-checkbox-group__legend`,children:[e,r&&` (obligatoire)`]}),t&&(0,d.jsx)(`p`,{className:`ds-checkbox-group__hint`,id:c,children:t}),a,n&&(0,d.jsxs)(`p`,{className:`ds-checkbox__error`,id:l,children:[(0,d.jsx)(`span`,{className:`ds-checkbox__error-icon`,"aria-hidden":`true`,children:`!`}),(0,d.jsxs)(`span`,{children:[`Erreur : `,n]})]})]})}var u,d;function f(){return(f=e((()=>{u=n(),d=t()})))()}var p,m,h,g,_,v;function y(){return(y=e((()=>{r(),a(),s(),f(),p=t(),i(),{expect:m}=__STORYBOOK_MODULE_TEST__,h=o.meta({component:l,args:{legend:`Comment souhaitez-vous être contacté ?`,hint:`Plusieurs réponses possibles`,children:(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(c,{label:`E-mail`,name:`contact`,value:`email`}),(0,p.jsx)(c,{label:`Téléphone`,name:`contact`,value:`telephone`}),(0,p.jsx)(c,{label:`Courrier`,name:`contact`,value:`courrier`})]})}}),g=h.story({name:`Défaut`,play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`group`,{name:`Comment souhaitez-vous être contacté ?`});await m(n).toHaveAccessibleDescription(`Plusieurs réponses possibles`),await t.tab(),await t.keyboard(` `),await t.tab(),await t.keyboard(` `),await m(e.getByLabelText(`E-mail`)).toBeChecked(),await m(e.getByLabelText(`Téléphone`)).toBeChecked(),await m(e.getByLabelText(`Courrier`)).not.toBeChecked()}}),_=h.story({args:{required:!0,error:`cochez au moins un moyen de contact.`},play:async({canvas:e})=>{let t=e.getByRole(`group`,{name:/\(obligatoire\)$/});await m(t).toHaveAccessibleDescription(/Erreur : cochez au moins un moyen de contact/)}}),v=[`Defaut`,`Erreur`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...g.input.parameters?.docs?.source},description:{story:`RGAA 11.5, 11.6 : les cases sont regroupées sous une légende ; on peut en cocher plusieurs au clavier.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true, error: 'cochez au moins un moyen de contact.' },
  play: async ({ canvas }) => {
    const groupe = canvas.getByRole('group', { name: /\\(obligatoire\\)$/ });
    await expect(groupe).toHaveAccessibleDescription(/Erreur : cochez au moins un moyen de contact/);
  },
})`,..._.input.parameters?.docs?.source},description:{story:`RGAA 11.10, 11.11 : l'erreur est liée au groupe et dit comment corriger.`,..._.input.parameters?.docs?.description}}}})))()}y();export{g as Defaut,_ as Erreur,v as __namedExportsOrder};