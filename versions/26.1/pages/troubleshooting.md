# Risoluzione problemi - Minecraft 26.1

## Controlli essenziali

- Usa Voidblock 7.3.0 con Minecraft 26.1.
- Mantieni una copia del mondo.
- Verifica le cartelle `datapacks/voidblock/data/voidblock`.
- Controlla che datapack e risorse siano attivi.

## Diagnostica

```mcfunction
/datapack list
/reload
/function voidblock:load
```

| Problema | Prima verifica | Successiva verifica |
| --- | --- | --- |
| Mondo non avviabile | Release Minecraft | Integrità dei file |
| Funzione assente | Namespace | Percorso della funzione |
| Ricetta assente | JSON | Ricaricamento datapack |
