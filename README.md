# Frase

Norsk–spansk ordbok for Mac og Windows. Slår opp ord, viser hvordan ordet settes inn i en setning, og forklarer hvorfor setningen bygges slik.

## Installere

### Last ned

| | |
|---|---|
| **Mac** (Intel og Apple Silicon) | [**Last ned Frase for Mac**](https://github.com/BTho008/frase/releases/latest/download/Frase-Mac.dmg), åpne fila og dra Frase til Programmer |
| **Windows** (64-bit) | [**Last ned Frase for Windows**](https://github.com/BTho008/frase/releases/latest/download/Frase-Windows.exe) og dobbeltklikk. Den installerer og starter seg selv, uten administrator |

Appen er ikke signert med betalt utviklersertifikat, så systemet kan advare første gang. Mac: Systeminnstillinger > Personvern og sikkerhet > **Åpne likevel**. Windows: **Mer info** > **Kjør likevel**.

### Eller med én kommando

Laster ned, sjekker sjekksummen, installerer og starter. Samme kommando oppdaterer senere.

**Mac** (lim inn i Terminal):

```sh
curl -fsSL https://raw.githubusercontent.com/BTho008/frase/main/install.sh | sh
```

**Windows** (lim inn i PowerShell):

```powershell
irm https://raw.githubusercontent.com/BTho008/frase/main/install.ps1 | iex
```

## Utvikle

- `npm install`, `npm start` (appen) eller `npm run dev` (i nettleser, port 4173)
- `npm test` kjører grammatikktestene og bygger setninger for alle norske oppslagsord
- `npm run bygg` lager Mac- og Windows-filene i `ferdig/` (Mac må bygges på Mac)
- Ny versjon: øk `version` i `package.json` og push til `main`. GitHub bygger, installerer og starter appen på ekte Mac og Windows, og publiserer den hvis alt virker.

| Mappe | Innhold |
|---|---|
| `src/kjerne` | Håndskrevet innhold: verb, småord, adjektiv, formuleringer. Her legger du til mer. |
| `src/grammatikk` | Bøyning og setningsbygging for norsk og spansk |
| `src/ui` | Grensesnittet |
| `data-build` | Lager `resources/ordbok.db` av åpne data |

Etter endringer i `src/kjerne` som gir nye ordpar: kjør `node data-build/1b_eksporter_kjerne.mjs` og `python3 data-build/2_bygg_database.py <datamappe> resources/ordbok.db`. Datamappa må inneholde filene fra kaikki.org, Tatoeba og FrequencyWords, og `pairs.jsonl` fra `1_hent_par.py`.

## Kilder og lisenser

Koden er lisensiert under MIT (se `LICENSE`). Ordboksdataene har egne vilkår:

`resources/ordbok.db` er avledet av Wiktionary via kaikki.org (CC BY-SA 4.0), Tatoeba (CC BY 2.0 FR) og FrequencyWords (CC BY-SA 4.0). Databasen må deles videre på samme vilkår (CC BY-SA 4.0). Ingen data kommer fra Clarify.
