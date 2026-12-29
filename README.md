# Voidblock Documentation

Sito statico di documentazione per la custom map Voidblock.

Apri `index.html` con un server HTTP locale o GitHub Pages. I contenuti sono
divisi per release in `versions/<versione>/<tipo>/<pagina>.md` e possono essere
modificati direttamente in Markdown.

---

## Aggiungere una versione Minecraft

1. Aggiungi l'identificatore a `minecraftVersions` in `documentationConfig`.
2. Aggiungi il nome completo in `releaseLabels`.
3. Crea `versions/<identificatore>/pages/` e, se necessario,
   `versions/<identificatore>/wiki/`.
4. Crea i file Markdown delle pagine configurate in `pages`.

## Aggiungere una pagina

1. Aggiungi un oggetto in `documentationConfig.pages` con `id`, `file`, `title`,
   `navGroup`, `previous`, `next` e `folder`.
2. Crea il file in `versions/<versione>/<folder>/<file>`.
3. Non è necessario modificare il menu HTML: viene generato automaticamente.

## Creare una ricetta visualizzata

Usa un elemento con classe `mc-recipe-viewer` e personalizza questi attributi:

- `data-pattern`: righe della griglia separate da `/`; usa `.` per uno slot vuoto.
- `data-<simbolo>-image`: URL opzionale di una texture/icone Minecraft.
- `data-<simbolo>-name`: nome mostrato al passaggio del mouse e accessibile.
- `data-result-image`: URL opzionale dell'icona Minecraft del risultato.
- `data-result-name`: nome del risultato.
- `data-result-count`: quantità del risultato.

Esempio:

```html
<div class="mc-recipe-viewer"
  data-pattern="SSS/SWS/SSS"
  data-s-name="Blocco d'erba"
  data-s-image="https://minecraft.wiki/images/Invicon_Grass_Block.png"
  data-w-name="Secchio d'acqua"
  data-w-image="https://minecraft.wiki/images/Invicon_Water_Bucket.png"
  data-result-name="Blocco erba Voidblock"
  data-result-image="https://minecraft.wiki/images/Invicon_Grass_Block.png"
  data-result-count="1">
</div>
```