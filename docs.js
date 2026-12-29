// Configurazione centrale della documentazione.
// Per aggiungere una versione: aggiungi prima un elemento in minecraftVersions
// e poi la relativa etichetta in releaseLabels.
// Per aggiungere una pagina: aggiungi un oggetto in pages e crea il Markdown
// in versions/<versione>/<folder>/<file>.
const documentationConfig = {
    defaultVersion: '26.3',
    minecraftVersions: ['26.3', '26.2', '26.1', '1.21.11'],
    releaseLabels: {
        '26.3': 'Minecraft 26.3 - Voidblock 7.3.3',
        '26.2': 'Minecraft 26.2 - Voidblock 7.3.1',
        '26.1': 'Minecraft 26.1 - Voidblock 7.3.0',
        '1.21.11': 'Minecraft 1.21.11 - Voidblock 7.0.0'
    },
    pages: [
        { id: 'overview', file: 'overview.md', title: 'Panoramica', navGroup: 'Voidblock', previous: null, next: 'installation', folder: 'pages' },
        { id: 'installation', file: 'installation.md', title: 'Installazione', navGroup: 'Voidblock', previous: 'overview', next: 'structure', folder: 'pages' },
        { id: 'structure', file: 'structure.md', title: 'Struttura della mappa', navGroup: 'Tecnica', previous: 'installation', next: 'code', folder: 'pages', versioned: true },
        { id: 'code', file: 'code.md', title: 'Codice e datapack', navGroup: 'Tecnica', previous: 'structure', next: 'recipes', folder: 'pages' },
        { id: 'mob_gland', file: 'mob_gland.md', title: 'Ghiandola del mob', navGroup: 'Contenuti', previous: 'code', next: 'crystal_block', folder: 'wiki', wiki: true, versioned: true },
        { id: 'crystal_block', file: 'crystal_block.md', title: 'Cristallo Voidblock', navGroup: 'Contenuti', previous: 'mob_gland', next: 'recipes', folder: 'wiki', wiki: true, versioned: true },
        { id: 'recipes', file: 'recipes.md', title: 'Ricette custom', navGroup: 'Contenuti', previous: 'crystal_block', next: 'faq', folder: 'pages' },
        { id: 'faq', file: 'faq.md', title: 'FAQ', navGroup: 'Contenuti', previous: 'recipes', next: 'troubleshooting', folder: 'pages' },
        { id: 'troubleshooting', file: 'troubleshooting.md', title: 'Risoluzione problemi', navGroup: 'Risorse', previous: 'faq', next: null, folder: 'pages' }
    ]
};

// Collezioni derivate dalla configurazione centrale per renderizzare menu e contenuti.
const pages = documentationConfig.pages;
const minecraftVersions = documentationConfig.minecraftVersions;
const releaseLabels = documentationConfig.releaseLabels;

const content = document.getElementById('docs-content');
const tocList = document.getElementById('docs-toc-list');
const pagination = document.getElementById('docs-pagination');
const searchInput = document.getElementById('docs-search-input');
const searchResults = document.getElementById('docs-search-results');
const menuButton = document.getElementById('docs-menu-button');
const sidebar = document.getElementById('docs-sidebar');
const sidebarNav = document.getElementById('docs-sidebar-nav');
const versionSelect = document.getElementById('docs-version-select');
const breadcrumbVersion = document.getElementById('docs-breadcrumb-version');
const breadcrumbPage = document.getElementById('docs-breadcrumb-page');
const lastUpdate = document.getElementById('docs-last-update');
const workInProgress = document.getElementById('docs-work-in-progress');
const workInProgressClose = document.getElementById('docs-work-in-progress-close');
const searchCache = new Map();

// Stato runtime: versione selezionata, richiesta pagina corrente e ricerca differita.
// La versione parte sempre dal default configurato ad ogni nuovo caricamento.
let selectedVersion = documentationConfig.defaultVersion;
let loadRequest = 0;
let searchTimer;

// Genera automaticamente il selettore delle release senza duplicarlo nel markup.
function buildVersionPicker() {
    const fragment = document.createDocumentFragment();
    minecraftVersions.forEach(version => {
        const option = document.createElement('option');
        option.value = version;
        option.textContent = releaseLabels[version];
        fragment.appendChild(option);
    });
    versionSelect.replaceChildren(fragment);
}

// Genera il menu laterale raggruppando le pagine per sezione di navigazione.
function buildSidebar() {
    const fragment = document.createDocumentFragment();
    let currentGroup = null;

    pages.forEach(page => {
        if (page.navGroup !== currentGroup) {
            currentGroup = page.navGroup;
            const heading = document.createElement('p');
            heading.className = 'docs-nav-title';
            heading.textContent = currentGroup || 'Documentazione';
            fragment.appendChild(heading);
        }

        const link = document.createElement('a');
        link.href = `#${page.id}`;
        link.dataset.page = page.id;
        link.textContent = page.title;
        fragment.appendChild(link);
    });

    sidebarNav.replaceChildren(fragment);
}

buildVersionPicker();
buildSidebar();
versionSelect.value = selectedVersion;
breadcrumbVersion.textContent = releaseLabels[selectedVersion];

// Utilita HTML: evita l'inserimento di testo non sicuro nei template renderizzati.
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[character]);
}

// Converte il Markdown in testo semplice per l'indicizzazione della ricerca.
function plainText(markdown) {
    return markdown
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/[#>*_`[\]()!-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

// Separa la pagina dall'eventuale ancoraggio della sezione nell'URL.
function getHashParts() {
    const [pageId = 'overview', sectionId] = (location.hash || '#overview')
        .replace(/^#/, '')
        .split(':');
    return { pageId, sectionId };
}

// Restituisce la pagina richiesta oppure la panoramica come fallback.
function findPage(id) {
    return pages.find(page => page.id === id) || pages[0];
}

function cacheKey(page) {
    return `${selectedVersion}:${page.id}`;
}

// Risolve il file Markdown della pagina nella release Minecraft selezionata.
async function resolvePageFile(page) {
    if (!page.folder) return null;

    const file = `versions/${selectedVersion}/${page.folder}/${page.file}`;
    try {
        const response = await fetch(file, { cache: 'no-cache' });
        return response.ok ? { response, file } : null;
    } catch {
        return null;
    }
}

// Nasconde le voci del menu che non esistono nella release corrente.
async function updateSidebarAvailability() {
    await Promise.all(pages.map(async page => {
        const resolved = await resolvePageFile(page);
        document.querySelectorAll(`[data-page="${page.id}"]`).forEach(link => {
            link.hidden = !resolved;
            link.classList.toggle('unavailable', !resolved);
        });
    }));
}

// Evidenziazione codice: decodifica le entita prima di applicare gli span sintattici.
function decodeCodeEntities(value) {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = value;
    return textarea.value;
}

function escapeCode(value) {
    return value.replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[character]);
}

// Applica una sintassi leggibile per JSON, mcfunction e linguaggi comuni.
function highlightCode(source, language) {
    const decodedSource = decodeCodeEntities(source);
    const escaped = escapeCode(decodedSource);

    if (language === 'text' || language === 'txt') {
        return escaped
            .replace(/([├└│─]+)/g, '<span class="code-tree-branch">$1</span>')
            .replace(/([A-Za-z0-9_.-]+\/)(?=\s|$)/g, '<span class="code-tree-folder">$1</span>');
    }

    if (language === 'json' || language === 'jsonc') {
        return escaped.replace(
            /("(?:\\.|[^"\\])*"\s*:)|("(?:\\.|[^"\\])*")|\b(true|false|null)\b|(-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b)/g,
            (match, key, string, booleanValue, number) => {
                if (key) return `<span class="code-key">${key}</span>`;
                if (string) return `<span class="code-string">${string}</span>`;
                if (booleanValue) return `<span class="code-boolean">${booleanValue}</span>`;
                if (number) return `<span class="code-number">${number}</span>`;
                return match;
            }
        );
    }

    if (language === 'mcfunction' || language === 'mc') {
        return escaped.split('\n').map(line => {
            const commentIndex = line.indexOf('#');
            const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
            const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : '';
            let result = escapeCode(codePart)
                .replace(/("[^"]*")/g, '<span class="code-string">$1</span>')
                .replace(/(@[aeprs](?:\[[^\]]*\])?)/g, '<span class="code-selector">$1</span>')
                .replace(/(^|\s)(execute|run|return|as|at|positioned|rotated|anchored|facing|align|in|summon|give|teleport|tp|setblock|fill|clone|effect|tag|team|scoreboard|data|function|tellraw|say|title|time|weather|gamerule|difficulty|kill|loot|advancement|recipe|schedule|forceload|worldborder)\b/g,
                    '$1<span class="code-keyword">$2</span>')
                .replace(/\b(-?\d+(?:\.\d+)?)\b/g, '<span class="code-number">$1</span>')
                .replace(/([~^]-?\d*(?:\.\d+)?|[~^])/g, '<span class="code-coordinate">$1</span>');

            if (commentPart) result += `<span class="code-comment">${escapeCode(commentPart)}</span>`;
            return result;
        }).join('\n');
    }

    if (['js', 'javascript', 'ts', 'typescript', 'java', 'python', 'py', 'bash', 'sh', 'shell', 'html', 'css'].includes(language)) {
        return escaped
            .replace(/(\/\/.*$|\/\*[\s\S]*?\*\/|#.*$)/gm, '<span class="code-comment">$1</span>')
            .replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g, '<span class="code-string">$1</span>')
            .replace(/\b(const|let|var|function|return|if|else|for|while|switch|case|break|continue|class|new|import|from|export|def|async|await|public|private|protected|static|true|false|null|none)\b/g,
                '<span class="code-keyword">$1</span>')
            .replace(/\b(-?\d+(?:\.\d+)?)\b/g, '<span class="code-number">$1</span>');
    }

    return escaped;
}

// Trasforma i blocchi Markdown in righe numerate e preserva il testo originale per la copia.
function highlightCodeBlocks() {
    content.querySelectorAll('pre code').forEach(code => {
        const languageMatch = Array.from(code.classList).find(className => className.startsWith('language-'));
        const language = languageMatch ? languageMatch.replace('language-', '').toLowerCase() : 'text';
        const source = decodeCodeEntities(code.textContent).replace(/\r\n/g, '\n');
        code.dataset.source = source;
        const numberedLines = source.split('\n').map((line, index) =>
            `<span class="code-line"><span class="code-line-number" aria-hidden="true">${index + 1}</span><span class="code-line-content">${highlightCode(line, language)}</span></span>`
        ).join('');
        code.innerHTML = numberedLines;

        const pre = code.closest('pre');
        if (pre && language !== 'text') {
            pre.classList.add('docs-code-block');
            pre.dataset.language = language;
        }
    });
}

// Copia il codice usando l'API moderna oppure il fallback per browser limitati.
async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    textarea.remove();
    if (!copied) throw new Error('Impossibile copiare');
}

// Aggiunge lingua ed azione copia a ogni blocco di codice renderizzato.
function addCodeCopyButtons() {
    content.querySelectorAll('pre').forEach(pre => {
        const codeElement = pre.querySelector('code');
        if (!codeElement) return;

        const language = pre.dataset.language
            || codeElement.className.match(/language-(\S+)/)?.[1]
            || 'text';
        const toolbar = document.createElement('div');
        toolbar.className = 'code-toolbar';

        const label = document.createElement('span');
        label.className = 'code-language';
        label.textContent = language;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'code-copy-button';
        button.textContent = 'Copia';
        button.setAttribute('aria-label', 'Copia codice');
        button.addEventListener('click', async () => {
            const code = codeElement.dataset.source || codeElement.textContent || '';
            try {
                await copyText(code);
                button.textContent = 'Copiato';
            } catch {
                button.textContent = 'Errore';
            }
            window.setTimeout(() => { button.textContent = 'Copia'; }, 1500);
        });

        toolbar.append(label, button);
        pre.prepend(toolbar);
        pre.classList.add('docs-code-block');
    });
}

// Converte i dati configurati in .mc-recipe-viewer in una griglia crafting Minecraft.
function buildRecipeViewers() {
    content.querySelectorAll('.mc-recipe-viewer').forEach(viewer => {
        const pattern = (viewer.dataset.pattern || '').split('/').map(row => row.padEnd(3, '.').slice(0, 3));
        while (pattern.length < 3) pattern.push('...');

        const layout = document.createElement('div');
        layout.className = 'minecraft-recipe';

        const grid = document.createElement('div');
        grid.className = 'minecraft-crafting-grid';
        grid.setAttribute('aria-label', 'Griglia di crafting 3 per 3');

        const legendItems = new Map();
        pattern.forEach(row => {
            Array.from(row.padEnd(3, '.')).slice(0, 3).forEach(symbol => {
                if (symbol === '.' || symbol === ' ') {
                    grid.appendChild(createEmptyRecipeSlot());
                    return;
                }
                const key = symbol.toLowerCase();
                const name = viewer.dataset[`${key}Name`] || `Oggetto ${symbol}`;
                const image = viewer.dataset[`${key}Image`];

                const slot = document.createElement('div');
                slot.className = 'minecraft-item-slot';
                slot.title = name;
                slot.setAttribute('aria-label', name);
                if (image) {
                    slot.appendChild(createMinecraftItemImage(image, name));
                } else {
                    slot.classList.add('minecraft-missing-item');
                }
                grid.appendChild(slot);
                legendItems.set(symbol, { image, name });
            });

            const rowLength = Array.from(row.padEnd(3, '.')).slice(0, 3).length;
            if (rowLength < 3) {
                for (let index = rowLength; index < 3; index++) {
                    grid.appendChild(createEmptyRecipeSlot());
                }
            }
        });

        const arrow = document.createElement('div');
        arrow.className = 'minecraft-recipe-arrow';
        arrow.setAttribute('aria-label', 'Risultato');
        arrow.innerHTML = '<span aria-hidden="true">→</span>';

        const resultSlot = document.createElement('div');
        resultSlot.className = 'minecraft-item-slot minecraft-result-slot';
        resultSlot.title = viewer.dataset.resultName || 'Risultato';
        resultSlot.setAttribute('aria-label', viewer.dataset.resultName || 'Risultato');

        const resultIcon = document.createElement('span');
        resultIcon.className = 'minecraft-item-icon';
        if (viewer.dataset.resultImage) {
            resultIcon.appendChild(createMinecraftItemImage(
                viewer.dataset.resultImage,
                viewer.dataset.resultName || 'Risultato'
            ));
        } else {
            resultIcon.className = 'minecraft-missing-result';
        }
        resultSlot.appendChild(resultIcon);

        if (viewer.dataset.resultCount) {
            const count = document.createElement('span');
            count.className = 'minecraft-item-count';
            count.textContent = viewer.dataset.resultCount;
            resultSlot.appendChild(count);
        }

        const resultPanel = document.createElement('div');
        resultPanel.className = 'minecraft-result-panel';
        const resultLabel = document.createElement('span');
        resultLabel.className = 'minecraft-result-label';
        resultLabel.textContent = 'Risultato';
        resultPanel.append(resultLabel, resultSlot);

        layout.append(grid, arrow, resultPanel);

        const legend = document.createElement('div');
        legend.className = 'minecraft-recipe-legend';
        legendItems.forEach(({ image, name }) => {
            const item = document.createElement('span');
            const badge = document.createElement('b');
            badge.setAttribute('aria-hidden', 'true');
            if (image) {
                badge.appendChild(createMinecraftItemImage(image, name));
            } else {
                badge.classList.add('minecraft-missing-item');
            }
            item.append(badge, document.createTextNode(name));
            legend.appendChild(item);
        });

        viewer.replaceChildren(layout, legend);
    });
}

// Crea uno slot vuoto quando il pattern contiene . oppure spazio.
function createEmptyRecipeSlot() {
    const slot = document.createElement('div');
    slot.className = 'minecraft-item-slot minecraft-empty-slot';
    slot.setAttribute('aria-label', 'Slot vuoto');
    return slot;
}

// Genera un'immagine texture con resa pixelata e testo accessibile.
function createMinecraftItemImage(source, name) {
    const image = document.createElement('img');
    image.className = 'minecraft-item-image';
    image.src = source;
    image.alt = '';
    image.setAttribute('aria-hidden', 'true');
    image.loading = 'lazy';
    image.decoding = 'async';
    image.title = name;
    return image;
}

// Funzione per costruire l'accordion delle categorie wiki.
// Mantiene aperta una sola categoria wiki alla volta e rende tutto chiuso all'avvio.
function buildWikiAccordion() {
    const accordions = content.querySelectorAll('.wiki-category-tree');
    accordions.forEach(tree => {
        const details = Array.from(tree.children).filter(element =>
            element.tagName === 'DETAILS'
        );
        details.forEach(detail => {
            detail.open = false;
            detail.addEventListener('toggle', () => {
                if (!detail.open) return;
                details.forEach(other => {
                    if (other !== detail) other.open = false;
                });
            });
        });
    });
}

// Costruisce l'indice laterale dalle intestazioni della pagina corrente.
function buildTableOfContents() {
    const headings = content.querySelectorAll('h2, h3');
    tocList.innerHTML = '';

    headings.forEach((heading, index) => {
        if (!heading.id) heading.id = `section-${index + 1}`;
        const link = document.createElement('a');
        link.href = `#${getHashParts().pageId}:${heading.id}`;
        link.textContent = heading.textContent;
        link.className = heading.tagName === 'H3' ? 'level-3' : '';
        tocList.appendChild(link);

        link.addEventListener('click', event => {
            event.preventDefault();
            heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.replaceState(null, '', `#${getHashParts().pageId}:${heading.id}`);
        });
    });
}

// Nasconde i collegamenti alle release senza la relativa pagina wiki.
async function updateWikiVersionLinks() {
    const links = content.querySelectorAll('.wiki-version-nav a');
    await Promise.all(Array.from(links).map(async link => {
        const matchedVersion = minecraftVersions.find(version =>
            link.textContent.trim().includes(version)
        );
        if (!matchedVersion) return;
        const response = await fetch(`versions/${matchedVersion}/wiki/mob_gland.md`, { cache: 'no-cache' });
        link.hidden = !response.ok;
    }));
}

// Genera i collegamenti precedente/successiva controllando che esistano nella release.
async function buildPagination(page) {
    pagination.innerHTML = '';
    const previous = pages.find(item => item.id === page.previous);
    const next = pages.find(item => item.id === page.next);

    const previousResolved = previous ? await resolvePageFile(previous) : null;
    if (previousResolved) {
        pagination.insertAdjacentHTML('beforeend',
            `<a href="#${previous.id}"><small>Precedente</small><strong>${escapeHtml(previous.title)}</strong></a>`
        );
    } else {
        pagination.insertAdjacentHTML('beforeend', '<span></span>');
    }

    const nextResolved = next ? await resolvePageFile(next) : null;
    if (nextResolved) {
        pagination.insertAdjacentHTML('beforeend',
            `<a href="#${next.id}"><small>Successiva</small><strong>${escapeHtml(next.title)}</strong></a>`
        );
    } else {
        pagination.insertAdjacentHTML('beforeend', '<span></span>');
    }
}

// Carica, sanitizza e renderizza una pagina Markdown evitando risposte concorrenti obsolete.
async function loadPage(id, updateHistory = true) {
    const page = findPage(id);
    const requestId = ++loadRequest;
    const { sectionId } = getHashParts();
    const headerInner = document.querySelector('.docs-header-inner');

    headerInner.classList.add('has-version');
    document.body.classList.add('docs-version-page');
    content.classList.toggle('docs-wiki-layout', Boolean(page.wiki));

    document.querySelectorAll('[data-page]').forEach(link => {
        link.classList.toggle('active', link.dataset.page === page.id);
    });
    breadcrumbVersion.textContent = releaseLabels[selectedVersion];
    breadcrumbVersion.href = '#overview';
    breadcrumbPage.textContent = page.title;
    breadcrumbPage.href = `#${page.id}`;
    void updateSidebarAvailability();

    if (updateHistory && (!location.hash || getHashParts().pageId !== page.id)) {
        history.replaceState(null, '', `#${page.id}`);
    }

    try {
        const resolved = await resolvePageFile(page);
        if (!resolved) throw new Error('Pagina Markdown non trovata');
        const markdown = await resolved.response.text();
        if (requestId !== loadRequest) return;

        searchCache.set(cacheKey(page), { page, markdown, version: selectedVersion });
        const rendered = marked.parse(markdown, { breaks: false, gfm: true });
        const versionBanner = `
            <div class="docs-version-banner">
                <span>Release</span>
                <strong>${escapeHtml(releaseLabels[selectedVersion])}</strong>
            </div>
        `;
        content.innerHTML = DOMPurify.sanitize(versionBanner + rendered);
        content.querySelectorAll('a').forEach(link => {
            if (/^https?:\/\//.test(link.getAttribute('href') || '') && !link.hasAttribute('target')) {
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
            }
        });

        document.title = `${page.title} - Voidblock Documentation`;
        buildTableOfContents();
        highlightCodeBlocks();
        addCodeCopyButtons();
        buildRecipeViewers();
        buildWikiAccordion();
        await buildPagination(page);
        if (requestId !== loadRequest) return;
        await updateWikiVersionLinks();
        window.scrollTo({ top: 0, behavior: 'auto' });
        if (sectionId) {
            document.getElementById(sectionId)?.scrollIntoView({ block: 'start' });
        }
    } catch (error) {
        if (requestId !== loadRequest) return;
        console.error(error);
        content.innerHTML = `
            <h1>Pagina non disponibile</h1>
            <p>Non è stato possibile caricare la documentazione.</p>
            <p><a href="#overview">Torna alla panoramica</a></p>
        `;
        pagination.innerHTML = '';
        tocList.innerHTML = '';
    }
}

// Indicizza una sola volta i contenuti disponibili nella release selezionata.
async function buildSearchIndex() {
    await Promise.all(pages.map(async page => {
        if (searchCache.has(cacheKey(page))) return;
        try {
            const resolved = await resolvePageFile(page);
            if (resolved) {
                searchCache.set(cacheKey(page), {
                    page,
                    markdown: await resolved.response.text(),
                    version: selectedVersion
                });
            }
        } catch {
            // Unavailable pages are omitted from search.
        }
    }));
}

// Cerca titolo e testo, mostrando gli estratti nel menu dei risultati.
async function runSearch(query) {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
        searchResults.hidden = true;
        searchResults.innerHTML = '';
        return;
    }

    await buildSearchIndex();
    const matches = [];
    searchCache.forEach(({ page, markdown, version }) => {
        if (version !== selectedVersion) return;
        const text = plainText(markdown).toLowerCase();
        if (text.includes(normalized) || page.title.toLowerCase().includes(normalized)) {
            const position = text.indexOf(normalized);
            const start = Math.max(0, position >= 0 ? position - 55 : 0);
            const excerpt = `${start > 0 ? '...' : ''}${text.slice(start, start + 150)}...`;
            matches.push({ page, excerpt });
        }
    });

    if (!matches.length) {
        searchResults.innerHTML = '<span class="docs-search-result">Nessun risultato trovato.</span>';
    } else {
        searchResults.innerHTML = matches.map(({ page, excerpt }) => `
            <a class="docs-search-result" href="#${page.id}">
                <strong>${escapeHtml(page.title)}</strong>
                <span>${escapeHtml(excerpt)}</span>
            </a>
        `).join('');
    }
    searchResults.hidden = false;
}

// Ritarda la ricerca per evitare richieste e aggiornamenti ad ogni singolo tasto.
searchInput.addEventListener('input', event => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => runSearch(event.target.value), 180);
});

searchInput.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        searchInput.value = '';
        searchResults.hidden = true;
        searchInput.blur();
    }
});

// Gestisce scorciatoie, Escape e chiusura accessibile del menu mobile.
document.addEventListener('keydown', event => {
    if (event.key === '/' && document.activeElement !== searchInput) {
        event.preventDefault();
        searchInput.focus();
    }
    if (event.key === 'Escape' && sidebar.classList.contains('open')) {
        closeMenu();
    }
});

document.addEventListener('click', event => {
    if (!event.target.closest('.docs-search')) searchResults.hidden = true;
});

function closeMenu() {
    sidebar.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.focus();
}

workInProgressClose.addEventListener('click', () => {
    workInProgress.hidden = true;
});

menuButton.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
});

sidebar.addEventListener('click', event => {
    if (event.target.matches('[data-page]')) {
        sidebar.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
    }
});

versionSelect.addEventListener('change', async event => {
    selectedVersion = event.target.value;
    breadcrumbVersion.textContent = releaseLabels[selectedVersion];

    searchCache.clear();
    await updateSidebarAvailability();
    const currentId = getHashParts().pageId;
    const currentResolved = await resolvePageFile(findPage(currentId));
    if (currentResolved) {
        await loadPage(currentId, false);
        return;
    }

    for (const candidate of pages) {
        if (await resolvePageFile(candidate)) {
            await loadPage(candidate.id, false);
            history.replaceState(null, '', `#${candidate.id}`);
            return;
        }
    }
});

window.addEventListener('hashchange', () => {
    const { pageId } = getHashParts();
    loadPage(pageId, false);
});

loadPage(getHashParts().pageId);
