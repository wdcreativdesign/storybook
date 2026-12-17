# Storybook — Test DS

Design system de test pour apprendre le circuit **Figma → GitHub → Storybook → Notion**.
Tous les composants visent la conformité RGAA 4.1.2.

## Lancer en local

```bash
npm install
npm run storybook
```

## Tester (stories + accessibilité axe)

```bash
npx vitest --project=storybook
```

## Synchro Notion ↔ GitHub

| Sens | Déclencheur | Effet |
|---|---|---|
| Notion → GitHub | Fiche passée à **À faire** | Une issue GitHub est créée avec ses critères RGAA (déduits automatiquement si la colonne est vide), son lien revient dans la fiche |
| Notion → GitHub | Fiche passée à **Abandonné** | L'issue est fermée |
| GitHub → Notion | Issue ouverte, modifiée, assignée, fermée | La fiche est créée ou mise à jour (lien Figma repris du texte de l'issue) |
| GitHub → Notion | PR avec `Closes #12` | La fiche #12 passe **En revue**, puis **Terminé** à la fusion |

Le sens Notion → GitHub est prévu toutes les 10 minutes, mais GitHub peut attendre plusieurs heures ; pour forcer : onglet **Actions** > *Synchro Notion* > **Run workflow**.

Configuration (une fois) :
1. Notion : créer une intégration interne sur notion.so/profile/integrations, copier son jeton.
2. Notion : sur la page qui accueillera la base, menu `•••` > **Connexions** > ajouter l'intégration.
3. GitHub : `gh secret set NOTION_TOKEN` (colle le jeton quand on te le demande).
4. GitHub : `gh variable set NOTION_PARENT_PAGE --body "Design System"` (titre exact ou id de la page).
La base « Tickets Design System » se crée toute seule au premier passage.

## Réalisation automatique des tickets

Quand une fiche passe à **À faire**, Claude reçoit l'issue, écrit le composant et ses stories, lance les tests
et ouvre une PR (`.github/workflows/claude-ticket.yml`). La fiche passe à **En cours**, puis **En revue**.
La relecture, le test au lecteur d'écran et la fusion restent humains.

- Donner une précision sur une issue : commenter « @claude … ».
- Demander une modification sur une PR : commenter « @claude … » dans la PR.

Seuls les commentaires du propriétaire du dépôt sont pris en compte.

Configuration (une fois) :
1. Installer l'application GitHub Claude sur ce dépôt uniquement : https://github.com/apps/claude
2. Créer un jeton lié à l'abonnement Claude : `claude setup-token`
3. L'enregistrer : `gh secret set CLAUDE_CODE_OAUTH_TOKEN` (coller le jeton quand on le demande).

Pour tout arrêter : `gh secret delete CLAUDE_CODE_OAUTH_TOKEN`. Les issues continuent d'être créées, sans Claude.
