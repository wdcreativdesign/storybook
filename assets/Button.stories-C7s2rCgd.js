import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,U as n,W as r,n as i,r as a}from"./iframe-Cq8Wvw8W.js";function o({variant:e=`primary`,type:t=`button`,className:n,children:r,...i}){let a=[`ds-button`,`ds-button--${e}`,n].filter(Boolean).join(` `);return(0,s.jsx)(`button`,{type:t,className:a,...i,children:r})}var s;function c(){return(c=e((()=>{s=t()})))()}var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),c(),r(),{expect:l,fn:u}=__STORYBOOK_MODULE_TEST__,d=a.meta({component:o,args:{children:`Envoyer la demande`,onClick:u()}}),f=d.story({args:{variant:`primary`},play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Envoyer la demande`});await t.click(r),await l(n.onClick).toHaveBeenCalledOnce()}}),p=d.story({args:{variant:`secondary`,children:`Annuler`}}),m=d.story({args:{variant:`primary`},play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Envoyer la demande`});await t.tab(),await l(r).toHaveFocus(),await t.keyboard(`{Enter}`),await t.keyboard(` `),await l(n.onClick).toHaveBeenCalledTimes(2)}}),h=d.story({name:`Désactivé`,args:{disabled:!0},play:async({canvas:e,args:t})=>{let n=e.getByRole(`button`,{name:`Envoyer la demande`});await l(n).toBeDisabled(),await l(t.onClick).not.toHaveBeenCalled()}}),g=[`Primary`,`Secondary`,`Clavier`,`Desactive`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { variant: 'primary' },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Envoyer la demande' });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { variant: 'secondary', children: 'Annuler' },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { variant: 'primary' },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Envoyer la demande' });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
})`,...m.input.parameters?.docs?.source},description:{story:`RGAA 7.3 et 10.7 : le bouton s'atteint à la tabulation et s'active au clavier.`,...m.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  name: 'Désactivé',
  args: { disabled: true },
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole('button', { name: 'Envoyer la demande' });
    await expect(button).toBeDisabled();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{m as Clavier,h as Desactive,f as Primary,p as Secondary,g as __namedExportsOrder};