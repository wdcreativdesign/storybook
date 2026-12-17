import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{U as t,W as n,n as r,r as i}from"./iframe-C4Hhs1TX.js";import{n as a,t as o}from"./Checkbox-8AZyoA8u.js";var s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{t(),r(),a(),n(),{expect:s,fn:c}=__STORYBOOK_MODULE_TEST__,l=i.meta({component:o,args:{label:`Recevoir la lettre d’information`,onChange:c()}}),u=l.story({name:`Défaut`,play:async({args:e,canvas:t,userEvent:n})=>{let r=t.getByRole(`checkbox`,{name:`Recevoir la lettre d’information`});await n.click(t.getByText(`Recevoir la lettre d’information`)),await s(r).toBeChecked(),await n.keyboard(` `),await s(r).not.toBeChecked(),await s(e.onChange).toHaveBeenCalledTimes(2)}}),d=l.story({name:`Cochée`,args:{defaultChecked:!0},play:async({canvas:e})=>{await s(e.getByRole(`checkbox`)).toBeChecked()}}),f=l.story({name:`Avec aide`,args:{hint:`Un e-mail par mois, désinscription possible à tout moment`},play:async({canvas:e})=>{await s(e.getByRole(`checkbox`)).toHaveAccessibleDescription(/Un e-mail par mois/)}}),p=l.story({args:{label:`J’accepte les conditions générales`,required:!0,error:`cochez cette case pour accepter les conditions générales.`},play:async({canvas:e})=>{let t=e.getByRole(`checkbox`,{name:`J’accepte les conditions générales (obligatoire)`});await s(t).toBeRequired(),await s(t).toHaveAttribute(`aria-invalid`,`true`),await s(t).toHaveAccessibleDescription(/Erreur : cochez cette case/)}}),m=l.story({name:`Désactivée`,args:{disabled:!0},play:async({canvas:e})=>{await s(e.getByRole(`checkbox`)).toBeDisabled()}}),h=l.story({name:`Désactivée et cochée`,args:{disabled:!0,defaultChecked:!0},play:async({canvas:e})=>{await s(e.getByRole(`checkbox`)).toBeDisabled(),await s(e.getByRole(`checkbox`)).toBeChecked()}}),g=[`Defaut`,`Cochee`,`AvecAide`,`Erreur`,`Desactivee`,`DesactiveeCochee`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  name: 'Défaut',
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Recevoir la lettre d’information' });
    await userEvent.click(canvas.getByText('Recevoir la lettre d’information'));
    await expect(checkbox).toBeChecked();
    await userEvent.keyboard(' ');
    await expect(checkbox).not.toBeChecked();
    await expect(args.onChange).toHaveBeenCalledTimes(2);
  },
})`,...u.input.parameters?.docs?.source},description:{story:`RGAA 7.3 : la case se coche au clic sur l'étiquette et avec la touche Espace.`,...u.input.parameters?.docs?.description}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  name: 'Cochée',
  args: { defaultChecked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toBeChecked();
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  name: 'Avec aide',
  args: { hint: 'Un e-mail par mois, désinscription possible à tout moment' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toHaveAccessibleDescription(/Un e-mail par mois/);
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...p.input.parameters?.docs?.source},description:{story:`RGAA 3.1, 11.10 : erreur en texte, annoncée avec la case.`,...p.input.parameters?.docs?.description}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  name: 'Désactivée',
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toBeDisabled();
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  name: 'Désactivée et cochée',
  args: { disabled: true, defaultChecked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toBeDisabled();
    await expect(canvas.getByRole('checkbox')).toBeChecked();
  },
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{f as AvecAide,d as Cochee,u as Defaut,m as Desactivee,h as DesactiveeCochee,p as Erreur,g as __namedExportsOrder};