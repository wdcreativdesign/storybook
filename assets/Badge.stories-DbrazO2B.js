import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,U as n,W as r,n as i,r as a}from"./iframe-Cq8Wvw8W.js";function o({variant:e=`neutral`,className:t,children:n,...r}){let i=[`ds-badge`,`ds-badge--${e}`,t].filter(Boolean).join(` `);return(0,s.jsx)(`span`,{className:i,...r,children:n})}var s;function c(){return(c=e((()=>{s=t()})))()}var l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i(),c(),l=t(),r(),{expect:u}=__STORYBOOK_MODULE_TEST__,d=a.meta({component:o,args:{children:`Brouillon`}}),f=d.story({args:{variant:`neutral`}}),p=d.story({name:`Succès`,args:{variant:`success`,children:`Validé`}}),m=d.story({args:{variant:`warning`,children:`En attente`}}),h=d.story({args:{variant:`error`,children:`Refusé`}}),g=d.story({name:`Libellé long`,args:{variant:`warning`,children:`En attente de pièces justificatives complémentaires`},decorators:[e=>(0,l.jsx)(`div`,{style:{width:`10rem`},children:(0,l.jsx)(e,{})})],play:async({canvas:e})=>{let t=e.getByText(/En attente de pièces/),n=t.parentElement;await u(t.offsetWidth).toBeLessThanOrEqual(n.clientWidth),await u(t.scrollWidth).toBeLessThanOrEqual(t.offsetWidth)}}),_=[`Neutre`,`Succes`,`Attention`,`Erreur`,`LibelleLong`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { variant: 'neutral' },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  name: 'Succès',
  args: { variant: 'success', children: 'Validé' },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { variant: 'warning', children: 'En attente' },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { variant: 'error', children: 'Refusé' },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...g.input.parameters?.docs?.source},description:{story:`RGAA 10.11 : dans un espace étroit, le libellé passe à la ligne sans déborder.`,...g.input.parameters?.docs?.description}}}})))()}v();export{m as Attention,h as Erreur,g as LibelleLong,f as Neutre,p as Succes,_ as __namedExportsOrder};