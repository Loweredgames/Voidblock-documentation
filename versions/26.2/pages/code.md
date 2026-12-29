# Codice e datapack - Minecraft 26.2

## Movimento nel mondo

```mcfunction
# Teletrasporta il giocatore alla posizione iniziale
tp @s 0 64 0

# Salva il punto iniziale come scoreboard
scoreboard players set @s voidblock.spawn 1

# Apre la visuale iniziale
gamemode adventure @s
```

## Esclusività 26.2

<div class="docs-callout">
<p>Questa versione usa il sistema di checkpoint 26.2. Non copiare questa struttura nelle release 26.1 o 1.21.11 LTS.</p>
</div>

## Esempio in gioco

<figure class="docs-screenshot">
  <img src="../images/posts/Voidblock/7.3.0/je-26.1-26.2-7.3.1_rc1.webp" alt="Screenshot Voidblock 7.3.1">
  <figcaption>Voidblock 7.3.1: esempio esclusivo della linea Minecraft 26.2.</figcaption>
</figure>
