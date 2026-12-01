// Kuraterte verb: norsk ; spansk ; type ; utfyllinger (nb=es | ...) ; merknad
// Type: T = tar objekt, I = uten objekt, G = som «gustar», W = upersonlig (vær), S = ser/estar (egen visning)
const RAA = `
være;ser;I;student=estudiante|fra Norge=de Noruega|snill=simpático|her hver dag=-;Ser brukes om det som kjennetegner noe: hvem, hva, hvor fra, yrke og egenskaper. Om tilstand og sted brukes estar.
være;estar;I;hjemme=en casa|her=aquí|opptatt=-|i Madrid=en Madrid;Estar brukes om hvor noe er, og hvordan noe har det akkurat nå. Om det som kjennetegner noe brukes ser.
ha;tener;T;en hund=un perro|tid=tiempo|en idé=una idea|to søsken=dos hermanos;Mye vi «er» på norsk, «har» man på spansk: tengo hambre (jeg er sulten), tengo frío (jeg fryser), tengo quince años (jeg er femten år).
gjøre;hacer;T;leksene=los deberes|en feil=un error|ingenting=-;Hacer betyr både å gjøre og å lage. Om vær: hace frío, hace sol.
lage;hacer;T;en kake=una tarta|en plan=un plan;Om mat kan du også bruke preparar eller cocinar.
lage mat;cocinar;I;hjemme=en casa|for familien=para la familia;
gå;ir;I;på skolen=al colegio|på kino=al cine|hjem=a casa;Ir betyr å dra et sted: ir a + sted. Husk a + el = al. Å bruke beina heter caminar eller andar.
dra;irse;I;hjem=a casa|nå=ahora;Irse legger vekt på at du forlater stedet du er. Ir legger vekt på hvor du skal.
reise;viajar;I;til Spania=a España|med tog=en tren|alene=-;Transportmiddel står med en: en tren, en coche, en avión.
komme;venir;I;hit=aquí|på festen=a la fiesta|fra Norge=de Noruega;Venir er bevegelse hit, mot den som snakker. Skal du komme bort til andre, sier du ir: ¡Ya voy! (Jeg kommer!)
komme fram;llegar;I;sent=tarde|til stasjonen=a la estación|i tide=a tiempo;
si;decir;T;sannheten=la verdad|noe=algo|ingenting=-;Decir que + setning: Dice que viene (hun sier at hun kommer).
snakke;hablar;I;spansk=español|med Ana=con Ana|om filmen=de la película;Språk står uten artikkel etter hablar. Hablar de/sobre = snakke om, hablar con = snakke med.
fortelle;contar;T;en historie=una historia|en hemmelighet=un secreto;Contar betyr også å telle.
spørre;preguntar;I;læreren=al profesor|om prisen=por el precio;Den du spør, får a foran seg. Preguntar por = spørre om/etter. Å be om noe heter pedir.
be om;pedir;T;hjelp=ayuda|regningen=la cuenta|en kaffe=un café;Pedir tar tingen direkte, uten preposisjon. «Om» skal ikke oversettes.
svare;contestar;I;på spørsmålet=a la pregunta|på spansk=en español;
se;ver;T;en film=una película|huset=la casa|Ana=a Ana;Er objektet en bestemt person, må du ha a foran: Veo a Ana.
se på;mirar;T;bildet=la foto|klokka=el reloj;«På» oversettes ikke. Mirar tar objektet direkte.
høre;oír;T;en lyd=un ruido|musikk=música;Oír er å oppfatte lyd. Escuchar er å lytte.
høre på;escuchar;T;musikk=música|læreren=al profesor;«På» oversettes ikke: escuchar música.
lese;leer;T;en bok=un libro|avisen=el periódico;
skrive;escribir;T;et brev=una carta|en melding=un mensaje;
lære;aprender;T;spansk=español|et nytt ord=una palabra nueva;Aprender a + infinitiv: aprendo a nadar (jeg lærer å svømme). Å lære bort heter enseñar.
undervise;enseñar;I;i spansk=español|på skolen=en el colegio;Enseñar betyr også å vise fram.
studere;estudiar;T;medisin=medicina|spansk=español;
vite;saber;T;svaret=la respuesta|alt=todo|det=lo;Saber = vite, eller kunne noe du har lært: sé nadar (jeg kan svømme). Å kjenne noen heter conocer. I preteritum betyr supe «jeg fikk vite».
kjenne;conocer;T;Ana=a Ana|byen=la ciudad;Conocer brukes om personer og steder. I preteritum betyr conocí «jeg ble kjent med / møtte for første gang».
tro;creer;I;på deg=en ti|det=eso;Creer que + indikativ, men no creer que + konjunktiv: No creo que venga.
tenke på;pensar en;T;Ana=Ana|framtiden=el futuro;Pensar EN = ha i tankene. Pensar DE = mene om. Pensar + infinitiv = ha tenkt å.
forstå;entender;T;spørsmålet=la pregunta|alt=todo;
huske;recordar;T;navnet=el nombre|turen=el viaje;Recordar tar objektet direkte. Acordarse tar de: me acuerdo del nombre.
glemme;olvidar;T;nøklene=las llaves|navnet=el nombre;
like;gustar;G;kaffe=el café|bøkene=los libros|å lese=leer|Spania=España;Setningen snus! Det du liker er subjekt, og personen blir me, te, le, nos, os, les. Flere ting gir gustan.
elske;encantar;G;sjokolade=el chocolate|hundene=los perros|å reise=viajar;Encantar virker akkurat som gustar, og tar ikke mucho i tillegg. Å elske en person heter querer eller amar.
ha vondt i;doler;G;hodet=la cabeza|føttene=los pies|magen=el estómago;Kroppsdelen er subjekt og får artikkel, ikke mitt/min: me duele la cabeza.
mangle;faltar;G;tid=tiempo|penger=dinero|to bøker=dos libros;
interessere seg for;interesar;G;historie=la historia|språk=los idiomas;
bry seg om;importar;G;prisen=el precio|reglene=las reglas;
ha lyst på;apetecer;G;en kaffe=un café|å gå ut=salir;Vanlig i Spania. Overalt kan du si tener ganas de + infinitiv.
ville ha;querer;T;en kaffe=un café|mer tid=más tiempo;Quisiera eller querría er høfligere når du bestiller.
trenge;necesitar;T;hjelp=ayuda|en bil=un coche;
foretrekke;preferir;T;te=el té|den blå bilen=el coche azul;Preferir A a B: Prefiero el té al café.
spise;comer;T;et eple=una manzana|fisk=pescado|hjemme=en casa;Comer kan også bety å spise lunsj. Frokost: desayunar. Middag/kveldsmat: cenar.
spise frokost;desayunar;I;hjemme=en casa|klokka åtte=a las ocho;Måltidet ligger i verbet, så du trenger ikke comer.
spise middag;cenar;I;hjemme=en casa|på restaurant=en un restaurante;
drikke;beber;T;et glass vann=un vaso de agua|melk=leche;I Latin-Amerika er tomar vanligst.
ta;tomar;T;en kaffe=un café|bussen=el autobús|en pause=un descanso;Coger betyr også ta i Spania, men er vulgært i store deler av Latin-Amerika. Tomar er trygt overalt.
kjøpe;comprar;T;en bil=un coche|brød=pan|blomster=flores;
selge;vender;T;huset=la casa|bilen=el coche;
betale;pagar;T;regningen=la cuenta|kaffen=el café;Pagar tar regningen direkte: pago la cuenta. For en vare: pagar diez euros por algo.
koste;costar;I;ti euro=diez euros|mye=mucho;
gi;dar;T;en gave=un regalo|et svar=una respuesta;Den som får, blir indirekte objekt: le doy un regalo (jeg gir ham/henne en gave).
få;recibir;T;et brev=una carta|en gave=un regalo;Å få lov heter poder, å få til heter lograr eller conseguir.
sende;enviar;T;en melding=un mensaje|en pakke=un paquete;Mandar er også vanlig.
finne;encontrar;T;nøklene=las llaves|en løsning=una solución;
lete etter;buscar;T;nøklene=las llaves|en jobb=un trabajo;«Etter» ligger i verbet. Ikke si buscar por.
vente på;esperar;T;bussen=el autobús|Ana=a Ana;«På» oversettes ikke. Esperar betyr også å håpe: espero que + konjunktiv.
håpe;esperar;I;det=eso|det beste=lo mejor;Espero que + konjunktiv: Espero que vengas.
begynne;empezar;I;på skolen=en el colegio|nå=ahora|å lese=a leer;Empezar a + infinitiv = begynne å.
slutte;dejar;I;å røyke=de fumar|å spille=de jugar;Dejar de + infinitiv = slutte å.
avslutte;terminar;T;jobben=el trabajo|boka=el libro;Terminar de + infinitiv = bli ferdig med å.
prøve;intentar;I;igjen=otra vez|å forstå=entender;Intentar + infinitiv uten preposisjon. Å prøve mat eller klær heter probar.
smake på;probar;T;suppen=la sopa|kaken=la tarta;
hjelpe;ayudar;I;Ana=a Ana|moren min=a mi madre;Ayudar a + person, og ayudar a + infinitiv.
jobbe;trabajar;I;på sykehus=en un hospital|som lærer=como profesor|mye=mucho;
bo;vivir;I;i Oslo=en Oslo|alene=-|hos foreldrene mine=con mis padres;Vivir betyr både å bo og å leve.
leve;vivir;I;godt=bien|lenge=mucho tiempo;
dø;morir;I;ung=joven|av sult=de hambre;Morirse er vanlig i dagligtale: me muero de hambre.
sove;dormir;I;åtte timer=ocho horas|godt=bien;Dormirse = sovne.
sovne;dormirse;I;på sofaen=en el sofá|tidlig=temprano;
våkne;despertarse;I;tidlig=temprano|klokka sju=a las siete;
stå opp;levantarse;I;klokka sju=a las siete|tidlig=temprano;Refleksivt på spansk: me levanto. Uten se betyr levantar å løfte.
legge seg;acostarse;I;sent=tarde|klokka elleve=a las once;
sette seg;sentarse;I;her=aquí|på stolen=en la silla;
vaske;lavar;T;bilen=el coche|klærne=la ropa;
vaske seg;lavarse;I;på hendene=las manos|før middag=antes de cenar;Kroppsdelen får artikkel: me lavo las manos.
dusje;ducharse;I;om morgenen=por la mañana|hver dag=todos los días;Refleksivt på spansk.
kle på seg;vestirse;I;raskt=rápidamente|i svart=de negro;
ta på seg;ponerse;T;jakka=la chaqueta|skoene=los zapatos;Artikkel, ikke mitt/min: me pongo la chaqueta.
bli;quedarse;I;hjemme=en casa|her=aquí;Quedarse = bli værende. Å bli noe nytt heter ponerse (humør), hacerse (yrke) eller volverse (varig endring).
føle seg;sentirse;I;bra=bien|dårlig=mal;
kjede seg;aburrirse;I;på skolen=en el colegio|mye=mucho;
gifte seg;casarse;I;med Ana=con Ana|om sommeren=en verano;
møte;encontrarse con;I;Ana=Ana|vennene mine=mis amigos;Å treffe noen etter avtale heter også quedar con.
spille;jugar;I;fotball=al fútbol|kort=a las cartas;Jugar a + artikkel + spill. Å spille et instrument heter tocar.
spille;tocar;T;gitar=la guitarra|piano=el piano;Tocar = spille instrument (med artikkel), eller ta på.
synge;cantar;T;en sang=una canción|i dusjen=en la ducha;
danse;bailar;I;salsa=salsa|med Ana=con Ana;
løpe;correr;I;i parken=en el parque|fort=rápido;
svømme;nadar;I;i havet=en el mar|godt=bien;
gå tur;pasear;I;i parken=por el parque|med hunden=con el perro;
kjøre;conducir;T;bilen=el coche|buss=un autobús;I Latin-Amerika heter det manejar.
åpne;abrir;T;døra=la puerta|vinduet=la ventana;
lukke;cerrar;T;døra=la puerta|boka=el libro;
gå inn;entrar;I;i huset=en la casa|her=aquí;Entrar en i Spania, entrar a i Latin-Amerika.
gå ut;salir;I;med venner=con amigos|i kveld=esta noche;Salir de = gå ut av, salir con = være sammen med.
komme tilbake;volver;I;hjem=a casa|i morgen=mañana;Volver a + infinitiv = gjøre noe igjen: vuelvo a leer (jeg leser på nytt).
legge;poner;T;boka=el libro|nøklene=las llaves;Poner dekker legge, sette og stille.
miste;perder;T;nøklene=las llaves|telefonen=el móvil;Perder betyr også å tape, og å rekke for sent: perder el tren.
vinne;ganar;T;kampen=el partido|en premie=un premio;Ganar betyr også å tjene penger.
tjene;ganar;T;penger=dinero|mye penger=mucho dinero;
bruke;usar;T;telefonen=el móvil|en ordbok=un diccionario;Å bruke penger heter gastar, å bruke tid heter pasar tiempo.
bruke penger;gastar dinero;I;på klær=en ropa|på mat=en comida;
kaste;tirar;T;ballen=la pelota|søppelet=la basura;
bære;llevar;T;en veske=un bolso|bagasjen=el equipaje;Llevar betyr også å ha på seg klær, og å ta med bort.
ha på seg;llevar;T;en rød genser=un jersey rojo|briller=gafas;
ta med;traer;T;mat=comida|en venn=a un amigo;Traer = ta med hit. Llevar = ta med dit.
velge;elegir;T;en farge=un color|den beste=el mejor;
endre;cambiar;T;planen=el plan|alt=todo;Cambiar de = bytte: cambiar de ropa.
bestemme seg;decidirse;I;nå=ahora|raskt=rápidamente;
forklare;explicar;T;problemet=el problema|regelen=la regla;Den du forklarer for, får le/les: le explico el problema.
vise;mostrar;T;bildet=la foto|veien=el camino;
bygge;construir;T;et hus=una casa|en bro=un puente;
reparere;reparar;T;bilen=el coche|sykkelen=la bicicleta;
ødelegge;romper;T;vinduet=la ventana|glasset=el vaso;Partisippet er uregelrett: roto.
elske;amar;T;Ana=a Ana|livet=la vida;Amar er sterkt. Te quiero er vanligst i hverdagen.
hate;odiar;T;krig=la guerra|mandager=los lunes;
takke;agradecer;T;hjelpen=la ayuda|gaven=el regalo;Dar las gracias por er vanlig i tale.
beklage;sentir;T;det=lo|forsinkelsen=el retraso;Lo siento = beklager. Sentir que + konjunktiv.
savne;echar de menos;T;Ana=a Ana|familien min=a mi familia;Extrañar er vanlig i Latin-Amerika.
besøke;visitar;T;museet=el museo|besteforeldrene mine=a mis abuelos;
invitere;invitar;T;Ana=a Ana|vennene mine=a mis amigos;Invitar a = invitere til. Te invito betyr ofte «jeg spanderer».
ringe;llamar;T;Ana=a Ana|legen=al médico;Llamarse = hete: me llamo Birk.
hete;llamarse;I;Ana=Ana|det samme=igual;Ordrett «kalle seg»: me llamo Ana.
leie;alquilar;T;en leilighet=un piso|en bil=un coche;
låne;prestar;T;boka=el libro|penger=dinero;Prestar = låne bort. Å låne av noen heter pedir prestado.
regne;llover;W;mye=mucho|i dag=hoy;Værverb står alltid i tredje person entall.
snø;nevar;W;mye=mucho|i fjellet=en la montaña;Værverb står alltid i tredje person entall.
kunne;poder;I;hjelpe=ayudar|komme i morgen=venir mañana;Poder + infinitiv = ha mulighet eller lov. Å ha lært noe heter saber: sé nadar.
måtte;tener que;I;jobbe=trabajar|dra nå=irme ahora;Tener que + infinitiv. Deber er «bør».
burde;deber;I;studere mer=estudiar más|sove=dormir;Deber + infinitiv uten preposisjon.
pleie;soler;I;lese=leer|spise sent=cenar tarde;Soler + infinitiv = pleie å.
klare;lograr;I;å vinne=ganar|det=eso;Lograr eller conseguir + infinitiv.
følge;seguir;T;reglene=las reglas|veien=el camino;Seguir + gerundium = fortsette å: sigo leyendo.
fortsette;continuar;I;i morgen=mañana|rett fram=todo recto;
falle;caerse;I;på gulvet=al suelo|av sykkelen=de la bicicleta;
røyke;fumar;I;her=aquí|mye=mucho;
le;reírse;I;mye=mucho|av vitsen=del chiste;Reírse de = le av.
gråte;llorar;I;mye=mucho|av glede=de alegría;
smile;sonreír;I;til Ana=a Ana|ofte=a menudo;
bli sint;enfadarse;I;på Ana=con Ana|lett=fácilmente;Enojarse i Latin-Amerika.
bekymre seg;preocuparse;I;for prøven=por el examen|mye=mucho;Preocuparse por = bekymre seg for.
forelske seg;enamorarse;I;i Ana=de Ana|i byen=de la ciudad;Preposisjonen er de, ikke en.
drømme;soñar;I;om deg=contigo|om havet=con el mar;Drømme OM heter soñar CON.
avhenge;depender;I;av været=del tiempo|av deg=de ti;
delta;participar;I;i møtet=en la reunión|i konkurransen=en el concurso;
tilby;ofrecer;T;hjelp=ayuda|en jobb=un trabajo;
tillate;permitir;T;alt=todo|besøk=las visitas;Permitir que + konjunktiv.
forby;prohibir;T;røyking=el tabaco|mobiler=los móviles;
anbefale;recomendar;T;boka=el libro|restauranten=el restaurante;Recomendar que + konjunktiv.
passe på;cuidar;T;barna=a los niños|hunden=al perro;
klatre;escalar;I;i fjellet=en la montaña;
fly;volar;I;til Madrid=a Madrid;
koke;hervir;T;vannet=el agua|egg=huevos;
steke;freír;T;fisken=el pescado|egg=huevos;
rydde;ordenar;T;rommet=la habitación|kjøkkenet=la cocina;
`;
export const VERB = RAA.trim().split('\n').map(l => {
  const [nb, es, type, utf, merknad] = l.split(';');
  const komp = (utf || '').split('|').filter(x => x && !x.endsWith('=-')).map(x => { const [a, b] = x.split('='); return { nb: a, es: b }; });
  return { nb, es, type, komp, merknad: merknad || '' };
});
export const finnVerb = (nb, es) => VERB.find(v => v.nb === nb && v.es === es) || VERB.find(v => v.es === es && v.nb.split(' ')[0] === nb.split(' ')[0]);
