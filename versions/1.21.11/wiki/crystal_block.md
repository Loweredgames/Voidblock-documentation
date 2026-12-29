# Cristallo Voidblock

## Descrizione

Il **Cristallo Voidblock** è un componente raro e altamente compatibile con le meccaniche avanzate di Voidblock 7.0.0. Nato come elemento di progressione, può essere utilizzato per potenziare ricette, segnare checkpoint e distinguere i materiali esclusivi della custom map.

La sua struttura combina le proprietà di un cristallo brillante con il linguaggio visivo delle release Voidblock: superficie resistente, colore leggermente violaceo e comportamento coerente con i blocchi decorativi della build. È consigliato conservarlo in quantità limitate durante le prime fasi della partita e usarlo soltanto quando la ricetta o la meccanica richiede un componente finale.

<div class="docs-callout">
  <p><strong>Uso consigliato:</strong> verifica sempre il pattern JSON della ricetta prima di consumare il Cristallo Voidblock.</p>
</div>

<div class="wiki-entry-layout">
  <aside class="wiki-entry-info" aria-label="Informazioni oggetto">
    <div class="wiki-entry-info-header">
      <span>Entry information</span>
      <img src="https://minecraft.wiki/images/Invicon_Amethyst_Shard.png" alt="Cristallo Voidblock">
    </div>
    <div class="wiki-entry-info-row"><span>Nome</span><strong>Cristallo Voidblock</strong></div>
    <div class="wiki-entry-info-row"><span>ID</span><code>voidblock:crystal_block</code></div>
    <div class="wiki-entry-info-row"><span>Tipo</span><strong>Componente raro</strong></div>
    <div class="wiki-entry-info-row"><span>Stackabile</span><strong>Sì (64)</strong></div>
    <div class="wiki-entry-info-row"><span>Rarità</span><strong>Raro</strong></div>
    <div class="wiki-entry-info-row"><span>Release</span><strong>Voidblock 7.0.0</strong></div>
  </aside>
</div>

<div class="wiki-entry-gallery" aria-label="Esempi della release 1.21.11">
  <figure>
    <img src="../images/posts/Voidblock/7.2.X_LTS/je-1.21.11-7.2.0_rc1.webp" alt="Voidblock 7.2.0 su Minecraft 1.21.11">
    <figcaption>Voidblock 7.2.0 su Minecraft 1.21.11</figcaption>
  </figure>
  <figure>
    <img src="../images/posts/Voidblock/7.1.0/je-1.21.10-7.1.0_rc1.webp" alt="Voidblock 7.1.0 RC1">
    <figcaption>Voidblock 7.1.0 RC1</figcaption>
  </figure>
  <figure>
    <img src="../images/posts/Voidblock/7.0.0/je-1.21-1.21.5_7.0.1_stable.webp" alt="Voidblock 7.0.1 stabile">
    <figcaption>Voidblock 7.0.1 stabile</figcaption>
  </figure>
</div>

## Ricetta di esempio

<div class="mc-recipe-viewer"
  data-pattern="DPD/PDP/DPD"
  data-d-image="https://minecraft.wiki/images/Invicon_Diamond.png"
  data-d-name="Diamante"
  data-p-image="https://minecraft.wiki/images/Invicon_Prismarine_Crystals.png"
  data-p-name="Cristallo Voidblock"
  data-result-image="https://minecraft.wiki/images/Invicon_Amethyst_Shard.png"
  data-result-name="Cristallo Voidblock"
  data-result-count="1">
</div>

```json
{
  "type": "minecraft:crafting_shaped",
  "category": "misc",
  "pattern": ["DPD", "PDP", "DPD"],
  "key": {
    "D": "minecraft:diamond",
    "P": "voidblock:prismarine_crystal"
  },
  "result": {
    "id": "voidblock:crystal_block",
    "count": 1
  }
}
```

## Ottenimento

| Fonte | Probabilità | Quantità |
| --- | ---: | ---: |
| Mob raro Voidblock | 18% | 1 |
| Vault di fine mappa | 35% | 1-2 |
| Ricompensa checkpoint | 100% | 1 |

## Contenuti correlati

<nav class="wiki-category-tree" aria-label="Contenuti correlati Voidblock">
  <details>
    <summary>Componenti</summary>
    <div class="wiki-category-items">
      <a href="#crystal_block"><img src="https://minecraft.wiki/images/Invicon_Amethyst_Shard.png" alt="">Cristallo Voidblock</a>
      <a href="#mob_gland"><img src="https://minecraft.wiki/images/Invicon_Ghast_Tear.png" alt="">Ghiandola del mob</a>
    </div>
  </details>
  <details>
    <summary>Ricette</summary>
    <div class="wiki-category-items">
      <a href="#recipes"><img src="https://minecraft.wiki/images/Invicon_Grass_Block.png" alt="">Blocco erba speciale</a>
      <a href="#recipes"><img src="https://minecraft.wiki/images/Invicon_Torch.png" alt="">Torcia Voidblock</a>
    </div>
  </details>
  <details>
    <summary>Tecnica</summary>
    <div class="wiki-category-items">
      <a href="#code"><img src="https://minecraft.wiki/images/Invicon_Book.png" alt="">Codice e datapack</a>
      <a href="#structure"><img src="https://minecraft.wiki/images/Invicon_Crafting_Table.png" alt="">Struttura della mappa</a>
    </div>
  </details>
</nav>
