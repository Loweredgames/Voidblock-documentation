# Risoluzione problemi - Minecraft 26.2

## Prima diagnosi

| Segnale | Azione | Verifica |
| --- | --- | --- |
| Errore all'avvio | Controllare Minecraft 26.2 | Versione corretta nel launcher |
| Datapack assente | Controllare `pack.mcmeta` | `/datapack list` |
| Ricetta mancante | Controllare JSON e namespace | `/reload` |
| Texture errata | Controllare resource pack | Risorsa riavviata |

## Procedura consigliata

1. Chiudi il mondo.
2. Fai una copia della cartella `saves`.
3. Apri il mondo con Voidblock 7.3.1.
4. Controlla i log prima di modificare i file.
5. Riapplica una sola modifica alla volta.

```mcfunction
/datapack list
/reload
/function voidblock:load
```
