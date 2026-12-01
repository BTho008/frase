// Bindeord, preposisjoner, spørreord, adverb. Felt: norsk ; spansk ; ordklasse ; mønster ; merknad
// Deretter eksempler: «nb-biter / ... => es-biter / ...». Biter er koblet etter plass; «2:bit» overstyrer.
const RAA = `
# fordi;porque;conj;årsak: … porque + setning;Porque (ett ord) = fordi. ¿Por qué? (to ord, aksent) = hvorfor.
Jeg blir hjemme / fordi / jeg er syk => Me quedo en casa / porque / estoy enfermo
Hun lærer spansk / fordi / hun elsker Spania => Aprende español / porque / le encanta España
# hvorfor;por qué;adv;¿Por qué + verb …?;To ord og aksent når det er et spørsmål, også indirekte.
Hvorfor / lærer / du / spansk? => ¿Por qué / aprendes / (tú) / español?
Jeg vet ikke / hvorfor / han / dro => No sé / por qué / (él) / se fue
# selv om;aunque;conj;aunque + indikativ (fakta) / + konjunktiv (tenkt);Er det et faktum, bruk indikativ. Er det en tenkt eller uviktig sak, bruk konjunktiv.
Vi går ut / selv om / det regner => Salimos / aunque / llueve
Vi går ut / selv om / det skulle regne => Saldremos / aunque / llueva
# når;cuando;conj;cuando + indikativ (vane/fortid) / + konjunktiv (framtid);Om noe som ikke har skjedd ennå, må verbet stå i konjunktiv.
Jeg leser / når / jeg har tid => Leo / cuando / tengo tiempo
Ring meg / når / du kommer fram => Llámame / cuando / llegues
# når;cuándo;adv;¿Cuándo + verb?;Aksent fordi det er et spørsmål.
Når / begynner / filmen? => ¿Cuándo / empieza / la película?
# da;cuando;conj;cuando + preteritum eller imperfektum;Imperfektum for bakgrunn, preteritum for det som skjedde.
Da / jeg var liten / bodde jeg / i Bergen => Cuando / era pequeño / vivía / en Bergen
Jeg sov / da / du ringte => Dormía / cuando / llamaste
# hvis;si;conj;si + presens, … presens/futurum;Aldri konjunktiv presens rett etter si. Uvirkelig: si + imperfektum konjunktiv, … kondisjonalis.
Hvis / jeg har tid / kommer jeg => Si / tengo tiempo / iré
Hvis / jeg hadde tid / ville jeg reist => Si / tuviera tiempo / viajaría
# at;que;conj;verb + que + setning;På norsk kan «at» sløyfes. Que kan aldri sløyfes.
Jeg tror / (at) / han kommer => Creo / que / viene
Jeg håper / (at) / du kommer => Espero / que / vengas
# men;pero;conj;… pero …;Etter nektelse, når du retter noe, brukes sino: no es rojo, sino azul.
Jeg vil, / men / jeg kan ikke => Quiero, / pero / no puedo
# men (tvert imot);sino;conj;no A, sino B;Brukes bare etter nektelse, når B erstatter A. Foran bøyd verb: sino que.
Bilen / er ikke / rød, / men / blå => El coche / no es / rojo, / sino / azul
# og;y;conj;A y B;Blir e foran i-lyd: padres e hijos.
Brød / og / vann => Pan / y / agua
Foreldre / og / barn => Padres / e / hijos
# eller;o;conj;A o B;Blir u foran o-lyd: siete u ocho.
Te / eller / kaffe? => ¿Té / o / café?
Sju / eller / åtte => Siete / u / ocho
# for å;para;prep;para + infinitiv;Mål eller hensikt. Er det ulike subjekt, bruk para que + konjunktiv.
Jeg sparer / for å / kjøpe en bil => Ahorro / para / comprar un coche
Jeg ringer / for at / du skal komme => Llamo / para que / vengas
# for;para;prep;para + mottaker / mål / frist;PARA peker framover: mottaker, mål, frist. POR peker bakover: årsak, bytte, vei.
Gaven / er / for / deg => El regalo / es / para / ti
Det er / for / mandag => Es / para / el lunes
# på grunn av;por;prep;por + årsak;POR brukes om årsak, pris/bytte, vei gjennom og middel.
Vi ble hjemme / på grunn av / regnet => Nos quedamos en casa / por / la lluvia
Takk / for / hjelpen => Gracias / por / la ayuda
# i (tidsrom);desde hace;prep;presens + desde hace + tidsrom;Varer det fortsatt, bruker spansk PRESENS der norsk har «har bodd».
Jeg har bodd / her / i / fem år => Vivo / aquí / desde hace / cinco años
# for … siden;hace;prep;hace + tid + (que) + preteritum;Hace står foran tiden, ikke bak.
Jeg kom / for / to år / 2:siden => Llegué / 2:hace / 3:dos años
# siden;desde;prep;desde + tidspunkt;Tidspunkt: desde. Tidsrom: desde hace.
Jeg har ventet / siden / klokka to => Espero / desde / las dos
# til;hasta;prep;hasta + tid/sted;
Butikken er åpen / til / klokka ni => La tienda está abierta / hasta / las nueve
# til (retning);a;prep;a + sted;a + el smelter sammen til al.
Vi reiser / til / Spania => Viajamos / a / España
Jeg går / til / parken => Voy / al / parque
# fra;de;prep;de + sted;de + el smelter sammen til del.
Jeg er / fra / Norge => Soy / de / Noruega
Boka / til / læreren => El libro / del / profesor
# i;en;prep;en + sted;En dekker både i og på.
Vi bor / i / Oslo => Vivimos / en / Oslo
Boka ligger / på / bordet => El libro está / en / la mesa
# på;en;prep;en + sted;På bordet = en la mesa eller sobre la mesa.
Koppen står / på / bordet => La taza está / en / la mesa
# med;con;prep;con + person/ting;Con + mí = conmigo, con + ti = contigo.
Jeg bor / med / en venn => Vivo / con / un amigo
Kommer du / med meg? => ¿Vienes / conmigo?
# uten;sin;prep;sin + substantiv / infinitiv;
Kaffe / uten / sukker => Café / sin / azúcar
Han gikk / uten / å si noe => Se fue / sin / decir nada
# om;sobre;prep;sobre + tema;
En bok / om / Spania => Un libro / sobre / España
# mellom;entre;prep;entre A y B;Etter entre brukes tú og yo, ikke ti og mí.
Det er / mellom / deg og meg => Es / entre / tú y yo
# før;antes de;prep;antes de + infinitiv/substantiv;Nytt subjekt: antes de que + konjunktiv.
Vask hendene / før / du spiser => Lávate las manos / antes de / comer
# etter;después de;prep;después de + infinitiv/substantiv;
Etter / middagen / leser jeg => Después de / la cena / leo
# under;debajo de;prep;debajo de + sted;
Katten er / under / bordet => El gato está / debajo de / la mesa
# foran;delante de;prep;delante de + sted;
Bilen står / foran / huset => El coche está / delante de / la casa
# bak;detrás de;prep;detrás de + sted;
Hagen er / bak / huset => El jardín está / detrás de / la casa
# ved siden av;al lado de;prep;al lado de + sted;
Banken ligger / ved siden av / skolen => El banco está / al lado de / la escuela
# nær;cerca de;prep;cerca de + sted;
Jeg bor / nær / stranda => Vivo / cerca de / la playa
# mens;mientras;conj;mientras + setning;
Hun synger / mens / hun lager mat => Canta / mientras / cocina
# derfor;por eso;adv;Por eso + setning;Ordstillingen er vanlig på spansk. Norsk snur (V2).
Det regner. / Derfor / blir / jeg / hjemme => Llueve. / Por eso / me quedo / (yo) / en casa
# likevel;sin embargo;adv;Sin embargo, + setning;
Han er rik. / Likevel / er han ikke lykkelig => Es rico. / Sin embargo, / 3:no es feliz
# dessuten;además;adv;Además, + setning;
Det er billig. / Dessuten / er det / godt => Es barato. / Además, / está / rico
# i tillegg;además;adv;Además, + setning;
Det er billig. / I tillegg / er det / godt => Es barato. / Además, / está / rico
# altså;entonces;adv;Entonces, + setning;
Da / går vi => Entonces / nos vamos
# alltid;siempre;adv;siempre + verb;Står oftest foran verbet.
Hun / kommer / alltid / for sent => (Ella) / 3:siempre / 2:llega / 4:tarde
# aldri;nunca;adv;nunca + verb  eller  no + verb + nunca;Står nunca etter verbet, må du ha no foran.
Jeg / drikker / aldri / kaffe => (Yo) / 3:nunca / 2:bebo / 4:café
Jeg / drikker / aldri / kaffe => (Yo) / 3:no / 2:bebo / 3:nunca / 4:café
# også;también;adv;también + verb;Nektende: tampoco.
Jeg / vil / også / komme => Yo / 3:también / 2:quiero / 4:ir
# heller ikke;tampoco;adv;tampoco + verb;
Jeg / vet / det / heller ikke => Yo / 4:tampoco / 3:lo / 2:sé
# ingenting;nada;pron;no + verb + nada;Dobbel nektelse er riktig på spansk.
Jeg / vet / ingenting => (Yo) / 3:no / 2:sé / 3:nada
# noe;algo;pron;algo + de/que/adjektiv;
Vil du / ha / noe? => ¿Quieres / (tomar) / algo?
# ingen;nadie;pron;no + verb + nadie  eller  nadie + verb;
Ingen / vet / det => Nadie / 3:lo / 2:sabe
# noen;alguien;pron;alguien + verb;
Noen / banker / på døra => Alguien / llama / a la puerta
# allerede;ya;adv;ya + verb;Ya no = ikke lenger.
Jeg / har / allerede / spist => (Yo) / 3:ya / 2:he / 4:comido
Han / bor / ikke / lenger / her => (Él) / 4:ya / 3:no / 2:vive / 5:aquí
# fortsatt;todavía;adv;todavía + verb;Todavía no = ikke ennå.
Hun / sover / fortsatt => (Ella) / 3:todavía / 2:duerme
Han / har / ikke / kommet / ennå => 5:Todavía / 3:no / 2:ha / 4:llegado
# bare;solo;adv;solo + det som begrenses;
Jeg har / bare / fem minutter => Tengo / solo / cinco minutos
# veldig;muy;adv;muy + adjektiv/adverb;Muy foran adjektiv. Mucho ved verb og substantiv.
Boka / er / veldig / god => El libro / es / muy / bueno
# mye;mucho;adv;verb + mucho;Foran substantiv bøyes det: mucho, mucha, muchos, muchas.
Jeg leser / mye => Leo / mucho
Jeg har / mye / vann => Tengo / mucha / agua
# mange;muchos;det;muchos/muchas + flertall;Bøyes i kjønn.
Jeg har / mange / venner => Tengo / muchos / amigos
Hun har / mange / venninner => Tiene / muchas / amigas
# for mye;demasiado;adv;demasiado + adjektiv / verb + demasiado;
Den / er / for / dyr => (Eso) / es / demasiado / caro
# nok;suficiente;adj;suficiente + substantiv;
Vi har / nok / tid => Tenemos / suficiente / tiempo
# nesten;casi;adv;casi + …;
Det er / nesten / ferdig => Está / casi / terminado
# kanskje;quizás;adv;quizás + konjunktiv (usikkert) / indikativ;A lo mejor tar alltid indikativ.
Kanskje / kommer / hun / i morgen => Quizás / venga / (ella) / mañana
# nettopp;acabar de;adv;acabar de + infinitiv;Norsk adverb blir verb på spansk.
Jeg / har / nettopp / spist => (Yo) / 3:acabo de / 4:comer
# igjen;otra vez;adv;verb + otra vez  eller  volver a + infinitiv;
Prøv / igjen => Inténtalo / otra vez
# her;aquí;adv;verb + aquí;
Jeg bor / her => Vivo / aquí
# der;allí;adv;verb + allí;Ahí = der (nær deg), allí = der borte.
Boka er / der => El libro está / allí
# nå;ahora;adv;ahora + setning;
Jeg kan ikke / nå => No puedo / ahora
# i dag;hoy;adv;hoy + setning;
Hva gjør du / i dag? => ¿Qué haces / hoy?
# i morgen;mañana;adv;mañana + setning;
Vi sees / i morgen => Nos vemos / mañana
# i går;ayer;adv;ayer + preteritum;Avsluttet tid gir preteritum.
I går / spiste / jeg / fisk => Ayer / comí / (yo) / pescado
# hva;qué;pron;¿Qué + verb?;Hva er (definisjon) = qué es. Hva er (hvilken) = cuál es.
Hva / gjør / du? => ¿Qué / haces / (tú)?
Hva / er / navnet ditt? => ¿Cuál / es / tu nombre?
# hvem;quién;pron;¿Quién + verb?;Flertall: quiénes.
Hvem / er / hun? => ¿Quién / es / ella?
# hvor;dónde;adv;¿Dónde + verb?;Retning: ¿adónde? Opphav: ¿de dónde?
Hvor / er / toalettet? => ¿Dónde / está / el baño?
Hvor / er / du / 1:fra? => ¿De dónde / eres / (tú)?
# hvordan;cómo;adv;¿Cómo + verb?;
Hvordan / har / du / 2:det? => ¿Cómo / estás / (tú)?
# hvor mye;cuánto;adv;¿Cuánto + verb?;Foran substantiv bøyes det: cuánta, cuántos, cuántas.
Hvor mye / koster / det? => ¿Cuánto / cuesta / (eso)?
# hvilken;cuál;pron;¿Cuál + verb? / ¿Qué + substantiv?;
Hvilken / vil / du / 2:ha? => ¿Cuál / quieres / (tú)?
# som;que;pron;substantiv + que + setning;Que kan aldri sløyfes. Etter preposisjon om personer: quien.
Boka / som / jeg leser => El libro / que / leo
Jenta / jeg / snakker / med => La chica / 4:con quien / 3:hablo / 2:(yo)
# det finnes;hay;verb;hay + ubestemt;Hay er likt i entall og flertall. Bestemt sted: estar.
Det er / en kafé / her => Hay / un café / aquí
Det er / mange folk => Hay / mucha gente
# ikke;no;adv;no + (pronomen) + verb;No står rett foran verbet og pronomenene. Norsk «ikke» står etter verbet.
Jeg / forstår / ikke => (Yo) / 3:no / 2:entiendo
Jeg / liker / det / ikke => 4:No / 1:me / 2:gusta / 3:(eso)
# så … som;tan … como;adv;tan + adjektiv + como;Med substantiv: tanto/a/os/as … como.
Hun er / like / høy / som / meg => Es / tan / alta / como / yo
# enn;que;conj;más/menos + adjektiv + que;Foran tall: más de.
Han er / eldre / enn / meg => Es / mayor / que / yo
# ifølge;según;prep;según + kilde;
Ifølge / læreren / er det / lett => Según / el profesor / es / fácil
# i stedet for;en vez de;prep;en vez de + infinitiv/substantiv;
Te / i stedet for / kaffe => Té / en vez de / café
# på den ene siden;por un lado;phrase;Por un lado … por otro (lado) …;
På den ene siden / er det / dyrt, / på den andre siden / er det / bra => Por un lado / es / caro, / por otro / es / bueno
# for eksempel;por ejemplo;adv;por ejemplo, …;
Jeg liker frukt, / for eksempel / epler => Me gusta la fruta, / por ejemplo / las manzanas
`;
const bit = (s) => s.trim().split(' / ').map((x, i) => { const m = x.match(/^(\d+):(.*)$/); return m ? { k: +m[1], t: m[2] } : { k: i + 1, t: x }; });
export const tolkEksempel = (l) => { const [a, b] = l.split(' => '); return { nb: bit(a), es: bit(b) }; };
export const SMAA = [];
for (const l of RAA.trim().split('\n')) {
  if (l.startsWith('# ')) { const [nb, es, pos, monster, merknad] = l.slice(2).split(';'); SMAA.push({ nb, es, pos, monster, merknad: merknad || '', eks: [] }); }
  else SMAA.at(-1).eks.push(tolkEksempel(l));
}
// Oppslagsformen: uten parentes, og uten «…» i delte uttrykk
const OPPSLAG = { 'for … siden': 'siden', 'så … som': 'like', 'tan … como': 'tan' };
export const oppslag = w => OPPSLAG[w] || w.replace(/ \(.*\)/, '');
export const finnSmaa = (nb, es) => SMAA.filter(s => oppslag(s.nb) === nb && oppslag(s.es) === es);
