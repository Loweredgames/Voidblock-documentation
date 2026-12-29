# Struttura della mappa - Minecraft 26.3

Questa struttura è valida per Voidblock 26.3. Il contenuto può essere completato con i percorsi reali della release.

## Cartella principale

```text
Voidblock-26.3/
├── datapacks/
│   └── voidblock/
│       ├── data/
│       │   └── voidblock/
│       │       ├── advancement/
│       │       ├── function/
│       │       ├── loot_table/
│       │       ├── predicate/
│       │       └── recipe/
│       └── pack.mcmeta
├── resources/
│   └── voidblock/
│       ├── models/
│       ├── textures/
│       └── sounds/
├── region/
├── data/
└── level.dat
```

## Funzioni principali

- `load.mcfunction`: inizializza i componenti della mappa.
- `tick.mcfunction`: controlla eventi e timer attivi.
- `mechanics/*.mcfunction`: gestisce le meccaniche specifiche.
- `recipe/*.json`: definisce le ricette custom della versione 26.3.

<div class="docs-callout">
<p><strong>Versione esclusiva:</strong> questa pagina descrive solo i file e i percorsi della build Minecraft 26.3.</p>
</div>
