// Déduit les critères RGAA 4.1.2 à vérifier à partir du nom et de la description d'une demande.
// Source : table « Composants -> critères » du skill RGAA, intitulés abrégés du référentiel (DINUM).

export const INTITULES = {
  '1.1': 'Image porteuse d’information avec alternative textuelle',
  '1.2': 'Image de décoration ignorée par les technologies d’assistance',
  '3.1': 'Information pas donnée uniquement par la couleur',
  '3.2': 'Contraste du texte suffisant (4,5:1 ou 3:1 en grand)',
  '3.3': 'Contraste des composants d’interface (3:1)',
  '5.6': 'En-têtes de lignes et de colonnes déclarés',
  '6.1': 'Lien explicite',
  '7.1': 'Compatible avec les technologies d’assistance (rôle, nom, état)',
  '7.3': 'Contrôlable au clavier et à la souris',
  '7.5': 'Messages de statut restitués',
  '9.2': 'Structure du document cohérente',
  '10.4': 'Texte lisible à 200 %',
  '10.6': 'Lien visible par rapport au texte',
  '10.7': 'Focus visible',
  '10.8': 'Contenus cachés ignorés par les technologies d’assistance',
  '10.11': 'Affichage sans défilement horizontal à 320 px',
  '10.13': 'Contenus au survol ou au focus contrôlables',
  '11.1': 'Champ avec étiquette',
  '11.2': 'Étiquette pertinente',
  '11.4': 'Étiquette et champ accolés',
  '11.5': 'Champs de même nature regroupés',
  '11.6': 'Regroupement avec légende',
  '11.9': 'Intitulé de bouton pertinent',
  '11.10': 'Contrôle de saisie pertinent (erreurs, format attendu)',
  '11.11': 'Suggestions pour corriger les erreurs',
  '11.13': 'Finalité du champ déductible (autocomplete)',
  '12.6': 'Zones de regroupement identifiables',
  '12.8': 'Ordre de tabulation cohérent',
  '12.9': 'Pas de piège au clavier',
  '12.11': 'Contenus additionnels atteignables au clavier',
  '13.1': 'Limite de temps contrôlable',
  '13.8': 'Contenu en mouvement contrôlable',
};

// Critères communs à tout composant interactif.
const BASE = ['3.2', '3.3', '7.1', '7.3', '10.4', '10.7', '10.11'];

const REGLES = [
  [/input|champ|saisie|text ?field|formulaire|form\b|search|recherche/i, ['11.1', '11.2', '11.4', '11.10', '11.11', '11.13', '3.1']],
  [/case à cocher|checkbox|radio|switch|toggle|interrupteur/i, ['11.1', '11.5', '11.6', '3.1']],
  [/select|liste déroulante|dropdown|combobox|autocompl/i, ['11.1', '11.2', '12.11']],
  [/bouton|button|cta/i, ['11.9']],
  [/lien|link/i, ['6.1', '10.6']],
  [/modale|modal|dialog|drawer|panneau|bottom sheet/i, ['10.8', '12.8', '12.9']],
  [/accord[ée]on|onglet|tab|menu|disclosure/i, ['10.8', '12.11']],
  [/tooltip|infobulle|popover/i, ['10.13', '12.11']],
  [/toast|snackbar|alerte|alert|notification|chargement|loader|spinner/i, ['7.5', '13.1', '3.1']],
  [/carrousel|carousel|slider|animation/i, ['13.8', '12.11']],
  [/badge|pastille/i, ['3.1']],
  [/image|icône|icon|illustration|avatar|logo/i, ['1.1', '1.2']],
  [/tableau|table|grille de données|data ?grid/i, ['5.6']],
  [/header|en-tête|footer|pied de page|navigation|nav\b|fil d'ariane|breadcrumb/i, ['12.6', '9.2', '6.1']],
];

const tri = (a, b) => a.split('.').map(Number).reduce((d, n, i) => d || n - Number(b.split('.')[i]), 0);

/** Renvoie la liste triée des numéros de critères pour une demande. */
export function criteresPour(texte) {
  const set = new Set(BASE);
  for (const [motif, criteres] of REGLES) if (motif.test(texte)) criteres.forEach((c) => set.add(c));
  return [...set].sort(tri);
}

/** Liste Markdown à cocher, pour le corps d'une issue. */
export function checklist(criteres) {
  return criteres.map((c) => `- [ ] **${c}** ${INTITULES[c] ?? ''}`).join('\n');
}
