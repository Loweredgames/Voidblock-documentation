# Risoluzione problemi - Minecraft 26.3

## Controllo rapido

Prima di modificare file o reinstallare la mappa, verifica i dati essenziali.

| Controllo | Verifica | Risultato atteso |
| --- | --- | --- |
| Versione Minecraft | Launcher e selezione mondo | Java Edition 26.3 |
| Release Voidblock | Selettore della documentazione | Voidblock 7.3.3 |
| Datapack | `/datapack list` | `voidblock` attivo |
| Funzioni | `/function voidblock:load` | Nessun errore in chat o log |

## Prerequisiti

- Conserva una copia del mondo prima di ogni test.
- Usa la stessa versione del resource pack e del datapack.
- Se il mondo usa un server, controlla i log sia lato server sia lato client.

## Problemi comuni

### Il datapack non viene riconosciuto

1. Verifica che `pack.mcmeta` sia alla radice di `voidblock`.
2. Controlla che i namespace siano in `data/voidblock/`.
3. Esci dal mondo, rimuovi errori dei file JSON e riapri il mondo.

### Una funzione non viene trovata

```mcfunction
function voidblock:load
datapack list
datapack disable "file/voidblock"
datapack enable "file/voidblock" after "minecraft"
```

### Una ricetta non compare

- Verifica il nome dell'oggetto nel campo `result`.
- Controlla che la griglia JSON corrisponda al pattern.
- Ricarica i datapack con `/reload`.
- Cerca l'ID finale nel log della console.

<div class="docs-callout">
<p><strong>Diagnostica:</strong> conserva la prima pagina dell'errore, il file interessato e la versione esatta. Questi dati rendono la segnalazione riproducibile.</p>
</div>

## Sequenza consigliata

1. Fai una copia del mondo.
2. Riavvia Minecraft.
3. Attiva un solo datapack alla volta.
4. Esegui i comandi in singolo giocatore.
5. Verifica log e scoreboard.
6. Testa la procedura su una copia pulita.

## Risorse utili

- [Documentazione Fabric](https://docs.fabricmc.net/)
- [Wiki Modded Minecraft](https://moddedmc.wiki/it/project/oritech/latest/docs)
