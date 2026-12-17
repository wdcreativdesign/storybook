// Synchronisation Notion <-> GitHub, lancée par .github/workflows/notion-sync.yml.
//
//   node scripts/notion/sync.mjs github-to-notion   (événement issue ou pull request)
//   node scripts/notion/sync.mjs notion-to-github   (toutes les 10 min, ou à la demande)
//
// Variables d'environnement :
//   NOTION_TOKEN           secret de l'intégration Notion
//   NOTION_PARENT_PAGE     page Notion partagée avec la connexion (son id ou son titre exact) ;
//                          la base y est créée si besoin
//   CLAUDE_ACTIF           « true » si Claude doit réaliser les nouveaux tickets
//   GITHUB_TOKEN, GITHUB_REPOSITORY, GITHUB_EVENT_NAME, GITHUB_EVENT_PATH  (fournis par Actions)

import { readFileSync } from 'node:fs';
import { checklist, criteresPour } from './rgaa.mjs';

const DB_TITLE = 'Tickets Design System';
const STATUTS = ['Nouvelle demande', 'À faire', 'En cours', 'En revue', 'Terminé', 'Abandonné'];
const TYPES = ['Composant', 'Bug', 'Amélioration', 'Documentation'];

const { NOTION_TOKEN, NOTION_PARENT_PAGE, GITHUB_TOKEN, GITHUB_REPOSITORY } = process.env;
if (!NOTION_TOKEN || !NOTION_PARENT_PAGE) {
  console.log('NOTION_TOKEN ou NOTION_PARENT_PAGE absent : synchro Notion ignorée.');
  process.exit(0);
}

async function call(base, headers, path, method = 'GET', body) {
  const res = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}
const notion = (path, method, body) =>
  call('https://api.notion.com/v1', { Authorization: `Bearer ${NOTION_TOKEN}`, 'Notion-Version': '2022-06-28' }, path, method, body);
const github = (path, method, body) =>
  call(`https://api.github.com/repos/${GITHUB_REPOSITORY}`, { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: 'application/vnd.github+json' }, path, method, body);

const text = (s) => [{ type: 'text', text: { content: String(s ?? '').slice(0, 2000) } }];
const plain = (prop) => (prop?.rich_text ?? prop?.title ?? []).map((t) => t.plain_text).join('');
// Critères saisis dans la fiche, ou déduits automatiquement du nom, du type et de la description.
const criteresDe = (p) => {
  const saisis = plain(p['Critères RGAA']).match(/\d+\.\d+/g);
  return saisis ?? criteresPour([plain(p.Nom), p.Type?.select?.name, plain(p.Description)].join(' '));
};
const figmaUrl = (s) => (s ?? '').match(/https:\/\/(?:www\.)?figma\.com\/[^\s)>\]]+/)?.[0];
const options = (names) => ({ options: names.map((name) => ({ name })) });

// Accepte un id de page (32 caractères hexadécimaux) ou le titre exact de la page.
async function getParentPageId() {
  const id = NOTION_PARENT_PAGE.replace(/-/g, '').match(/[0-9a-f]{32}$/i);
  if (id) return id[0];
  const found = await notion('/search', 'POST', { query: NOTION_PARENT_PAGE, filter: { property: 'object', value: 'page' } });
  const page = found.results.find(
    (p) => Object.values(p.properties).find((x) => x.type === 'title')?.title.map((t) => t.plain_text).join('') === NOTION_PARENT_PAGE,
  );
  if (!page) throw new Error(`Page « ${NOTION_PARENT_PAGE} » introuvable : est-elle partagée avec la connexion ?`);
  return page.id.replace(/-/g, '');
}

// Trouve la base « Tickets Design System » sous la page parente, ou la crée.
async function getDatabaseId() {
  const parent = await getParentPageId();
  const found = await notion('/search', 'POST', { query: DB_TITLE, filter: { property: 'object', value: 'database' } });
  const db = found.results.find(
    (d) => plain({ title: d.title }) === DB_TITLE && d.parent?.page_id?.replace(/-/g, '') === parent,
  );
  if (db) {
    // Ajoute les colonnes apparues après la création de la base (sans effet si elles existent).
    await notion(`/databases/${db.id}`, 'PATCH', { properties: { 'Lien Figma': { url: {} } } });
    return db.id;
  }
  const created = await notion('/databases', 'POST', {
    parent: { type: 'page_id', page_id: parent },
    title: text(DB_TITLE),
    is_inline: true,
    properties: {
      Nom: { title: {} },
      Statut: { select: options(STATUTS) },
      Type: { select: options(TYPES) },
      Description: { rich_text: {} },
      'Critères RGAA': { rich_text: {} },
      Demandeur: { rich_text: {} },
      Issue: { number: { format: 'number' } },
      'Lien Figma': { url: {} },
      'Lien GitHub': { url: {} },
      'Pull request': { url: {} },
    },
  });
  console.log(`Base Notion créée : ${created.url}`);
  return created.id;
}

async function findPageByIssue(dbId, number) {
  const q = await notion(`/databases/${dbId}/query`, 'POST', { filter: { property: 'Issue', number: { equals: number } } });
  return q.results[0];
}

// ---------- GitHub -> Notion : suivi ----------
async function githubToNotion(dbId) {
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  const name = process.env.GITHUB_EVENT_NAME;

  if (name === 'issues') {
    const { issue, action } = event;
    let statut;
    if (action === 'closed') statut = issue.state_reason === 'not_planned' ? 'Abandonné' : 'Terminé';
    else if (action === 'reopened' || action === 'assigned') statut = 'En cours';
    const props = {
      Nom: { title: text(issue.title) },
      Description: { rich_text: text(issue.body) },
      'Lien GitHub': { url: issue.html_url },
      Issue: { number: issue.number },
      ...(statut && { Statut: { select: { name: statut } } }),
      ...(figmaUrl(issue.body) && { 'Lien Figma': { url: figmaUrl(issue.body) } }),
    };
    const page = await findPageByIssue(dbId, issue.number);
    if (page) {
      await notion(`/pages/${page.id}`, 'PATCH', { properties: props });
      console.log(`Issue #${issue.number} -> fiche Notion mise à jour (${statut ?? 'contenu'})`);
    } else {
      props.Statut = { select: { name: statut ?? 'À faire' } };
      props.Demandeur = { rich_text: text(issue.user.login) };
      props['Critères RGAA'] = { rich_text: text(criteresPour(`${issue.title} ${issue.body ?? ''}`).join(', ')) };
      await notion('/pages', 'POST', { parent: { database_id: dbId }, properties: props });
      console.log(`Issue #${issue.number} -> nouvelle fiche Notion`);
    }
    return;
  }

  if (name === 'pull_request') {
    const { pull_request: pr, action } = event;
    // « Closes #12 », « Fixes #12 », « Résout #12 »…
    const numbers = [...(pr.body ?? '').matchAll(/\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?|résout)\s+#(\d+)/gi)].map((m) => +m[1]);
    let statut = 'En revue';
    if (action === 'closed') statut = pr.merged ? 'Terminé' : 'En cours';
    if (pr.draft) statut = 'En cours';
    for (const n of new Set(numbers)) {
      const page = await findPageByIssue(dbId, n);
      if (!page) continue;
      await notion(`/pages/${page.id}`, 'PATCH', {
        properties: { Statut: { select: { name: statut } }, 'Pull request': { url: pr.html_url } },
      });
      console.log(`PR #${pr.number} -> issue #${n} : ${statut}`);
    }
  }
}

// ---------- Notion -> GitHub : demandes et abandons ----------
async function notionToGithub(dbId) {
  // 1. Les demandes passées à « À faire » sans issue deviennent des issues GitHub.
  const todo = await notion(`/databases/${dbId}/query`, 'POST', {
    filter: { and: [{ property: 'Statut', select: { equals: 'À faire' } }, { property: 'Issue', number: { is_empty: true } }] },
  });
  for (const page of todo.results) {
    const p = page.properties;
    const criteres = criteresDe(p);
    const body = [
      plain(p.Description) || '_Pas de description._',
      '',
      `**Type :** ${p.Type?.select?.name ?? 'non précisé'}`,
      `**Figma :** ${p['Lien Figma']?.url ?? '_à ajouter dans la fiche Notion ou en commentaire_'}`,
      `**Demandeur :** ${plain(p.Demandeur) || 'non précisé'}`,
      '',
      '## Critères RGAA 4.1.2 à vérifier',
      checklist(criteres),
      '',
      `Fiche Notion : ${page.url}`,
    ].join('\n');
    const issue = await github('/issues', 'POST', { title: plain(p.Nom) || 'Demande sans titre', body });
    await notion(`/pages/${page.id}`, 'PATCH', {
      properties: {
        Issue: { number: issue.number },
        'Lien GitHub': { url: issue.html_url },
        'Critères RGAA': { rich_text: text(criteres.join(', ')) },
      },
    });
    console.log(`Notion -> issue #${issue.number} créée (${criteres.length} critères RGAA)`);

    // Une issue créée par GITHUB_TOKEN ne déclenche aucun workflow : on lance Claude explicitement.
    if (process.env.CLAUDE_ACTIF === 'true') {
      await github('/actions/workflows/claude-ticket.yml/dispatches', 'POST', {
        ref: 'main',
        inputs: { issue: String(issue.number) },
      });
      await notion(`/pages/${page.id}`, 'PATCH', { properties: { Statut: { select: { name: 'En cours' } } } });
      console.log(`Claude lancé sur l'issue #${issue.number}`);
    }
  }

  // 2. Les fiches qui ont une issue mais pas de critères RGAA les reçoivent, et l'issue un commentaire.
  const sansCriteres = await notion(`/databases/${dbId}/query`, 'POST', {
    filter: { and: [{ property: 'Critères RGAA', rich_text: { is_empty: true } }, { property: 'Issue', number: { is_not_empty: true } }] },
  });
  for (const page of sansCriteres.results) {
    const criteres = criteresDe(page.properties);
    await notion(`/pages/${page.id}`, 'PATCH', { properties: { 'Critères RGAA': { rich_text: text(criteres.join(', ')) } } });
    await github(`/issues/${page.properties.Issue.number}/comments`, 'POST', {
      body: `## Critères RGAA 4.1.2 à vérifier\n${checklist(criteres)}`,
    });
    console.log(`Critères RGAA ajoutés à l'issue #${page.properties.Issue.number}`);
  }

  // 3. Une fiche passée à « Abandonné » dans Notion ferme son issue.
  const dropped = await notion(`/databases/${dbId}/query`, 'POST', {
    filter: { and: [{ property: 'Statut', select: { equals: 'Abandonné' } }, { property: 'Issue', number: { is_not_empty: true } }] },
  });
  for (const page of dropped.results) {
    const n = page.properties.Issue.number;
    const issue = await github(`/issues/${n}`);
    if (issue.state === 'open') {
      await github(`/issues/${n}`, 'PATCH', { state: 'closed', state_reason: 'not_planned' });
      console.log(`Notion -> issue #${n} fermée (abandonnée)`);
    }
  }
}

const dbId = await getDatabaseId();
const mode = process.argv[2];
if (mode === 'github-to-notion') await githubToNotion(dbId);
else if (mode === 'notion-to-github') await notionToGithub(dbId);
else throw new Error(`Mode inconnu : ${mode}`);
