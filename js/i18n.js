/* English remains the static fallback. Only translate the site chrome:
   technical articles, catalogs and release notes are kept in their source language. */
(() => {
  'use strict';
  const french = new Map(Object.entries({
    'Akasha — Your Privacy-First Personal Assistant': 'Akasha — Votre assistant personnel respectueux de votre vie privée',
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

    'Local-first · Daemon 24/7': 'Traitement local · Service 24 h/24',
    Meet: 'Découvrez', 'Your AI': 'Votre assistant', 'Assistant Stack': 'IA personnel',
    A: 'Un assistant', 'daemon-backed': 'avec un service en arrière-plan',
    'assistant with TUI, desktop app, and optional chat channels.':
      'accessible depuis le terminal, l’application de bureau ou vos messageries.',
    'Embedded model': 'Le modèle intégré', 'works out of the box — add': 'est prêt à l’emploi. Ajoutez',
    or: 'ou des', 'cloud APIs': 'API cloud',
    'when you want heavier models. Local models run on your machine. Cloud models and web tools are optional.':
      'pour les modèles plus volumineux. Les modèles locaux tournent sur votre machine. Les services cloud et les outils web sont facultatifs.',
    'controls file and command access.': 'régit l’accès aux fichiers et aux commandes.',
    '⬇ Download Free': '⬇ Télécharger gratuitement', '📖 Read Docs': '📖 Lire la documentation',
    'Installable skills': 'Compétences disponibles', 'Local-first': 'Local',
    'Optional cloud models': 'Modèles cloud facultatifs', 'Daemon & auto-restart': 'Service et redémarrage automatique',
    '✦ Core Features': '✦ Fonctions principales', 'Everything you need,': 'Tout ce qu’il faut,',
    "nothing you don't": 'rien de superflu',
    'Run Akasha locally with an embedded model, connect an ESP32 over your LAN, or open':
      'Utilisez le modèle intégré en local, connectez un ESP32 sur votre réseau ou ouvrez',
    'for project workflows.': 'pour travailler sur vos projets.',
    "What's new": 'Nouveautés', 'Release notes': 'Notes de version',
    Desktop: 'Interface', UI: 'de bureau',
    'Chat and Active work in Akasha v0.11.0, using example data.':
      'Discussion et travail en cours dans Akasha v0.11.0, avec des données d’exemple.',
    '⚙ How it works': '⚙ Fonctionnement', 'Get started in': 'Démarrer en', '3 steps': '3 étapes',
    'Install Akasha and run the first-use wizard. A local model download may be required.':
      'Installez Akasha et lancez l’assistant de configuration. Le téléchargement d’un modèle local peut être nécessaire.',
    '🧩 Skills Library': '🧩 Bibliothèque de compétences', 'Extend with': 'Ajoutez des',
    'powerful skills': 'compétences',
    'Choose from a growing library. Install via the chat (ask the agent to install from a URL) or copy files into your data folder and run':
      'Demandez à l’agent d’installer une compétence depuis son URL ou copiez les fichiers dans votre dossier de données et lancez',
    'Ready to try': 'Envie d’essayer', 'Download for free, no account required. Your data stays yours.':
      'Téléchargez gratuitement, sans compte. Vos données vous appartiennent.',
    '⬇ Download Latest Release': '⬇ Télécharger la dernière version', '★ Star on GitHub': '★ Ajouter aux favoris sur GitHub',

    'Extend Akasha with': 'Akasha :',
    'Browse the available skills. Ask the agent in chat to install from a URL or add files manually and reload.':
      'Parcourez les compétences. Demandez à l’agent de les installer depuis une URL ou ajoutez les fichiers et rechargez la liste.',
    'Install skills via the chat (ask the agent to install from a URL) or copy files into your data folder and run':
      'Pour une installation manuelle, copiez les fichiers dans votre dossier de données et lancez',
    '. To remove a skill, use': '. Pour supprimer une compétence, utilisez', 'in the chat.': 'dans la discussion.',
    'Search skills…': 'Rechercher une compétence…', 'Filter by category': 'Filtrer par catégorie',
    '🔌 Tool plugins': '🔌 Extensions d’outils',
    'High-level WASM tool plugins (maps, charts, simulation, …). The list below loads from the':
      'Extensions WASM pour les cartes, graphiques et simulations. À chaque visite, le site interroge le dépôt',
    'repo on every visit — new or updated entries appear automatically after CI rebuilds':
      'et affiche les nouveautés dès que l’intégration continue reconstruit',
    on: 'sur', '⚖ Product comparison': '⚖ Comparatif', vs: 'et les', 'similar tools': 'outils similaires',
    'Indicative comparison on a few axes. Products evolve quickly — check each vendor’s site before you decide.':
      'Comparaison indicative. Les produits évoluent vite : consultez le site de chaque fournisseur avant de choisir.',
    '📋 Release Notes': '📋 Notes de version', "What's": 'Les', New: 'nouveautés',
    'Full changelog and release history for every version of Akasha.':
      'Historique et détail des changements de chaque version d’Akasha.',

    'Everything you need to install, configure and extend Akasha.':
      'Installer, configurer et étendre Akasha. Les articles techniques restent en anglais.',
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
