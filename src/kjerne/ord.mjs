// Adjektiv: norsk ; spansk ; kopula (ser/estar/begge) ; plassering (e=etter, f=foran) ; merknad
const ADJ_RAA = `
stor;grande;ser;e;Foran substantivet blir det gran og betyr ofte «flott»: una gran idea.
liten;pequeño;ser;e;
god;bueno;begge;e;Foran hankjønn entall: buen. Ser bueno = god av natur. Estar bueno = smaker godt. Om ting som er velgjort, sier du bra = bien med estar.
dårlig;malo;begge;e;Foran hankjønn entall: mal. Ser malo = slem/dårlig. Estar malo = syk.
ny;nuevo;ser;e;Foran substantivet betyr det «ny for meg», etter betyr det «helt ny».
gammel;viejo;ser;e;Om ting og dyr. Om personer er mayor høfligere.
ung;joven;ser;e;Flertall får aksent: jóvenes.
pen;guapo;ser;e;Om personer. Om ting: bonito.
fin;bonito;ser;e;Lindo er vanlig i Latin-Amerika.
vakker;hermoso;ser;e;
stygg;feo;ser;e;
høy;alto;ser;e;
lav;bajo;ser;e;
lang;largo;ser;e;Falsk venn: largo betyr lang, ikke stor.
kort;corto;ser;e;
billig;barato;ser;e;
dyr;caro;ser;e;
lett;fácil;ser;e;Lett (å gjøre) = fácil. Lett (vekt) = ligero.
vanskelig;difícil;ser;e;
viktig;importante;ser;e;
snill;simpático;ser;e;Falsk venn: simpático betyr hyggelig.
hyggelig;agradable;ser;e;
morsom;divertido;ser;e;
kjedelig;aburrido;begge;e;Ser aburrido = være kjedelig. Estar aburrido = kjede seg.
interessant;interesante;ser;e;
rik;rico;begge;e;Ser rico = rik. Estar rico = smake godt.
fattig;pobre;ser;e;Foran substantivet betyr det «stakkars».
smart;inteligente;ser;e;
flink;listo;begge;e;Ser listo = smart. Estar listo = klar.
klar;listo;estar;e;Estar listo = klar. Ser listo = smart.
glad;contento;estar;e;Contento tar estar. Feliz kan ta begge.
lykkelig;feliz;begge;e;Flertall: felices.
trist;triste;estar;e;
sint;enfadado;estar;e;Enojado i Latin-Amerika.
trøtt;cansado;estar;e;
sliten;cansado;estar;e;
syk;enfermo;estar;e;
frisk;sano;estar;e;
opptatt;ocupado;estar;e;
åpen;abierto;estar;e;Resultat av en handling, derfor estar.
stengt;cerrado;estar;e;
full;lleno;estar;e;Full av = lleno de. Beruset = borracho.
tom;vacío;estar;e;
ødelagt;roto;estar;e;
død;muerto;estar;e;Tar estar selv om tilstanden er varig.
levende;vivo;estar;e;
nervøs;nervioso;estar;e;
varm;caliente;estar;e;Ting er caliente. Om vær: hace calor. Om deg selv: tengo calor.
kald;frío;estar;e;Om vær: hace frío. Om deg selv: tengo frío.
ren;limpio;estar;e;
skitten;sucio;estar;e;
gift;casado;estar;e;
rød;rojo;ser;e;
blå;azul;ser;e;Likt i hankjønn og hunkjønn. Flertall: azules.
grønn;verde;begge;e;Estar verde = umoden.
gul;amarillo;ser;e;
svart;negro;ser;e;
hvit;blanco;ser;e;
norsk;noruego;ser;e;Nasjonalitet skrives med liten bokstav.
spansk;español;ser;e;Nasjonalitet skrives med liten bokstav.
sterk;fuerte;ser;e;
svak;débil;ser;e;
rask;rápido;ser;e;
langsom;lento;ser;e;
sikker;seguro;begge;e;Ser seguro = trygg. Estar seguro (de) = være sikker på.
farlig;peligroso;ser;e;
mulig;posible;ser;e;Es posible que + konjunktiv.
umulig;imposible;ser;e;
nødvendig;necesario;ser;e;Es necesario que + konjunktiv.
stille;tranquilo;estar;e;
alene;solo;estar;e;
første;primero;ser;f;Foran hankjønn entall: primer.
siste;último;ser;f;Står foran substantivet.
`;
export const ADJ = ADJ_RAA.trim().split('\n').map(l => { const [nb, es, kopula, plass, merknad] = l.split(';'); return { nb, es, kopula, plass, merknad }; });
export const finnAdj = (nb, es) => ADJ.find(a => a.nb === nb && a.es === es) || ADJ.find(a => a.es === es);

// Substantiv som brukes i adjektivsetninger. nb-former: ubestemt, bestemt, ub. flertall, best. flertall.
export const NAVN = [
  { nb: ['bil', 'bilen', 'biler', 'bilene'], gnb: 'm', es: ['coche', 'coches'], ges: 'm' },
  { nb: ['hus', 'huset', 'hus', 'husene'], gnb: 'n', es: ['casa', 'casas'], ges: 'f' },
  { nb: ['bok', 'boka', 'bøker', 'bøkene'], gnb: 'f', es: ['libro', 'libros'], ges: 'm' },
  { nb: ['by', 'byen', 'byer', 'byene'], gnb: 'm', es: ['ciudad', 'ciudades'], ges: 'f' },
  { nb: ['problem', 'problemet', 'problemer', 'problemene'], gnb: 'n', es: ['problema', 'problemas'], ges: 'm' },
  { nb: ['gutt', 'gutten', 'gutter', 'guttene'], gnb: 'm', es: ['chico', 'chicos'], ges: 'm', per: 1 },
  { nb: ['jente', 'jenta', 'jenter', 'jentene'], gnb: 'f', es: ['chica', 'chicas'], ges: 'f', per: 1 },
  { nb: ['katt', 'katten', 'katter', 'kattene'], gnb: 'm', es: ['gato', 'gatos'], ges: 'm' },
];
// Adjektiv som kan settes inn rundt et substantiv: bøyde norske former + spansk grunnform
export const SETT_ADJ = {
  ting: [['stor', 'stort', 'store', 'grande'], ['ny', 'nytt', 'nye', 'nuevo'], ['rød', 'rødt', 'røde', 'rojo'], ['dyr', 'dyrt', 'dyre', 'caro'], ['viktig', 'viktig', 'viktige', 'importante'], ['vanskelig', 'vanskelig', 'vanskelige', 'difícil']],
  person: [['ung', 'ungt', 'unge', 'joven'], ['snill', 'snilt', 'snille', 'simpático'], ['norsk', 'norsk', 'norske', 'noruego'], ['ny', 'nytt', 'nye', 'nuevo'], ['sliten', 'slitent', 'slitne', 'cansado']],
};
// Rettelser: riktig førstevalg for svært vanlige ord
export const RETT = [
  ['verb', ['like'], ['gustar']], ['verb', ['elske'], ['amar', 'querer', 'encantar']], ['verb', ['gå'], ['ir', 'andar', 'caminar']], ['verb', ['ha'], ['tener', 'haber']],
  ['verb', ['være'], ['ser', 'estar']], ['verb', ['ville'], ['querer']], ['verb', ['kunne'], ['poder', 'saber']], ['verb', ['måtte'], ['tener que', 'deber']], ['verb', ['skulle'], ['ir a', 'deber']], ['verb', ['burde'], ['deber', 'debería']],
  ['verb', ['få'], ['recibir', 'conseguir', 'obtener']], ['verb', ['bli'], ['quedarse', 'ponerse', 'hacerse', 'volverse', 'convertirse en']], ['verb', ['se'], ['ver', 'mirar']], ['verb', ['ta'], ['tomar', 'coger']], ['verb', ['la'], ['dejar']],
  ['verb', ['synes'], ['creer', 'parecer', 'opinar']], ['verb', ['tro'], ['creer']], ['verb', ['tenke'], ['pensar']], ['verb', ['mene'], ['opinar', 'creer', 'querer decir']], ['verb', ['komme'], ['venir', 'llegar']], ['verb', ['gjøre'], ['hacer']],
  ['adv', ['bra'], ['bien']], ['adj', ['bra'], ['bueno']], ['adj', ['god'], ['bueno']], ['adj', ['glad'], ['contento', 'alegre', 'feliz']], ['adj', ['ferdig'], ['listo', 'terminado']], ['adj', ['sulten'], ['hambriento']], ['adj', ['tørst'], ['sediento']],
  ['intj', ['hei'], ['hola']], ['intj', ['takk'], ['gracias']], ['intj', ['unnskyld'], ['perdón', 'disculpe']], ['intj', ['ja'], ['sí']], ['intj', ['nei'], ['no']], ['intj', ['ha det'], ['adiós', 'hasta luego']], ['phrase', ['vær så snill'], ['por favor']], ['phrase', ['god morgen'], ['buenos días']], ['phrase', ['god natt'], ['buenas noches']],
  ['pron', ['jeg'], ['yo']], ['pron', ['du'], ['tú']], ['pron', ['han'], ['él']], ['pron', ['hun'], ['ella']], ['pron', ['vi'], ['nosotros', 'nosotras']], ['pron', ['dere'], ['vosotros', 'ustedes']], ['pron', ['de'], ['ellos', 'ellas']], ['pron', ['man'], ['se', 'uno']], ['pron', ['det'], ['eso', 'ello']],
  ['pron', ['min'], ['mi', 'mío']], ['pron', ['din'], ['tu', 'tuyo']], ['pron', ['sin'], ['su', 'suyo']], ['pron', ['meg'], ['me', 'mí']], ['pron', ['deg'], ['te', 'ti']], ['pron', ['seg'], ['se']],
  ['noun', ['telefon'], ['teléfono', 'móvil']], ['noun', ['mobil'], ['móvil', 'celular']], ['noun', ['datamaskin'], ['ordenador', 'computadora']], ['noun', ['bil'], ['coche', 'carro', 'auto']], ['noun', ['lekse'], ['deber', 'tarea']], ['noun', ['skole'], ['escuela', 'colegio']], ['noun', ['lærer'], ['profesor', 'maestro']], ['noun', ['lege'], ['médico', 'doctor']], ['noun', ['venn'], ['amigo']], ['noun', ['mat'], ['comida']], ['noun', ['uke'], ['semana']], ['noun', ['folk'], ['gente', 'pueblo']], ['noun', ['ting'], ['cosa']], ['noun', ['gang'], ['vez']], ['noun', ['hjelp'], ['ayuda']], ['noun', ['mann'], ['hombre', 'marido']], ['noun', ['kvinne'], ['mujer']], ['noun', ['barn'], ['niño', 'hijo']], ['noun', ['gutt'], ['chico', 'niño']], ['noun', ['jente'], ['chica', 'niña']], ['noun', ['mor'], ['madre']], ['noun', ['far'], ['padre']],
  ['prep', ['til'], ['a', 'para', 'hasta']],
  ['prep', ['for'], ['para', 'por']],
  ['prep', ['av'], ['de', 'por']],
  ['prep', ['med'], ['con']],
  ['prep', ['på'], ['en', 'sobre']],
  ['prep', ['i'], ['en']],
  ['prep', ['om'], ['sobre', 'de']],
  ['prep', ['mot'], ['hacia', 'contra']],
  ['prep', ['ved'], ['junto a', 'al lado de']],
  ['prep', ['rundt'], ['alrededor de']],
  ['prep', ['gjennom'], ['a través de', 'por']],
  ['prep', ['over'], ['sobre', 'encima de']],
  ['prep', ['under'], ['debajo de', 'bajo']],
  ['prep', ['hos'], ['en casa de', 'con']],
  ['prep', ['innen'], ['dentro de', 'antes de']],
  ['conj', ['og'], ['y', 'e']],
  ['conj', ['eller'], ['o', 'u']],
  ['conj', ['om'], ['si']],
  ['conj', ['enn'], ['que']],
  ['verb', ['kalle'], ['llamar']],
  ['verb', ['holde'], ['sostener', 'mantener', 'agarrar']],
  ['verb', ['stå'], ['estar de pie', 'estar']],
  ['verb', ['ligge'], ['estar', 'estar tumbado']],
  ['verb', ['sitte'], ['estar sentado']],
  ['verb', ['skje'], ['pasar', 'ocurrir', 'suceder']],
  ['verb', ['vente'], ['esperar']],
  ['verb', ['bety'], ['significar', 'querer decir']],
  ['verb', ['finnes'], ['existir', 'haber']],
  ['verb', ['treffe'], ['encontrar', 'conocer']],
  ['verb', ['slippe'], ['soltar']],
  ['verb', ['vise'], ['mostrar', 'enseñar']],
  ['verb', ['hente'], ['recoger', 'buscar']],
  ['verb', ['bo'], ['vivir']],
  ['verb', ['slå'], ['golpear', 'pegar']],
  ['verb', ['drepe'], ['matar']],
  ['verb', ['love'], ['prometer']],
  ['verb', ['ønske'], ['desear', 'querer']],
  ['verb', ['trenge'], ['necesitar']],
  ['verb', ['legge'], ['poner']],
  ['verb', ['sette'], ['poner', 'colocar']],
  ['verb', ['føle'], ['sentir']],
  ['verb', ['huske'], ['recordar', 'acordarse']],
  ['verb', ['kjøre'], ['conducir', 'manejar']],
  ['verb', ['snakke'], ['hablar']],
  ['verb', ['spille'], ['jugar', 'tocar']],
  ['verb', ['bruke'], ['usar', 'utilizar']],
  ['verb', ['skrive'], ['escribir']],
  ['verb', ['redde'], ['salvar']],
  ['verb', ['skjønne'], ['entender']],
  ['verb', ['slutte'], ['dejar', 'terminar']],
  ['verb', ['prøve'], ['intentar', 'probar']],
  ['verb', ['vokse'], ['crecer']],
  ['verb', ['tape'], ['perder']],
  ['verb', ['bestille'], ['pedir', 'reservar']],
  ['verb', ['handle'], ['comprar', 'actuar']],
  ['verb', ['feire'], ['celebrar']],
  ['verb', ['bygge'], ['construir']],
  ['verb', ['hilse'], ['saludar']],
  ['verb', ['passe'], ['cuidar', 'quedar bien']],
  ['verb', ['regne'], ['llover', 'calcular']],
  ['noun', ['sted'], ['lugar', 'sitio']],
  ['noun', ['vei'], ['camino', 'carretera']],
  ['noun', ['kveld'], ['noche', 'tarde']],
  ['noun', ['vær'], ['tiempo']],
  ['noun', ['jobb'], ['trabajo']],
  ['noun', ['slutt'], ['final', 'fin']],
  ['noun', ['verden'], ['mundo']],
  ['noun', ['natt'], ['noche']],
  ['noun', ['hjem'], ['hogar', 'casa']], ['prep', ['etter'], ['después de', 'tras']],
  ['noun', ['måte'], ['manera', 'modo']],
  ['noun', ['dag'], ['día']],
  ['noun', ['morgen'], ['mañana']],
  ['noun', ['måned'], ['mes']],
  ['noun', ['år'], ['año']],
  ['noun', ['time'], ['hora', 'clase']],
  ['noun', ['navn'], ['nombre']],
  ['noun', ['del'], ['parte']],
  ['noun', ['liv'], ['vida']],
  ['noun', ['tid'], ['tiempo']],
  ['noun', ['grunn'], ['razón', 'motivo']],
  ['noun', ['møte'], ['reunión', 'encuentro']],
  ['noun', ['prøve'], ['examen', 'prueba']],
  ['noun', ['søster'], ['hermana']],
  ['noun', ['bror'], ['hermano']],
  ['noun', ['sønn'], ['hijo']],
  ['noun', ['datter'], ['hija']],
  ['noun', ['familie'], ['familia']],
  ['noun', ['forelder'], ['padre']],
  ['noun', ['venninne'], ['amiga']],
  ['noun', ['kjæreste'], ['novio', 'novia']],
  ['noun', ['dyr'], ['animal']],
  ['noun', ['hund'], ['perro']],
  ['noun', ['katt'], ['gato']],
  ['noun', ['hus'], ['casa']],
  ['noun', ['leilighet'], ['piso', 'apartamento']],
  ['noun', ['rom'], ['habitación', 'cuarto']],
  ['noun', ['dør'], ['puerta']],
  ['noun', ['vindu'], ['ventana']],
  ['noun', ['bord'], ['mesa']],
  ['noun', ['stol'], ['silla']],
  ['noun', ['seng'], ['cama']],
  ['noun', ['klokke'], ['reloj']],
  ['noun', ['penge'], ['dinero']],
  ['noun', ['penger'], ['dinero']],
  ['noun', ['butikk'], ['tienda']],
  ['noun', ['gate'], ['calle']],
  ['noun', ['by'], ['ciudad']],
  ['noun', ['land'], ['país']],
  ['noun', ['språk'], ['idioma', 'lengua']],
  ['noun', ['ord'], ['palabra']],
  ['noun', ['setning'], ['frase', 'oración']],
  ['noun', ['bok'], ['libro']],
  ['noun', ['buss'], ['autobús']],
  ['noun', ['tog'], ['tren']],
  ['noun', ['fly'], ['avión']],
  ['noun', ['sykkel'], ['bicicleta']],
  ['noun', ['vann'], ['agua']],
  ['noun', ['brød'], ['pan']],
  ['noun', ['melk'], ['leche']],
  ['noun', ['eple'], ['manzana']],
  ['noun', ['frukt'], ['fruta']],
  ['noun', ['kjøtt'], ['carne']],
  ['noun', ['fisk'], ['pescado', 'pez']],
  ['noun', ['frokost'], ['desayuno']],
  ['noun', ['lunsj'], ['almuerzo', 'comida']],
  ['noun', ['middag'], ['cena', 'comida']],
  ['noun', ['hode'], ['cabeza']],
  ['noun', ['hånd'], ['mano']],
  ['noun', ['øye'], ['ojo']],
  ['noun', ['hjerte'], ['corazón']],
  ['noun', ['kropp'], ['cuerpo']],
  ['noun', ['sommer'], ['verano']],
  ['noun', ['vinter'], ['invierno']],
  ['noun', ['høst'], ['otoño']],
  ['noun', ['vår'], ['primavera']],
  ['noun', ['sol'], ['sol']],
  ['noun', ['regn'], ['lluvia']],
  ['noun', ['snø'], ['nieve']],
  ['noun', ['hav'], ['mar']],
  ['noun', ['fjell'], ['montaña']],
  ['noun', ['strand'], ['playa']],
  ['noun', ['spørsmål'], ['pregunta']],
  ['noun', ['svar'], ['respuesta']],
  ['noun', ['problem'], ['problema']],
  ['noun', ['øyeblikk'], ['momento']],
  ['noun', ['feil'], ['error']],
  ['noun', ['rett'], ['derecho', 'plato']],
  ['noun', ['gud'], ['dios']],
  ['noun', ['fest'], ['fiesta']],
  ['noun', ['ferie'], ['vacaciones']],
  ['noun', ['reise'], ['viaje']],
  ['noun', ['farge'], ['color']],
  ['noun', ['pike'], ['chica']],
  ['noun', ['menneske'], ['persona', 'ser humano']],
  ['noun', ['person'], ['persona']],
  ['noun', ['elev'], ['alumno', 'estudiante']],
  ['noun', ['politi'], ['policía']],
  ['noun', ['sykehus'], ['hospital']],
  ['noun', ['jord'], ['tierra']],
  ['noun', ['død'], ['muerte']],
  ['noun', ['kjærlighet'], ['amor']],
  ['noun', ['lys'], ['luz']],
  ['noun', ['vits'], ['chiste']],
  ['noun', ['avis'], ['periódico']],
  ['noun', ['genser'], ['jersey', 'suéter']],
  ['noun', ['bukse'], ['pantalón']],
  ['noun', ['sko'], ['zapato']],
  ['adv', ['fort'], ['rápido', 'deprisa']],
  ['adv', ['faktisk'], ['en realidad', 'de hecho']],
  ['adv', ['snart'], ['pronto']],
  ['adv', ['ofte'], ['a menudo']],
  ['adv', ['noen ganger'], ['a veces']],
  ['adv', ['kanskje'], ['quizás', 'tal vez']],
  ['adv', ['sammen'], ['juntos']],
  ['adv', ['hjemme'], ['en casa']],
  ['adv', ['hjem'], ['a casa']],
  ['adv', ['mye'], ['mucho']],
  ['adv', ['litt'], ['un poco']],
  ['adv', ['ganske'], ['bastante']],
  ['adv', ['selvfølgelig'], ['por supuesto', 'claro']],
  ['adv', ['endelig'], ['por fin', 'finalmente']],
  ['adv', ['egentlig'], ['en realidad']],
  ['adv', ['plutselig'], ['de repente']],
  ['adv', ['først'], ['primero']],
  ['adv', ['da'], ['entonces']],
  ['adv', ['så'], ['así', 'tan', 'luego']],
  ['adv', ['opp'], ['arriba']],
  ['adv', ['ned'], ['abajo']],
  ['adv', ['ut'], ['fuera']],
  ['adv', ['inn'], ['adentro']],
  ['adv', ['tilbake'], ['de vuelta']],
  ['adv', ['senere'], ['más tarde', 'después']],
  ['adv', ['tidlig'], ['temprano', 'pronto']],
  ['adv', ['sent'], ['tarde']],
  ['adj', ['rolig'], ['tranquilo']],
  ['adj', ['flott'], ['estupendo', 'genial']],
  ['adj', ['snill'], ['amable', 'simpático']],
  ['adj', ['annen'], ['otro']],
  ['adj', ['hver'], ['cada']],
  ['adj', ['all'], ['todo']],
  ['adj', ['samme'], ['mismo']],
  ['adj', ['eneste'], ['único']],
  ['adj', ['redd'], ['asustado']],
  ['adj', ['riktig'], ['correcto']],
  ['adj', ['feil'], ['equivocado']],
  ['adj', ['egen'], ['propio']],
  ['adj', ['neste'], ['próximo']],
  ['adj', ['virkelig'], ['real']],
  ['adj', ['hyggelig'], ['agradable', 'simpático']],
  ['adj', ['søt'], ['dulce', 'mono']],
  ['adj', ['rar'], ['raro']],
  ['adj', ['gal'], ['loco']],
  ['adj', ['lat'], ['perezoso']],
  ['adj', ['flau'], ['avergonzado']],
];
