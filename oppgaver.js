/* NORSKARENAEN – OPPGAVEBANK
   Alt faglig innhold ligger her, atskilt fra programkoden.
   Skriveoppgaver (type "skriv"): godta = alle svar som er riktige. Det første vises som fasit.
   Flervalg (type "velg"): det første alternativet er riktig. Rekkefølgen stokkes på siden.
   nivaa: 1 grunntrening, 2 kampnivå, 3 mesterutfordring. */
"use strict";
var PAKKER=[{"id":"fortelling","navn":"Fortelling","dato":"2027-03-01","uke":"uke 9","kode":"DRAGE"},
{"id":"nynorsk","navn":"Nynorsk","dato":"2027-05-24","uke":"uke 21","kode":"FJORD"}];
var OPPGAVER=[
{"id":"avsnitt","type":"velg","omraade":"Skriving","navn":"Del teksten i avsnitt","ferdighet":"Ett avsnitt, én ting","merke":"Murmester","ikon":"avsnitt","nivaa":1,"regel":"Avsnitt gjør at leseren får puste. Start nytt avsnitt når du skifter tema, tid, sted eller person. Lag en tom linje mellom avsnittene. Dette er en hovedregel, ikke en fasit for nøyaktig hvor grensen går.","feil":"Jeg spiller fotball tre ganger i uka. Treneren vår er streng, men rettferdig. I sommer skal vi på cup i Danmark. Vi må samle inn penger først.","riktig":"Jeg spiller fotball tre ganger i uka. Treneren vår er streng, men rettferdig.\n\nI sommer skal vi på cup i Danmark. Vi må samle inn penger først.","tips":"Siden markerer avsnitt som er lengre enn 90 ord. Se om de handler om mer enn én ting.","sporsmaal":[
  {"id":"avsnitt0","sp":"Hvor bør det nye avsnittet begynne?\n(1) Hunden min heter Bamse. (2) Han er tre år. (3) Han elsker snø. (4) På skolen er favorittfaget mitt gym.","valg":["Før setning 4","Før setning 2","Før setning 3"],"fork":"Setning 4 handler om noe helt annet: skolen."},
  {"id":"avsnitt1","sp":"Når bør du starte et nytt avsnitt?","valg":["Når du skifter tema, tid eller sted","Etter hver tredje setning","Når linja på skjermen er full"],"fork":"Det er innholdet som bestemmer, ikke lengden."},
  {"id":"avsnitt2","sp":"Fortellingen går fra «om kvelden» til «neste morgen». Hva gjør du?","valg":["Starter nytt avsnitt","Skriver videre i samme avsnitt","Setter inn et komma"],"fork":"Hopp i tid er et tydelig signal om nytt avsnitt."},
  {"id":"avsnitt3","sp":"Du skriver en tekst med tre argumenter. Hvordan setter du den opp?","valg":["Ett avsnitt til hvert argument","Alle argumentene i ett avsnitt","Ett avsnitt til hver setning"],"fork":"Da ser leseren hvor hvert argument starter og slutter."},
  {"id":"avsnitt4","sp":"Hvilken setning passer best som første setning i et avsnitt?","valg":["En annen grunn til å trene er søvnen.","Og så gjorde han det.","For eksempel den."],"fork":"Den forteller leseren hva avsnittet skal handle om."}
]},
{"id":"setning","type":"velg","omraade":"Skriving","navn":"Del lange setninger","ferdighet":"Punktum er lov","merke":"Saksemester","ikon":"saks","nivaa":1,"regel":"Når en setning har mange «og», «så» og «men», mister leseren tråden. Sett punktum når tanken er ferdig. Lengde alene er ikke en feil – les alltid setningen høyt for å sjekke.","feil":"Vi dro til stadion og det regnet så vi ble våte men kampen var bra og vi vant til slutt og alle var glade.","riktig":"Vi dro til stadion. Det regnet, og vi ble våte. Men kampen var bra. Til slutt vant vi, og alle var glade.","tips":"Siden markerer setninger med mer enn 25 ord. Ikke alle er feil, men les dem høyt.","sporsmaal":[
  {"id":"setning0","sp":"Hvilken er best?","valg":["Jeg våknet sent. Bussen hadde gått, så jeg måtte løpe.","Jeg våknet sent og bussen hadde gått og jeg måtte løpe.","Jeg våknet sent, bussen hadde gått, jeg måtte løpe."],"fork":"Alle tre forteller det samme. Den første skiller tankene med punktum og viser sammenhengen med «så»."},
  {"id":"setning1","sp":"Hvor setter du punktum?\n«Hun åpnet døra der sto det en gutt med en pakke.»","valg":["Etter «døra»","Etter «sto»","Etter «gutt»"],"fork":"«Hun åpnet døra» er én ferdig tanke."},
  {"id":"setning2","sp":"Hva er problemet med «og så … og så … og så»?","valg":["Alt virker like viktig, og leseren mister tråden","Det er alltid grammatisk feil","Teksten blir for kort"],"fork":"Varier, og sett punktum."},
  {"id":"setning3","sp":"Hvilken deling er riktig?","valg":["Laget trente hardt hele vinteren. Derfor gikk det bra i april.","Laget trente hardt. Hele vinteren derfor. Gikk det bra i april.","Laget trente. Hardt hele vinteren derfor gikk. Det bra i april."],"fork":"Hver setning må ha en hel tanke."},
  {"id":"setning4","sp":"Hva er det beste tegnet på at en setning bør deles?","valg":["Den rommer flere ferdige tanker etter hverandre","Den har et komma","Den inneholder ordet «fordi»"],"fork":"Det er ikke lengden alene som avgjør. En lang setning kan være god hvis delene henger sammen. Les høyt, og hør om en tanke er ferdig."}
]},
{"id":"bevis","type":"velg","omraade":"Skriving","navn":"Vis til teksten","ferdighet":"Påstand og bevis","merke":"Detektiv","ikon":"lupe","nivaa":2,"regel":"Når du mener noe om en tekst, må du vise hvor du ser det. Skriv påstanden, gi et eksempel og forklar hva eksemplet viser.","feil":"Jonas er nervøs.","riktig":"Jonas er nervøs. Det ser vi når han sjekker klokka tre ganger før kampen. Det viser at han ikke klarer å tenke på noe annet.","tips":"Siden leter bare etter anførselstegn og faste uttrykk som «for eksempel». Den finner ikke alle bevis i teksten – sjekk selv om avsnittet faktisk viser til noe konkret.","marker":"«[^»]*»|\"[^\"]*\"|for eksempel|det ser (vi|man)|på side \\d+|i teksten står","markertekst":"Mulige sitater eller eksempler","sporsmaal":[
  {"id":"bevis0","sp":"Les teksten:\nMira så ikke på noen. Hun gikk rett til rommet sitt og smelte igjen døra. «Mira?» ropte moren. Ingen svarte.\n\nHvilket svar viser best til teksten?","valg":["Mira er sint. Det ser vi når hun smeller igjen døra og ikke svarer moren.","Mira er veldig, veldig sint, og det merker alle som leser.","Jeg tror Mira er sint, for sånn virker det."],"fork":"Svaret peker på to ting som faktisk står i teksten: døra som smeller, og stillheten etterpå."},
  {"id":"bevis1","sp":"Hva er de tre delene i et godt svar?","valg":["Påstand, eksempel, forklaring","Tittel, forfatter, årstall","Mening, mening, mening"],"fork":"Hva mener du, hvor ser du det, og hva viser det?"},
  {"id":"bevis2","sp":"«Forfatteren skaper spenning.» Hva mangler?","valg":["Et eksempel på hvordan","Et utropstegn","Forfatterens alder"],"fork":"Vis leseren hva i teksten som gjør det spennende."},
  {"id":"bevis3","sp":"Hvordan markerer du at du siterer?","valg":["Med anførselstegn: «Ikke gå», hvisket hun.","Med store bokstaver: IKKE GÅ","Uten noe tegn"],"fork":"Anførselstegn viser at ordene er hentet fra teksten."},
  {"id":"bevis4","sp":"Hvilken setning forklarer et eksempel?","valg":["Det viser at han er redd for å skuffe faren.","Så står det noe på side 12.","Det var et fint eksempel."],"fork":"«Det viser at …» kobler eksemplet til påstanden."}
]},
{"id":"skildring","type":"velg","omraade":"Fortelling","navn":"Vis, ikke fortell","ferdighet":"Skildring med sansene","merke":"Maleren","ikon":"pensel","nivaa":1,"pakke":"fortelling","regel":"Ikke bare si hva noen føler. Vis det med det leseren kan se, høre, lukte og kjenne. Det er ikke alltid feil å si det rett ut – bruk gjerne begge deler.","feil":"Ida var redd. Det var en skummel kjeller.","riktig":"Ida holdt hardt i gelenderet. Det luktet vått, og noe dryppet i mørket bak henne.","tips":"Siden markerer setninger der du forteller følelsen rett ut. Kan du vise den i stedet?","marker":"(?<!\\p{L})(glad|sint|redd|trist|nervøs|lei seg|spent|flau|skummel|skummelt|fin|fint|kjedelig)(?!\\p{L})","markertekst":"Setninger som forteller rett ut","sporsmaal":[
  {"id":"skildring0","sp":"Hvilken setning viser at Omar er nervøs?","valg":["Omar tørket håndflatene på buksa for tredje gang.","Omar var veldig nervøs.","Omar hadde det ikke så bra."],"fork":"Vi ser det han gjør, og forstår resten selv."},
  {"id":"skildring1","sp":"Hvilken setning bruker hørselen?","valg":["Grusen knaste under skoene.","Himmelen var grå.","Veggen var ru og kald."],"fork":"Knasing er noe du hører."},
  {"id":"skildring2","sp":"Hvordan viser du at det er kaldt?","valg":["Pusten hennes sto som røyk foran ansiktet.","Det var kaldt ute.","Det var veldig, veldig kaldt."],"fork":"Leseren kjenner kulden gjennom bildet."},
  {"id":"skildring3","sp":"«Bamsen lå med ett øye igjen.» Hva gjør setningen?","valg":["Gir en detalj leseren kan se","Forklarer en følelse direkte","Oppsummerer handlingen"],"fork":"Én god detalj sier mer enn mange adjektiv."},
  {"id":"skildring4","sp":"Hva er en sammenligning?","valg":["Stillheten var som et tungt teppe.","Stillheten var stor.","Det var stille lenge."],"fork":"«Som» kobler to ting og lager et bilde."}
]},
{"id":"oyeblikk","type":"velg","omraade":"Fortelling","navn":"Utvid øyeblikket","ferdighet":"Sakte film","merke":"Regissøren","ikon":"klokke","nivaa":2,"pakke":"fortelling","regel":"Når det viktigste skjer, skal du senke farten. Ta med tanker, sanser og små bevegelser.","feil":"Jeg skjøt straffen og så var det mål.","riktig":"Jeg la ballen til rette. Keeperen hoppet fra fot til fot. Jeg hørte bare mitt eget hjerte. Så tok jeg tilløp, lukket øynene et lite øyeblikk og sparket så hardt jeg kunne.","tips":"Siden markerer ord som hopper framover i tid. Bør du heller bli i øyeblikket?","marker":"(?<!\\p{L})(plutselig|etterpå|til slutt|etter en stund|så var)(?!\\p{L})","markertekst":"Setninger som hopper i tid","sporsmaal":[
  {"id":"oyeblikk0","sp":"Hvor bør du bruke flest setninger?","valg":["På det mest spennende øyeblikket","På frokosten før det skjer","På bussturen hjem"],"fork":"Der det står mest på spill, skal leseren få bli lenge."},
  {"id":"oyeblikk1","sp":"Hvilken setning senker farten?","valg":["Fingrene mine nølte over håndtaket.","Så gikk jeg inn.","Etterpå dro vi hjem."],"fork":"En liten bevegelse drar ut tiden."},
  {"id":"oyeblikk2","sp":"Hva passer i et utvidet øyeblikk?","valg":["Det personen tenker og sanser akkurat nå","Et sammendrag av hele uka","En liste over alle i klassen"],"fork":"Hold deg i øyeblikket."},
  {"id":"oyeblikk3","sp":"«Plutselig var alt over.» Hva er problemet?","valg":["Leseren får ikke være med på det som skjer","Setningen mangler verb","Den er for lang"],"fork":"Du hopper forbi det beste."},
  {"id":"oyeblikk4","sp":"Hvilket grep lager spenning?","valg":["Korte setninger rett før noe skjer","Å røpe slutten først i hver setning","Å fjerne alle punktum"],"fork":"Korte setninger gir puls."}
]},
{"id":"perspektiv","type":"velg","omraade":"Fortelling","navn":"Velg perspektiv","ferdighet":"Hvem ser?","merke":"Fortelleren","ikon":"oye","nivaa":2,"pakke":"fortelling","regel":"Bestem hvem som ser historien. Jeg-forteller eller han/hun-forteller. Hold deg til valget. Bruker du «jeg», kan du godt nevne «han» eller «hun» om andre personer – det bryter ikke perspektivet i seg selv.","feil":"Jeg gikk inn i rommet. Hun kjente at hjertet mitt banket.","riktig":"Jeg gikk inn i rommet. Hjertet mitt banket.","tips":"Siden markerer «han» og «hun». Har du jeg-forteller, sjekk at du ikke vet hva de andre tenker.","marker":"(?<!\\p{L})(han|hun)(?!\\p{L})","markertekst":"Setninger med «han» eller «hun»","sporsmaal":[
  {"id":"perspektiv0","sp":"Hvilken setning har jeg-forteller?","valg":["Jeg hørte døra smelle.","Han hørte døra smelle.","De hørte døra smelle."],"fork":"Fortelleren sier «jeg»."},
  {"id":"perspektiv1","sp":"Hva kan en jeg-forteller vite?","valg":["Det hun selv tenker, sanser og får vite","Alt alle andre tenker","Hva som skjer i et annet land samtidig"],"fork":"Jeg-fortelleren ser bare fra sitt eget sted."},
  {"id":"perspektiv2","sp":"Hvor blir perspektivet brutt?\n«Jeg så på Lea. Hun tenkte at jeg var dum.»","valg":["Når jeg-personen vet hva Lea tenker","Når navnet Lea brukes","Når det står «jeg»"],"fork":"Skriv heller hva du ser: Lea himlet med øynene."},
  {"id":"perspektiv3","sp":"Hva er en fordel med jeg-forteller?","valg":["Leseren kommer tett på følelsene","Leseren får vite alt om alle","Teksten blir alltid kortere"],"fork":"Vi opplever det sammen med fortelleren."},
  {"id":"perspektiv4","sp":"En allvitende forteller …","valg":["vet hva flere personer tenker","vet ingenting om personene","sier alltid «jeg»"],"fork":"Den ser inn i flere hoder."}
]},
{"id":"kampen","type":"velg","omraade":"Lesing","navn":"Kampen","ferdighet":"Personskildring","merke":"Leseren","ikon":"bok","nivaa":1,"tekst":"Mathias sto i mål med hjertet i halsen. Det sto 2–2, og dommeren hadde vist at det var ett minutt igjen. Svetten rant nedover pannen, og hanskene føltes tunge. Fra tribunen ropte faren navnet hans, men Mathias hørte det knapt. Han så bare ballen. En spiller fra det andre laget dro forbi to forsvarere og skjøt hardt mot hjørnet. Mathias kastet seg. Han kjente ballen mot fingertuppene et øyeblikk før den dundret i stolpen og ut. Hjemmepublikummet jublet så høyt at Mathias nesten ikke hørte sluttsignalet. Han ble liggende i gresset noen sekunder til og smilte for første gang den dagen.","sporsmaal":[
  {"id":"kampen0","sp":"Hva forteller teksten om stillingen i kampen?","valg":["Det sto 2–2 med ett minutt igjen","Hjemmelaget ledet 3–1","Kampen var allerede over"],"fork":"Det står rett ut i begynnelsen av teksten."},
  {"id":"kampen1","sp":"Hva viser at Mathias var veldig konsentrert?","valg":["Han hørte knapt at faren ropte navnet hans","Han vinket til tilskuerne","Han tenkte på svetten i pannen"],"fork":"Når han knapt hører faren og bare ser ballen, skjønner vi at han er helt inne i kampen."},
  {"id":"kampen2","sp":"Hvilket sitat viser hvor nær det var at ballen gikk i mål?","valg":["«dundret i stolpen og ut»","«jublet så høyt»","«liggende i gresset»"],"fork":"Stolpen er en del av målet. Ballen var bare centimeter unna."},
  {"id":"kampen3","sp":"Hva er den mest sannsynlige grunnen til at Mathias smilte til slutt?","valg":["Han hadde reddet et skudd rett før kampen var slutt","Laget hans hadde tapt","Faren hadde sluttet å rope"],"fork":"Teksten sier det ikke rett ut. Du må koble redningen, jubelen og smilet."},
  {"id":"kampen4","sp":"Hva slags tekst er dette et eksempel på?","valg":["En fortelling","En fagartikkel","En oppskrift"],"fork":"Teksten følger en person gjennom en hendelse og bruker følelser og sanseinntrykk."}
]},
{"id":"gjesping","type":"velg","omraade":"Lesing","navn":"Hvorfor gjesper vi?","ferdighet":"Sakprosa","merke":"Forskeren","ikon":"bok","nivaa":2,"tekst":"Nesten alle mennesker gjesper, og mange dyr gjør det også. Lenge var det vanlig å tro at vi gjesper fordi kroppen trenger mer oksygen, men forsøk har ikke støttet den forklaringen. En nyere teori handler om temperaturen i hjernen. Når hjernen blir litt for varm, kan et gjesp kanskje virke avkjølende, fordi vi trekker inn mye luft på en gang. Noen forskere mener at det kan forklare hvorfor vi gjesper mer når vi er trøtte, og mindre når det er veldig kaldt ute. Teorien er omdiskutert, og forskerne er ikke enige. Gjesping er også smittsomt. Ser du noen andre gjespe, øker sjansen for at du gjør det samme. Noen forskere har ment at dette henger sammen med empati, altså evnen til å leve seg inn i hvordan andre har det, men heller ikke det er sikkert.","kilde":"NHI.no, «Hvorfor gjesper vi?» (2021), og Guggisberg m.fl., «Why do we yawn?» (2010).","sporsmaal":[
  {"id":"gjesping0","sp":"Hva var det vanlig å tro at gjesping kom av?","valg":["At kroppen trengte mer oksygen","At hjernen ble for kald","At vi hadde spist for lite"],"fork":"Det står i andre setning."},
  {"id":"gjesping1","sp":"Hva går den nyere teorien ut på?","valg":["At et gjesp kan kjøle ned hjernen","At et gjesp fyller blodet med oksygen","At et gjesp varmer opp kroppen"],"fork":"Teorien handler om temperaturen i hjernen."},
  {"id":"gjesping2","sp":"Hvor sikre er forskerne på den nyere teorien?","valg":["De er ikke enige om den","De er helt sikre på at den stemmer","De har bevist at den er feil"],"fork":"Se etter ord som «kanskje», «kan» og «omdiskutert». De viser at noe er usikkert."},
  {"id":"gjesping3","sp":"Hva betyr det i teksten at gjesping er «smittsomt»?","valg":["Vi gjesper lettere når vi ser andre gjespe","Gjesping er en sykdom","Gjesping sprer forkjølelse"],"fork":"Ordet er brukt i overført betydning. Neste setning forklarer hva det betyr."},
  {"id":"gjesping4","sp":"Hvordan forklarer teksten ordet «empati»?","valg":["Som evnen til å leve seg inn i hvordan andre har det","Som evnen til å holde seg våken","Som et annet ord for trøtthet"],"fork":"Etter «altså» kommer forklaringen. Slik gjør mange fagtekster."}
]},
{"id":"forstesno","type":"velg","omraade":"Lesing","navn":"Den første snøen","ferdighet":"Miljøskildring","merke":"Sansemesteren","ikon":"bok","nivaa":1,"tekst":"Snøen kom stille om natten, uten varsel. Da Leah våknet, var gaten utenfor forvandlet til noe hun nesten ikke kjente igjen. Trærne langs fortauet bøyde seg under en hvit, tung kappe, og den vanligvis grå asfalten lå gjemt under et ubrutt teppe. Ingen fotspor, ingen bilspor, bare stillhet. Hun åpnet vinduet et øyeblikk og kjente den kalde, rene luften fylle rommet. Et sted lenger nede i gaten hørte hun en snøskuffe skrape mot stein, den eneste lyden i hele nabolaget. Leah ble stående lenge og se utover det hvite landskapet før hun endelig kledde på seg og gikk ut for å være den første som satte spor i snøen utenfor huset.","sporsmaal":[
  {"id":"forstesno0","sp":"Hvordan kom snøen?","valg":["Stille og uten varsel om natten","Midt på dagen, med sterk vind","Akkurat som værmeldingen hadde sagt"],"fork":"Det står i første setning."},
  {"id":"forstesno1","sp":"Hvilket sitat viser at ingen hadde gått eller kjørt i gata ennå?","valg":["«Ingen fotspor, ingen bilspor»","«en hvit, tung kappe»","«Hun åpnet vinduet et øyeblikk»"],"fork":"Snøen er urørt. Det er et tekstbevis du kan peke på."},
  {"id":"forstesno2","sp":"Hva mener forfatteren med «en hvit, tung kappe»?","valg":["Snøen som ligger på trærne","En jakke Leah har på seg","Gardinen foran vinduet"],"fork":"Det er et språklig bilde: Snøen sammenlignes med et klesplagg."},
  {"id":"forstesno3","sp":"Hvilken sans bruker forfatteren når snøskuffa skraper mot stein?","valg":["Hørselen","Luktesansen","Smakssansen"],"fork":"Skrapingen er en lyd. God miljøskildring bruker flere sanser."},
  {"id":"forstesno4","sp":"Hvilken framstillingsmåte bruker forfatteren mest i denne teksten?","valg":["Skildring","Argumentasjon","Instruksjon"],"fork":"Forfatteren skildrer: Vi får se, høre og føle stedet. Skildring er en måte å skrive på, ikke en sjanger. Du finner den i både fortellinger og reportasjer."}
]},
{"id":"nnord","type":"velg","omraade":"Nynorsk","navn":"Nynorske ord","ferdighet":"Vanlege ord","merke":"Ordvekslaren","ikon":"ord","nivaa":1,"pakke":"nynorsk","regel":"Mange vanlege bokmålsord har eit anna ord på nynorsk. Lærer du dei vanlegaste, blir nynorsktekstar mykje lettare å skrive.","feil":"Jeg synes ikke jeg liker denne boken.","riktig":"Eg synest ikkje eg likar denne boka.","tips":"Sida markerer vanlege bokmålsord, som «ikke», «jeg» og «hva». Ho finn ikkje alle feil, så les gjennom sjølv òg.","marker":"(?<!\\p{L})(jeg|ikke|hun|hva|hvem|hvor|hvordan|hvorfor|noen|noe|mye|sier|fra|være|bare|uke|dem|deres|spiser|heter|selv|gjøre)(?!\\p{L})","markertekst":"Ord som kan vere bokmål","sporsmaal":[
  {"id":"nnord0","sp":"Kva heiter «jeg» på nynorsk?","valg":["eg","jei","ej"],"fork":"«Jeg» blir til «eg»."},
  {"id":"nnord1","sp":"Kva heiter «ikke» på nynorsk?","valg":["ikkje","ikke","itte"],"fork":"«Ikke» blir til «ikkje»."},
  {"id":"nnord2","sp":"Kva heiter «mye» på nynorsk?","valg":["mykje","mye","mykkje"],"fork":"«Mye» blir til «mykje»."},
  {"id":"nnord3","sp":"Kva heiter «boken» på nynorsk?","valg":["boka","boken","bokja"],"fork":"«Bok» er hokjønn på nynorsk: ei bok – boka."},
  {"id":"nnord4","sp":"Kva heiter «uke» på nynorsk?","valg":["veke","uke","vike"],"fork":"«Uke» blir til «veke»."}
]},
{"id":"nnpron","type":"velg","omraade":"Nynorsk","navn":"Nynorske pronomen","ferdighet":"Eg, ho, dei","merke":"Pronomenmeister","ikon":"person","nivaa":2,"pakke":"nynorsk","regel":"Nokre pronomen er annleis på nynorsk: «hun» blir «ho», og både «de» og «dem» blir «dei». Andre, som «meg» og «deg», er like.","feil":"Hun sa at hun ville bli med dem.","riktig":"Ho sa at ho ville bli med dei.","tips":"Sida markerer vanlege bokmålsord, som «ikke», «jeg» og «hva». Ho finn ikkje alle feil, så les gjennom sjølv òg.","marker":"(?<!\\p{L})(jeg|ikke|hun|hva|hvem|hvor|hvordan|hvorfor|noen|noe|mye|sier|fra|være|bare|uke|dem|deres|spiser|heter|selv|gjøre)(?!\\p{L})","markertekst":"Ord som kan vere bokmål","sporsmaal":[
  {"id":"nnpron0","sp":"Kva heiter «hun» på nynorsk?","valg":["ho","hu","hon"],"fork":"«Hun» blir til «ho»."},
  {"id":"nnpron1","sp":"Kva heiter «de» i «De spiller kamp» på nynorsk?","valg":["dei","de","dem"],"fork":"«De spiller» blir «Dei spelar»."},
  {"id":"nnpron2","sp":"Kva heiter «dem» i «Jeg så dem» på nynorsk?","valg":["dei","dem","de"],"fork":"Nynorsk brukar «dei» både for «de» og «dem»: Eg såg dei."},
  {"id":"nnpron3","sp":"Kva heiter «vi» på nynorsk?","valg":["vi eller me","oss","dykk"],"fork":"Både «vi» og «me» er rett. Vel éi form og bruk ho i heile teksten."},
  {"id":"nnpron4","sp":"Kva heiter «deres» i «Det er huset til Per og Kari. Det er deres hus»?","valg":["deira","deres","dykkar"],"fork":"«Deira» viser til dei andre. «Dykkar» bruker du når du snakkar til fleire."}
]},
{"id":"nnverb","type":"velg","omraade":"Nynorsk","navn":"Nynorske verb","ferdighet":"Kjem, seier, tenkjer","merke":"Verbmeister","ikon":"ord","nivaa":2,"pakke":"nynorsk","regel":"Mange vanlege verb ser litt annleis ut i presens på nynorsk: «kommer» blir «kjem», og «sier» blir «seier». Nokre verb har to rette former: både «tenkjer» og «tenker» er rett nynorsk.","feil":"Jeg kommer og sier at jeg tenker meg om.","riktig":"Eg kjem og seier at eg tenkjer meg om.","tips":"Sida markerer vanlege bokmålsord, som «ikke», «jeg» og «hva». Ho finn ikkje alle feil, så les gjennom sjølv òg.","marker":"(?<!\\p{L})(jeg|ikke|hun|hva|hvem|hvor|hvordan|hvorfor|noen|noe|mye|sier|fra|være|bare|uke|dem|deres|spiser|heter|selv|gjøre)(?!\\p{L})","markertekst":"Ord som kan vere bokmål","sporsmaal":[
  {"id":"nnverb0","sp":"Kva heiter «kommer» på nynorsk (presens)?","valg":["kjem","kjemer","komer"],"fork":"«Kommer» blir til «kjem»."},
  {"id":"nnverb1","sp":"Kva heiter «sier» på nynorsk?","valg":["seier","sier","seger"],"fork":"«Sier» blir til «seier»."},
  {"id":"nnverb2","sp":"Kva er rett nynorsk for «tenker»?","valg":["Både «tenkjer» og «tenker»","Berre «tenkjer»","Berre «tenker»"],"fork":"Verbet kan heite både «å tenkje» og «å tenke». Vel éi form og hald deg til ho."},
  {"id":"nnverb3","sp":"Kva heiter «spiser» på nynorsk?","valg":["et","spiser","åt"],"fork":"«Et» er presens. «Åt» er preteritum."},
  {"id":"nnverb4","sp":"Kva heiter «heter» på nynorsk?","valg":["heiter","heter","heitte"],"fork":"«Heiter» er presens. «Heitte» er preteritum."}
]},
{"id":"ogaa","type":"skriv","omraade":"Språk","navn":"Og eller å","ferdighet":"Den klassiske","merke":"Og-å-mester","ikon":"lenke","nivaa":1,"regel":"«Å» står foran et verb i infinitiv: å løpe. «Og» binder sammen: brød og ost. Er du usikker, sett setningen i fortid. Blir begge verbene fortid, skal det være «og»: Han står og venter – han sto og ventet. Etter sitte, ligge, stå og gå bruker vi «og».","instruks":"Skriv «og» eller «å».","sporsmaal":[
  {"id":"ogaa-0","sp":"Jeg liker ___ spille fotball.","godta":["å"],"fork":"«spille» er infinitiv."},
  {"id":"ogaa-1","sp":"Vi spiste pizza ___ drakk brus.","godta":["og"],"fork":"Binder sammen to handlinger."},
  {"id":"ogaa-2","sp":"Husk ___ ta med gymtøy.","godta":["å"],"fork":"«ta» er infinitiv."},
  {"id":"ogaa-3","sp":"Sara ___ Ali går i samme klasse.","godta":["og"],"fork":"Binder sammen to navn."},
  {"id":"ogaa-4","sp":"Det er gøy ___ lære noe nytt.","godta":["å"],"fork":"«lære» er infinitiv."},
  {"id":"ogaa-5","sp":"Han satt ___ leste hele kvelden.","godta":["og"],"fork":"To ting han gjorde: satt og leste."},
  {"id":"ogaa-6","sp":"Kan du hjelpe meg med ___ bære sekken?","godta":["å"],"fork":"«bære» er infinitiv."},
  {"id":"ogaa-7","sp":"Treneren ropte ___ vinket.","godta":["og"],"fork":"Ropte og vinket."},
  {"id":"ogaa-8","sp":"Jeg prøver ___ forstå oppgaven.","godta":["å"],"fork":"«forstå» er infinitiv."},
  {"id":"ogaa-9","sp":"Hun er snill ___ morsom.","godta":["og"],"fork":"Binder sammen to adjektiv."},
  {"id":"ogaa-10","sp":"Vi gleder oss til ___ reise.","godta":["å"],"fork":"«reise» er infinitiv."},
  {"id":"ogaa-11","sp":"Gå ___ hent ballen!","godta":["og"],"fork":"To oppfordringer: gå og hent."},
  {"id":"ogaa-12","sp":"Det begynte ___ snø.","godta":["å"],"fork":"«snø» er infinitiv."},
  {"id":"ogaa-13","sp":"Vi løp frem ___ tilbake.","godta":["og"],"fork":"Fast uttrykk: frem og tilbake."},
  {"id":"ogaa-14","sp":"Han står ___ venter på bussen.","godta":["og"],"fork":"I fortid: Han sto og ventet. Begge verbene bøyes."},
  {"id":"ogaa-15","sp":"Kan du være så snill ___ hjelpe meg?","godta":["å"],"fork":"«Å hjelpe» er infinitiv."},
  {"id":"ogaa-16","sp":"Hun gikk ___ la seg tidlig.","godta":["og"],"fork":"To handlinger i fortid: gikk og la seg."},
  {"id":"ogaa-17","sp":"Det er vanskelig ___ si nei.","godta":["å"],"fork":"«Å si» er infinitiv."},
  {"id":"ogaa-18","sp":"Vi ble sittende ___ prate hele natta.","godta":["og"],"fork":"Etter «sitte» bruker vi «og», også når det neste verbet står i infinitiv."},
  {"id":"ogaa-19","sp":"Jeg har glemt ___ låse døra.","godta":["å"],"fork":"I fortid: Jeg glemte å låse. Bare det første verbet bøyes."}
]},
{"id":"saer","type":"skriv","omraade":"Språk","navn":"Særskriving","ferdighet":"Ett ord eller to?","merke":"Ordbyggeren","ikon":"brikker","nivaa":1,"regel":"Sammensatte ord skrives i ett: fotballbane. Noen faste uttrykk skrives i to: i dag.","instruks":"Skriv det riktig. Skal det være ett ord eller flere?","sporsmaal":[
  {"id":"saer-0","sp":"fot ball bane","godta":["fotballbane"],"fork":"Ett sammensatt ord."},
  {"id":"saer-1","sp":"lege time","godta":["legetime"],"fork":"En time hos legen, skrevet i ett ord."},
  {"id":"saer-2","sp":"idag","godta":["i dag"],"fork":"Fast uttrykk i to ord."},
  {"id":"saer-3","sp":"syke pleier","godta":["sykepleier"],"fork":"Ett yrke, ett ord."},
  {"id":"saer-4","sp":"kjøle skap","godta":["kjøleskap"],"fork":"Ett ord."},
  {"id":"saer-5","sp":"for eksempel","godta":["for eksempel"],"fork":"Dette er allerede riktig skrevet i to ord. Skriv det samme."},
  {"id":"saer-6","sp":"skole sekk","godta":["skolesekk"],"fork":"Ett ord."},
  {"id":"saer-7","sp":"jord bær syltetøy","godta":["jordbærsyltetøy"],"fork":"Alt er én ting."},
  {"id":"saer-8","sp":"igår","godta":["i går"],"fork":"To ord."},
  {"id":"saer-9","sp":"ski tur","godta":["skitur"],"fork":"Ett ord."},
  {"id":"saer-10","sp":"lærer værelse","godta":["lærerværelse"],"fork":"Ett ord."},
  {"id":"saer-11","sp":"ananas ringer (på boks)","godta":["ananasringer"],"fork":"Det er navnet på matvaren, skrevet i ett ord."},
  {"id":"saer-12","sp":"imorgen","godta":["i morgen"],"fork":"To ord."},
  {"id":"saer-13","sp":"trenings økt","godta":["treningsøkt"],"fork":"Ett ord."},
  {"id":"saer-14","sp":"barne bursdag","godta":["barnebursdag"],"fork":"Ett ord."}
]},
{"id":"dobbel","type":"skriv","omraade":"Språk","navn":"Dobbel konsonant","ferdighet":"En eller to?","merke":"Dobbeltspilleren","ikon":"dobbel","nivaa":1,"regel":"Kort vokal gir ofte dobbel konsonant: takk. Lang vokal gir én: tak.","instruks":"Ett ord er feil. Skriv bare det ordet riktig.","sporsmaal":[
  {"id":"dobbel-0","sp":"Jeg håper du komer i kveld.","godta":["kommer"],"fork":"Kort o: mm."},
  {"id":"dobbel-1","sp":"Han sparket balen i mål.","godta":["ballen"],"fork":"En ball, ballen."},
  {"id":"dobbel-2","sp":"Vi må løpe til busen.","godta":["bussen"],"fork":"En buss, bussen."},
  {"id":"dobbel-3","sp":"Hun siter bakerst i klasserommet.","godta":["sitter"],"fork":"Å sitte."},
  {"id":"dobbel-4","sp":"Katen sov i sofaen.","godta":["katten"],"fork":"En katt, katten."},
  {"id":"dobbel-5","sp":"Jeg spiste midagsmat før treningen.","godta":["middagsmat"],"fork":"Dobbel d, som i «middag»."},
  {"id":"dobbel-6","sp":"Vi spiste midag klokka fem.","godta":["middag"],"fork":"Dobbel d."},
  {"id":"dobbel-7","sp":"Kan du hjelpe meg med lekssene?","godta":["leksene"],"fork":"En lekse, leksene."},
  {"id":"dobbel-8","sp":"Han hoper over gjerdet hver dag.","godta":["hopper"],"fork":"Å hoppe."},
  {"id":"dobbel-9","sp":"Jeg glemte lua på romet mitt.","godta":["rommet"],"fork":"Et rom, men rommet."},
  {"id":"dobbel-10","sp":"Snøen lå på taket, og hun sa tak for hjelpen.","godta":["takk"],"fork":"«Takk» har kort a."},
  {"id":"dobbel-11","sp":"Læreren sa at vi måtte være stile.","godta":["stille"],"fork":"Stille har dobbel l."},
  {"id":"dobbel-12","sp":"Vi vil gjerne vine kampen.","godta":["vinne"],"fork":"Å vinne."},
  {"id":"dobbel-13","sp":"Han drak et glass vann.","godta":["drakk"],"fork":"Å drikke – drakk."}
]},
{"id":"stor","type":"skriv","omraade":"Språk","navn":"Stor forbokstav","ferdighet":"Navn, steder, dager","merke":"Kapteinen","ikon":"stor","nivaa":1,"regel":"Navn og steder har stor bokstav. Dager, måneder og språk har liten.","instruks":"Skriv hele setningen riktig.","noyaktig":true,"sporsmaal":[
  {"id":"stor-0","sp":"i går møtte jeg ola i asker.","godta":["I går møtte jeg Ola i Asker."],"fork":"Setningsstart, navn og sted."},
  {"id":"stor-1","sp":"Vi har Norsk på Mandag.","godta":["Vi har norsk på mandag."],"fork":"Fag og dager har liten."},
  {"id":"stor-2","sp":"hun kommer fra spania og snakker Spansk.","godta":["Hun kommer fra Spania og snakker spansk."],"fork":"Land stort, språk lite."},
  {"id":"stor-3","sp":"Sommerferien starter i Juni.","godta":["Sommerferien starter i juni."],"fork":"Måneder har liten."},
  {"id":"stor-4","sp":"vi skal til oslo i jula.","godta":["Vi skal til Oslo i jula."],"fork":"Byen har stor. «jula» har liten."},
  {"id":"stor-5","sp":"Min hund heter bamse.","godta":["Min hund heter Bamse."],"fork":"Navn på dyr har stor."},
  {"id":"stor-6","sp":"På Fredag reiser emma til danmark.","godta":["På fredag reiser Emma til Danmark."],"fork":"Dag liten, navn og land stort."},
  {"id":"stor-7","sp":"mjøsa er den største innsjøen i norge.","godta":["Mjøsa er den største innsjøen i Norge."],"fork":"Stedsnavn."}
]},
{"id":"komma","type":"skriv","omraade":"Språk","navn":"Komma","ferdighet":"Pausen som teller","merke":"Kommakongen","ikon":"komma","nivaa":2,"regel":"Komma etter en leddsetning som står først, og foran «men».","instruks":"Skriv hele setningen riktig.","noyaktig":true,"sporsmaal":[
  {"id":"komma-0","sp":"Når kampen er ferdig drar vi hjem.","godta":["Når kampen er ferdig, drar vi hjem."],"fork":"Leddsetningen står først."},
  {"id":"komma-1","sp":"Jeg ville bli med men jeg var syk.","godta":["Jeg ville bli med, men jeg var syk."],"fork":"Komma foran «men»."},
  {"id":"komma-2","sp":"Hvis det regner blir vi inne.","godta":["Hvis det regner, blir vi inne."],"fork":"Leddsetningen står først."},
  {"id":"komma-3","sp":"Hun trente hardt men laget tapte.","godta":["Hun trente hardt, men laget tapte."],"fork":"Komma foran «men»."},
  {"id":"komma-4","sp":"Fordi bussen var sen kom jeg for sent.","godta":["Fordi bussen var sen, kom jeg for sent."],"fork":"Leddsetningen står først."},
  {"id":"komma-5","sp":"Da jeg våknet var det mørkt.","godta":["Da jeg våknet, var det mørkt."],"fork":"Leddsetningen står først."},
  {"id":"komma-6","sp":"Selv om han var trøtt fortsatte han.","godta":["Selv om han var trøtt, fortsatte han."],"fork":"Leddsetningen står først."},
  {"id":"komma-7","sp":"Boka er lang men den er spennende.","godta":["Boka er lang, men den er spennende."],"fork":"Komma foran «men»."}
]},
{"id":"danaar","type":"skriv","omraade":"Språk","navn":"Da eller når","ferdighet":"Én gang eller flere?","merke":"Tidsreisende","ikon":"klokke","nivaa":1,"regel":"«Da»: én gang i fortiden. «Når»: nåtid, framtid eller noe som skjedde mange ganger.","instruks":"Skriv «da» eller «når».","sporsmaal":[
  {"id":"danaar-0","sp":"___ jeg var seks år, begynte jeg på skolen.","godta":["da"],"fork":"Én gang i fortiden."},
  {"id":"danaar-1","sp":"___ du kommer hjem, skal vi spise.","godta":["når"],"fork":"Framtid."},
  {"id":"danaar-2","sp":"___ det begynte å snø julaften i fjor, gikk vi ut.","godta":["da"],"fork":"Én bestemt gang i fortiden."},
  {"id":"danaar-3","sp":"___ vi vant finalen i fjor, gråt treneren.","godta":["da"],"fork":"Én bestemt gang."},
  {"id":"danaar-4","sp":"Jeg blir glad ___ sola skinner.","godta":["når"],"fork":"Skjer mange ganger."},
  {"id":"danaar-5","sp":"Det ringte akkurat ___ jeg gikk ut.","godta":["da"],"fork":"Én gang i fortiden."},
  {"id":"danaar-6","sp":"___ jeg blir voksen, vil jeg reise.","godta":["når"],"fork":"Framtid."},
  {"id":"danaar-7","sp":"Hun lo høyt ___ hun så bildet i går.","godta":["da"],"fork":"Én gang i går."}
]},
{"id":"dedem","type":"skriv","omraade":"Språk","navn":"De eller dem","ferdighet":"Hvem gjør hva?","merke":"Lagspilleren","ikon":"person","nivaa":1,"regel":"«De» gjør noe (som jeg). «Dem» får noe gjort med seg (som meg).","instruks":"Skriv «de» eller «dem».","sporsmaal":[
  {"id":"dedem-0","sp":"___ spiller kamp i morgen.","godta":["de"],"fork":"De gjør noe."},
  {"id":"dedem-1","sp":"Jeg så ___ på butikken.","godta":["dem"],"fork":"De blir sett. Da heter det «dem»."},
  {"id":"dedem-2","sp":"Kan du gi boka til ___?","godta":["dem"],"fork":"Etter «til»: dem."},
  {"id":"dedem-3","sp":"I går dro ___ på kino.","godta":["de"],"fork":"De gjorde noe."},
  {"id":"dedem-4","sp":"Læreren hjalp ___ med oppgaven.","godta":["dem"],"fork":"Hjalp dem."},
  {"id":"dedem-5","sp":"Hvor bor ___ nå?","godta":["de"],"fork":"De bor."},
  {"id":"dedem-6","sp":"Vi spilte mot ___ i fjor.","godta":["dem"],"fork":"Etter «mot»: dem."},
  {"id":"dedem-7","sp":"Snart kommer ___ hjem.","godta":["de"],"fork":"De kommer."}
]},
{"id":"hunhenne","type":"skriv","omraade":"Språk","navn":"Han, ham, hun, henne","ferdighet":"Små ord, store feil","merke":"Pronomenproff","ikon":"person","nivaa":2,"regel":"«Hun» og «han» gjør noe (subjekt). «Henne» og «ham» får noe gjort med seg (objekt). Som objekt er både «ham» og «han» riktig bokmål.","instruks":"Skriv «han», «ham», «hun» eller «henne».","sporsmaal":[
  {"id":"hunhenne-0","sp":"Jeg ringte til Mia og spurte ___ (Mia) om leksene.","godta":["henne"],"fork":"Spurte henne."},
  {"id":"hunhenne-1","sp":"___ (Mia) svarte med en gang.","godta":["hun"],"fork":"Hun svarte."},
  {"id":"hunhenne-2","sp":"Treneren ga ballen til ___ (Ida).","godta":["henne"],"fork":"Etter «til»: henne."},
  {"id":"hunhenne-3","sp":"I dag er ___ (Ida) kaptein.","godta":["hun"],"fork":"Hun er."},
  {"id":"hunhenne-4","sp":"Vi heiet på ___ (Per).","godta":["ham","han"],"fork":"Både «ham» og «han» er lov."},
  {"id":"hunhenne-5","sp":"___ (Per) scoret to mål.","godta":["han"],"fork":"Han scoret."}
]},
{"id":"ordklasser","type":"skriv","omraade":"Språk","navn":"Ordklasser","ferdighet":"Substantiv, verb, adjektiv ...","merke":"Ordklassemester","ikon":"merkelapp","nivaa":2,"regel":"Substantiv er navn på ting, personer og steder. Verb forteller hva noen gjør eller hva som skjer. Adjektiv beskriver substantiv. Pronomen står i stedet for et navn. Adverb forteller blant annet når, hvor og hvor ofte.","instruks":"Hvilken ordklasse er det uthevede ordet? Skriv substantiv, verb, adjektiv, adverb eller pronomen.","sporsmaal":[
  {"id":"ordklasser-0","sp":"Hunden **løp** fort over bakken.","godta":["verb"],"fork":"Løp forteller hva hunden gjorde."},
  {"id":"ordklasser-1","sp":"Den **røde** bilen sto parkert.","godta":["adjektiv"],"fork":"Røde beskriver bilen."},
  {"id":"ordklasser-2","sp":"**Læreren** delte ut bøker.","godta":["substantiv"],"fork":"Læreren er en person."},
  {"id":"ordklasser-3","sp":"Hun kommer **aldri** for sent.","godta":["adverb"],"fork":"«Aldri» forteller hvor ofte."},
  {"id":"ordklasser-4","sp":"**Han** glemte sekken sin hjemme.","godta":["pronomen"],"fork":"Han står i stedet for et navn."},
  {"id":"ordklasser-5","sp":"Vi spiste en **stor** pizza i går.","godta":["adjektiv"],"fork":"Stor beskriver pizzaen."},
  {"id":"ordklasser-6","sp":"Ballen **traff** stolpen.","godta":["verb"],"fork":"Traff forteller hva som skjedde."},
  {"id":"ordklasser-7","sp":"**Skolen** ligger nær sjøen.","godta":["substantiv"],"fork":"Skolen er et sted."}
]},
{"id":"verbtid","type":"skriv","omraade":"Språk","navn":"Verbtider","ferdighet":"Presens, preteritum, perfektum","merke":"Tidsmester","ikon":"klokke","nivaa":2,"regel":"Presens er nåtid (jeg løper). Preteritum er fortid (jeg løp). «Løpt» alene heter perfektum partisipp. Sammen med «har» blir det presens perfektum (har løpt), og sammen med «hadde» blir det preteritum perfektum (hadde løpt).","instruks":"Skriv verbet i den formen som står i parentesen.","sporsmaal":[
  {"id":"verbtid-0","sp":"I går ___ vi fotball hele ettermiddagen. (spille, preteritum)","godta":["spilte"],"fork":"Å spille – spiller – spilte – har spilt."},
  {"id":"verbtid-1","sp":"Hver dag ___ jeg til skolen. (gå, presens)","godta":["går"],"fork":"Å gå – går – gikk – har gått."},
  {"id":"verbtid-2","sp":"Jeg har allerede ___ leksene mine. (gjøre, perfektum partisipp)","godta":["gjort"],"fork":"«Gjort» er perfektum partisipp. «Har gjort» er presens perfektum."},
  {"id":"verbtid-3","sp":"I morgen skal vi ___ til hytta. (reise, infinitiv)","godta":["reise"],"fork":"Etter «skal» bruker vi infinitiv, uten «å»."},
  {"id":"verbtid-4","sp":"Hun ___ ferdig boka i går kveld. (lese, preteritum)","godta":["leste"],"fork":"Å lese – leser – leste – har lest."},
  {"id":"verbtid-5","sp":"Vi ___ middag klokka seks. (spise, presens)","godta":["spiser"],"fork":"Å spise – spiser – spiste – har spist."},
  {"id":"verbtid-6","sp":"Han hadde aldri ___ den filmen før. (se, perfektum partisipp)","godta":["sett"],"fork":"«Sett» er perfektum partisipp. «Hadde sett» er preteritum perfektum."},
  {"id":"verbtid-7","sp":"Nå ___ alle i klassen. (le, presens)","godta":["ler"],"fork":"Å le – ler – lo – har ledd."}
]},
{"id":"setningsbygning","type":"skriv","omraade":"Språk","navn":"Setningsbygning","ferdighet":"Ord på rett plass","merke":"Byggmester","ikon":"avsnitt","nivaa":2,"regel":"I en vanlig fortellende setning står verbet på andreplass. Starter du med noe annet enn den som gjør noe, må verbet likevel komme som nummer to: «I dag er jeg glad», ikke «I dag jeg er glad».","instruks":"Lag en fortellende setning. Bruk alle ordene, stor forbokstav og punktum. Flere rekkefølger kan være riktige.","noyaktig":true,"helsetning":true,"sporsmaal":[
  {"id":"setningsbygning-0","sp":"i dag / jeg / er / glad","godta":["I dag er jeg glad.","Jeg er glad i dag.","Glad er jeg i dag.","Jeg er i dag glad."],"fork":"Starter du med «i dag», må verbet komme rett etter.","sporreform":["Er jeg glad i dag?"]},
  {"id":"setningsbygning-1","sp":"ofte / vi / fotball / spiller","godta":["Vi spiller ofte fotball.","Ofte spiller vi fotball.","Fotball spiller vi ofte.","Vi spiller fotball ofte."],"fork":"Verbet «spiller» står på andreplass.","sporreform":["Spiller vi ofte fotball?","Spiller vi fotball ofte?"]},
  {"id":"setningsbygning-2","sp":"i kveld / skal / vi / se en film","godta":["I kveld skal vi se en film.","Vi skal se en film i kveld.","Vi skal i kveld se en film.","Se en film skal vi i kveld."],"fork":"Starter du med «i kveld», må verbet «skal» komme rett etter.","sporreform":["Skal vi se en film i kveld?","Skal vi i kveld se en film?"]},
  {"id":"setningsbygning-3","sp":"hun / liker / bøker / godt","godta":["Hun liker bøker godt.","Hun liker godt bøker.","Bøker liker hun godt.","Godt liker hun bøker."],"fork":"Verbet «liker» står på andreplass.","sporreform":["Liker hun bøker godt?"]},
  {"id":"setningsbygning-4","sp":"plutselig / regnet / det","godta":["Plutselig regnet det.","Det regnet plutselig."],"fork":"Starter du med «plutselig», må verbet komme rett etter.","sporreform":["Regnet det plutselig?"]},
  {"id":"setningsbygning-5","sp":"på skolen / vi / møtes / klokka åtte","godta":["På skolen møtes vi klokka åtte.","Vi møtes på skolen klokka åtte.","Vi møtes klokka åtte på skolen.","Klokka åtte møtes vi på skolen."],"fork":"Starter du med «på skolen», må verbet komme rett etter.","sporreform":["Møtes vi på skolen klokka åtte?","Møtes vi klokka åtte på skolen?"]},
  {"id":"setningsbygning-6","sp":"aldri / han / glemmer / bursdagen min","godta":["Han glemmer aldri bursdagen min.","Aldri glemmer han bursdagen min.","Bursdagen min glemmer han aldri."],"fork":"Verbet «glemmer» står på andreplass.","sporreform":["Glemmer han aldri bursdagen min?"]},
  {"id":"setningsbygning-7","sp":"i morgen / kommer / bestemor / på besøk","godta":["I morgen kommer bestemor på besøk.","Bestemor kommer på besøk i morgen.","På besøk kommer bestemor i morgen.","Bestemor kommer i morgen på besøk."],"fork":"Starter du med «i morgen», må verbet komme rett etter.","sporreform":["Kommer bestemor på besøk i morgen?","Kommer bestemor i morgen på besøk?"]}
]}
];
