/* English remains the static fallback. Only translate the site chrome:
   technical articles, catalogs and release notes are kept in their source language. */
(() => {
  'use strict';
  const french = new Map(Object.entries({
    'Akasha | Your local AI assistant': 'Akasha | Votre assistant IA local',
    'Documentation — Akasha': 'Documentation d’Akasha',
    'Skills Library — Akasha': 'Bibliothèque de compétences — Akasha',
    'Plugins — Akasha': 'Extensions — Akasha',
    'Compare — Akasha vs OpenClaw, Claude Code, Cursor, Hermes, Mercury Agent':
      'Comparer Akasha à OpenClaw, Claude Code, Cursor, Hermes et Mercury Agent',
    'Release Notes — Akasha': 'Notes de version — Akasha',
    'Page Not Found — Akasha': 'Page introuvable — Akasha',
    'Privacy & site information — Akasha': 'Confidentialité et informations sur le site — Akasha',

    Home: 'Accueil', Skills: 'Compétences', Plugins: 'Extensions', Docs: 'Doc',
    Compare: 'Comparer', Releases: 'Versions', Download: 'Télécharger',
    '⬇ Download': '⬇ Télécharger', 'Toggle menu': 'Afficher ou masquer le menu',
    'Current version': 'Version actuelle', Language: 'Langue',
    '🏠 Home': '🏠 Accueil', '🧩 Skills': '🧩 Compétences', '🔌 Plugins': '🔌 Extensions',
    '📖 Docs': '📖 Doc', '⚖ Compare': '⚖ Comparer', '📋 Releases': '📋 Versions',
    'A local-first personal assistant.': 'Un assistant personnel qui privilégie le traitement local.',
    Product: 'Produit', Features: 'Fonctionnalités', 'Skills Library': 'Bibliothèque de compétences',
    'Skill format': 'Format des compétences', Contributing: 'Contribuer', Community: 'Communauté',
    'Report Issue': 'Signaler un problème', 'Akasha engine ·': 'Moteur Akasha ·',
    'Privacy & site information': 'Confidentialité et informations sur le site',
    '← Akasha home': '← Accueil Akasha', 'Page not found': 'Page introuvable',
    "The page you're looking for doesn't exist or has been moved.": 'Cette page n’existe pas ou a été déplacée.',
    '← Back to Home': '← Retour à l’accueil',

    'Your local AI assistant': 'Votre assistant IA local',
    'Ask about a PDF or set a reminder from the desktop app or terminal. Run a local model without a cloud account. If you choose a cloud model, Akasha sends the request to that provider.':
      'Posez une question sur un PDF ou programmez un rappel depuis l’application ou le terminal. Un modèle local fonctionne sans compte en ligne. Si vous choisissez un modèle distant, Akasha envoie la requête à son fournisseur.',
    'Installable skills': 'Compétences disponibles', 'Local inference': 'Inférence locale',
    'Default daemon port': 'Port par défaut',
    '✦ Core Features': '✦ Fonctions principales', 'What you can do with': 'Ce que vous pouvez faire avec',
    'Changes in v0.13.4': 'Nouveautés de la v0.13.4', 'Release notes': 'Notes de version',
    Desktop: 'Interface', UI: 'de bureau',
    'Chat and Active work in Akasha v0.11.0, using example data.':
      'Discussion et travail en cours dans Akasha v0.11.0, avec des données d’exemple.',
    '⚙ How it works': '⚙ Fonctionnement', 'Get started in': 'Démarrer en', '3 steps': '3 étapes',
    'Choose the full package for your system. You may need an internet connection to download model files on first use.':
      'Choisissez l’archive complète pour votre système. Au premier lancement, une connexion Internet peut être nécessaire pour télécharger le modèle.',
    '🧩 Skills Library': '🧩 Bibliothèque de compétences', 'Install a': 'Installer une', skill: 'compétence',
    'Open a skill in the library, review its instructions and paste the install command into chat.':
      'Ouvrez une compétence dans la bibliothèque, lisez ses instructions puis collez la commande d’installation dans la discussion.',
    'The full archive includes the background service and the desktop app.':
      'L’archive complète contient le service en arrière-plan et l’application de bureau.',
    'Stay up to date': 'Mises à jour', Run: 'Exécutez',
    'to check now. With automatic checks enabled, the service checks at startup and every 24 hours.':
      'pour lancer la recherche. Si vous activez la vérification automatique, le service recherche les mises à jour au démarrage puis toutes les 24 heures.',
    'See the instructions for your system.': 'Consultez les instructions pour votre système.',
    '★ Watch releases on GitHub': '★ Suivre les versions sur GitHub', '⬇ Download Latest': '⬇ Télécharger la dernière version',
    '⬇ Download Latest Release': '⬇ Télécharger la dernière version', '★ Star on GitHub': '★ Ajouter aux favoris sur GitHub',

    'Extend Akasha with': 'Akasha :',
    'Read the instructions in SKILL.md, then copy the install command and paste it into Akasha chat.':
      'Lisez les instructions du fichier SKILL.md, puis copiez la commande d’installation dans la discussion avec Akasha.',
    Type: 'Tapez', 'to check which skills are installed. To remove one, use': 'pour voir les compétences installées. Pour en supprimer une, utilisez',
    'Write a skill': 'Créer une compétence',
    'Create a SKILL.md file with a name, a description and instructions for the assistant.':
      'Créez un fichier SKILL.md avec un nom, une description et des instructions pour l’assistant.',
    'Read the docs →': 'Lire la documentation →',
    'Search skills…': 'Rechercher une compétence…', 'Filter by category': 'Filtrer par catégorie',
    'Plugin catalog': 'Catalogue des extensions',
    'Find tools and messaging channels in the': 'Retrouvez les outils et les canaux de messagerie dans le catalogue',
    'catalog. Each entry links to its source files.': 'pour accéder aux fichiers sources de chaque extension.',
    '⚖ Product comparison': '⚖ Comparatif', vs: 'et les', 'similar tools': 'outils similaires',
    'Compare how each assistant handles a specific task. The links point to project documentation and release notes.':
      'Comparez les assistants tâche par tâche. Les liens renvoient à la documentation et aux notes de version des projets.',
    '📋 Release Notes': '📋 Notes de version', "What's": 'Les', New: 'nouveautés',
    'Download the latest build or select an earlier version to read its release notes.':
      'Téléchargez la dernière version ou sélectionnez une version antérieure pour consulter les changements.',
    'Installation, model settings and command reference.':
      'Installation, réglages des modèles et commandes. Les articles techniques restent en anglais.',
    "What's new (v0.13.4)": 'Nouveautés (v0.13.4)',
    'Documentation navigation': 'Sommaire de la documentation', 'Getting Started': 'Premiers pas',
    "What's new (v0.11.0)": 'Nouveautés (v0.11.0)', "What's new (v0.10.0)": 'Nouveautés (v0.10.0)',
    'API & plugins': 'API et extensions', 'First Run': 'Premier lancement', 'Using Akasha': 'Utiliser Akasha',
    Commands: 'Commandes', 'Safety queue & reports': 'Validations et rapports', 'Steering & follow-up': 'Pilotage et suivi',
    'Code Studio & swarm': 'Code Studio et essaim', 'Companion (ESP32)': 'Compagnon (ESP32)',
    'LLM router (YAML)': 'Routeur LLM (YAML)', 'Tools policy (YAML)': 'Règles des outils (YAML)',
    'Vault CLI': 'Coffre en ligne de commande', 'Env files (.env)': 'Fichiers .env',
    'Docker services': 'Services Docker', Channels: 'Canaux', 'Environment variables': 'Variables d’environnement',
    Troubleshooting: 'Dépannage', 'Using Skills': 'Utiliser les compétences',
    'Creating your own skill': 'Créer une compétence', 'Slash commands': 'Commandes avec /',
    'Operator parity': 'Fonctions pour les opérateurs', 'Overview & matrix': 'Vue d’ensemble et matrice',
    'MCP runtime': 'Exécution MCP', 'Git worktrees': 'Arbres de travail Git', 'Terminal & PTY': 'Terminal et PTY',
    'Webhooks & automation': 'Webhooks et automatisation', 'Toolsets & tools policy': 'Outils et règles d’accès',
    'Migration & ecosystem': 'Migration et écosystème', 'Project resources': 'Ressources du projet',
    Developers: 'Développeurs', 'Plugins catalog (site)': 'Catalogue des extensions', 'Update API': 'API de mise à jour',

    Chat: 'Discussion', 'Active work': 'Travail en cours', Usage: 'Utilisation', Tasks: 'Tâches',
    'Akasha chat interface': 'Interface de discussion Akasha',
    'Akasha chat showing a sample project brief': 'Discussion Akasha avec un exemple de cahier des charges',
    'Akasha Active work showing a parent task and its subagent': 'Travail en cours : tâche principale et son sous-agent',
    'Akasha LLM usage summary for seven days': 'Résumé de l’utilisation des modèles sur sept jours',
    'Akasha Tasks showing the status of example tasks': 'État de quelques tâches dans Akasha',
    'Enlarge': 'Agrandir', 'Close': 'Fermer',
  }));

  const key = 'akasha.lang';
  const url = new URL(location.href);
  const supported = value => value === 'en' || value === 'fr';
  const query = url.searchParams.get('lang');
  let saved;
  try { saved = localStorage.getItem(key); } catch { /* Storage is optional. */ }
  const browser = /^fr(-|$)/i.test(navigator.language) ? 'fr' : 'en';
  let lang = supported(query) ? query : supported(saved) ? saved : browser;
  const t = value => lang === 'fr' ? french.get(value) ?? value : value;

  // Cache only text in the static interface. Preserve links, inline formatting,
  // code, event listeners and the original English even after repeated switches.
  const scopes = document.querySelectorAll(
    'title, #navbar, .mobile-menu, [data-site-header], .section-header, .cta-strip, ' +
    '.docs-sidebar, figcaption, footer, .language-home, .language-title'
  );
  const updates = [];
  for (const root of scopes) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const original = node.data;
      const label = original.trim().replace(/\s+/g, ' ');
      if (french.has(label)) {
        updates.push(() => {
          node.data = lang === 'en' ? original : original.replace(/\S[\s\S]*\S|\S/, t(label));
        });
      }
    }
  }
  for (const attr of ['aria-label', 'placeholder', 'alt']) {
    for (const node of document.querySelectorAll('[' + attr + ']')) {
      const original = node.getAttribute(attr);
      if (french.has(original)) updates.push(() => node.setAttribute(attr, t(original)));
    }
  }

  const chooser = document.createElement('div');
  chooser.className = 'language-switch';
  chooser.setAttribute('role', 'group');
  for (const [code, name] of [['fr', 'Français'], ['en', 'English']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.lang = code;
    button.textContent = code.toUpperCase();
    button.setAttribute('aria-label', name);
    button.addEventListener('click', () => apply(code, true));
    updates.push(() => button.setAttribute('aria-pressed', String(lang === code)));
    chooser.append(button);
  }
  const slot = document.querySelector('.nav-actions, .language-home');
  slot?.append(chooser);

  function apply(code, explicit) {
    lang = code;
    document.documentElement.lang = lang;
    document.body.lang = 'en';
    for (const node of scopes) node.lang = lang;
    chooser.setAttribute('aria-label', t('Language'));
    for (const update of updates) update();
    if (!explicit) return;
    try { localStorage.setItem(key, lang); } catch { /* Keep localized links working. */ }
    const current = new URL(location.href);
    current.searchParams.set('lang', lang);
    history.replaceState(history.state, '', current);
    // Keep local page links usable even in a browser with storage disabled.
    // Avoid fragments, downloads, external hosts and other Pages projects.
    for (const link of document.links) {
      const href = link.getAttribute('href');
      if (!/^(?:\/Akasha_app\/)?[\w-]+\.html(?:[?#]|$)/.test(href)) continue;
      const target = new URL(link.href);
      target.searchParams.set('lang', lang);
      link.href = href.split(/[?#]/, 1)[0] + target.search + target.hash;
    }
  }

  function enableZoom() {
    const images = document.querySelectorAll('figure > img[src^="assets/screenshots/"]');
    if (!images.length || !window.HTMLDialogElement?.prototype.showModal) return;
    const dialog = document.createElement('dialog');
    dialog.className = 'screenshot-preview';
    const close = document.createElement('button');
    close.type = 'button';
    close.autofocus = true;
    close.addEventListener('click', () => dialog.close());
    const full = document.createElement('img');
    dialog.append(close, full);
    document.body.append(dialog);
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    for (const image of images) {
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'screenshot-trigger';
      trigger.setAttribute('aria-haspopup', 'dialog');
      updates.push(() => {
        trigger.lang = lang;
        trigger.setAttribute('aria-label', t('Enlarge') + (lang === 'fr' ? ' : ' : ': ') + image.alt);
      });
      image.replaceWith(trigger);
      trigger.append(image);
      trigger.addEventListener('click', () => {
        dialog.lang = lang;
        dialog.setAttribute('aria-label', image.alt);
        close.textContent = t('Close');
        full.alt = image.alt;
        full.src = image.currentSrc || image.src;
        dialog.showModal();
      });
    }
  }

  enableZoom();
  apply(lang, supported(query));
})();
