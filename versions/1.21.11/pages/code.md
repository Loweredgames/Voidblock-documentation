# Codice e datapack

## Avvio

```mcfunction
# Scrive un messaggio di avvio a tutti i giocatori
tellraw @a {"text":"Voidblock caricato","color":"green"}
# Crea il timer principale utilizzato dalla mappa
scoreboard objectives add voidblock.timer dummy
```

## Ciclo principale

```mcfunction
# Incrementa il timer per ogni giocatore
execute as @a run scoreboard players add @s voidblock.timer 1
# Assegna la ricompensa dopo 12000 tick
execute as @a[scores={voidblock.timer=12000}] run function voidblock:mechanics/hourly_reward
```

## Esempio in gioco

<figure class="docs-screenshot">
  <img src="../images/posts/Voidblock/Logo%20Voidblock%207.0.0.webp" alt="Logo Voidblock 7.0.0">
  <figcaption>Voidblock 7.0.0 LTS per Minecraft 1.21.11.</figcaption>
</figure>
