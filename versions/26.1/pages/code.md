# Codice e datapack - Minecraft 26.1

```mcfunction
# Avvio della mappa
function voidblock:start

# Controllo dello stato del giocatore
execute as @a run scoreboard players add @s voidblock.state 1

# Ricarica il checkpoint quando necessario
execute as @a[scores={voidblock.state=600}] run function voidblock:checkpoint
```
