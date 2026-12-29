# Codice e datapack - Minecraft 26.3

Questa pagina mostra esempi validi per la struttura della release 26.3.

## Avvio della mappa

```mcfunction
# Imposta la modalità di gioco per tutti i nuovi partecipanti
gamemode adventure @a

# Crea l'obiettivo che registra il tempo trascorso nella mappa
scoreboard objectives add voidblock.time dummy

# Visualizza il tempo nella sidebar
scoreboard objectives setdisplay sidebar voidblock.time

# Mostra un messaggio di benvenuto con colore personalizzato
tellraw @a {"text":"Benvenuto in Voidblock 7.3.3","color":"green"}
```

## Ciclo principale

```mcfunction
# Incrementa il timer ogni tick
execute as @a run scoreboard players add @s voidblock.time 1

# Ogni 1200 tick assegna il checkpoint
execute as @a[scores={voidblock.time=1200}] run function voidblock:mechanics/checkpoint

# Ripristina il timer dopo il checkpoint
execute as @a[scores={voidblock.time=1200}] run scoreboard players set @s voidblock.time 0
```

## Esempio in gioco

<div class="docs-screenshot-grid">
  <figure class="docs-screenshot">
    <img src="../images/posts/Voidblock/7.3.0/je-26.1.2-26.3-7.3.3_stable.webp" alt="Screenshot della release Voidblock 7.3.3">
    <figcaption>Screenshot della build Voidblock 7.3.3 per Minecraft 26.3.</figcaption>
  </figure>
  <figure class="docs-screenshot">
    <img src="../images/posts/Voidblock/7.3.0/je-26.1.2-26.3-7.3.2_rc1.webp" alt="Esempio precedente della serie Voidblock 7.3">
    <figcaption>Esempio di una versione precedente con struttura comparabile.</figcaption>
  </figure>
</div>

<div class="docs-callout">
<p><strong>Esclusivo 26.3:</strong> usa i namespace e i percorsi della build 7.3.3; la sintassi può differire nelle release 26.2 e 26.1.</p>
</div>
