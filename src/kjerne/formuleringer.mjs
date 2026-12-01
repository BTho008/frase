// Ferdige formuleringer etter situasjon. Feltet «plass» er biten du bytter ut selv.
import { tolkEksempel } from './smaaord.mjs';
const RAA = `
## Si hva du mener
Jeg mener at / det er viktig => Creo que / es importante
Jeg tror ikke at / det er sant => No creo que / sea verdad | Etter nektet mening kommer konjunktiv: sea, ikke es.
Jeg er enig / med deg => Estoy de acuerdo / contigo
Jeg er uenig / fordi / det er for dyrt => No estoy de acuerdo / porque / es demasiado caro
Etter min mening / er det / en god idé => En mi opinión, / es / una buena idea
Det virker på meg / som om det er lett => Me parece / que es fácil
Jeg foretrekker / å bo / i byen => Prefiero / vivir / en la ciudad
## Binde sammen en tekst
Først / vil jeg / snakke om / skolen => Primero, / voy a / hablar de / la escuela
Deretter / skal jeg / forklare / hvorfor => Después, / voy a / explicar / por qué
På den ene siden / er det / bra, / på den andre siden / er det / dyrt => Por un lado, / es / bueno; / por otro, / es / caro
For det første / er det / billig => En primer lugar, / es / barato
I motsetning til / Norge / er Spania / varmt => A diferencia de / Noruega, / España es / un país cálido
Derfor / mener jeg at / det er nødvendig => Por eso / creo que / es necesario
Til slutt / vil jeg / si at … => Por último, / quiero / decir que …
Kort sagt / er det / en god bok => En resumen, / es / un buen libro
## Presentere deg
Jeg heter / Ana => Me llamo / Ana
Jeg er / sytten år => Tengo / diecisiete años | Alder: tener (ha), ikke ser (være).
Jeg kommer / fra Norge => Soy / de Noruega
Jeg har lært / spansk / i to år => Aprendo / español / desde hace dos años | Det varer fortsatt, derfor presens på spansk.
På fritiden / liker jeg / å spille fotball => En mi tiempo libre / me gusta / jugar al fútbol
Hyggelig / å møte deg => Encantado / de conocerte | En jente eller kvinne sier encantada.
## Mat og kafé
Jeg vil gjerne ha / en kaffe => Quisiera / un café | Quisiera er høfligere enn quiero.
Kan vi få / regningen? => ¿Nos trae / la cuenta, por favor?
Et bord / til to => Una mesa / para dos
Hva / anbefaler du? => ¿Qué / recomienda?
Jeg er / allergisk / mot nøtter => Soy / alérgico / a los frutos secos
Det smaker / kjempegodt => Está / buenísimo | Om smak brukes estar.
Uten / is, / takk => Sin / hielo, / por favor
## Finne fram
Hvor / er / togstasjonen? => ¿Dónde / está / la estación de tren?
Hvordan / kommer jeg / til sentrum? => ¿Cómo / llego / al centro?
Finnes det / en bank / i nærheten? => ¿Hay / un banco / cerca?
Gå / rett fram / og ta til venstre => Siga / todo recto / y gire a la izquierda
Når / går / toget? => ¿A qué hora / sale / el tren?
En billett / til Madrid, / takk => Un billete / para Madrid, / por favor
## Spørre og be om hjelp
Kan du / hjelpe meg? => ¿Puedes / ayudarme?
Kan du / gjenta det, / er du snill? => ¿Puedes / repetirlo, / por favor?
Jeg forstår / ikke => 2:No / 1:entiendo
Hva betyr / dette ordet? => ¿Qué significa / esta palabra?
Hvordan sier man / «takk» / på spansk? => ¿Cómo se dice / «takk» / en español?
Snakk / litt saktere => Habla / un poco más despacio
Vet du / om / det er åpent? => ¿Sabes / si / está abierto?
## Fortelle hva som skjedde
I går / var jeg / på kino => Ayer / fui / al cine
Da / jeg var liten / bodde vi / i Bergen => Cuando / era pequeño, / vivíamos / en Bergen | Bakgrunn i fortid: imperfektum.
Jeg leste / da / telefonen / ringte => Leía / cuando / 4:sonó / 3:el teléfono | Imperfektum for det som pågikk, preteritum for det som skjedde.
Plutselig / begynte det / å regne => De repente / empezó / a llover
Jeg har / aldri / vært / i Mexico => 2:Nunca / 1:he / 3:estado / 4:en México
Etter at / vi hadde spist, / gikk vi / en tur => Después de / comer, / dimos / un paseo
## Ønsker og planer
Jeg har lyst til / å reise => Tengo ganas de / viajar
Neste år / skal jeg / studere / i Spania => El año que viene / voy a / estudiar / en España
Jeg håper at / du får det bra => Espero que / te vaya bien | Espero que krever konjunktiv.
Jeg vil at / du skal / komme => Quiero que / 3:vengas | «skal komme» ligger i konjunktivformen vengas.
Hvis jeg kunne, / ville jeg / bodd / ved havet => Si pudiera, / viviría / junto al mar
Jeg gleder meg til / sommeren => Tengo muchas ganas de que / llegue el verano
## Melding og e-post
Hei, / hvordan går det? => Hola, / ¿qué tal?
Kjære / Ana => Querida / Ana
Takk for / meldingen din => Gracias por / tu mensaje
Beklager / at jeg svarer sent => Perdona / que responda tarde
Jeg skriver / for å / spørre om / prisen => Escribo / para / preguntar por / el precio
Jeg ser fram til / å høre fra deg => Espero / tener noticias tuyas
Vennlig hilsen => Un cordial saludo
Klem => Un abrazo
`;
export const TEMA = [];
for (const l of RAA.trim().split('\n')) {
  if (l.startsWith('## ')) TEMA.push({ navn: l.slice(3), linjer: [] });
  else { const [s, tips] = l.split(' | '); TEMA.at(-1).linjer.push({ ...tolkEksempel(s), tips: tips || '' }); }
}
