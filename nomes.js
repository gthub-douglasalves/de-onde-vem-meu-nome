// Dicionário de origens e significados
//
// Uma linha por nome, com os campos separados por " | ":
//   nomes (o primeiro é o principal; os outros são variantes da mesma raiz)
//   | grafia | código da bandeira | país de origem | origem | significado
//
// A bandeira mostra o país atual ligado à língua ou ao povo que criou o nome
// (latim -> Itália, hebraico -> Israel, tupi -> Brasil, e assim por diante).
// Para cadastrar um nome novo, é só acrescentar uma linha entre as crases.
// O código da bandeira é o nome de um arquivo da pasta "bandeiras".

const BASE_DE_NOMES = `
douglas, dolglas, duglas, dowglas, dhouglas, dougllas, doulglas | Douglas | gb-sct | Escócia | gaélica escocesa | Vem do gaélico "dubh ghlas", que quer dizer "rio escuro" ou "água escura". Era o nome de um rio e de um dos clãs mais poderosos da Escócia antes de virar nome próprio.
maria, mirian, miriam, mary, marie, mariah | Maria | il | Israel | hebraica | Vem de Miryam. O significado é debatido: as leituras mais citadas são "a amada" e "senhora soberana".
jose, joseph, josefa, josefina, giuseppe, josef | José | il | Israel | hebraica | Vem de Yosef, "Deus acrescenta" ou "aquele que acrescenta".
ana, anna, anne, hannah, ane, anita, anny, annie | Ana | il | Israel | hebraica | Vem de Hannah, "graça" ou "cheia de graça".
joao, joana, john, jhon, juan, ruan, jean, giovanni, giovanna, giovana, geovana, geovanna, geovane, giovani, ivan, ian, yan, johnny, jhonny, jane, janete, vania | João | il | Israel | hebraica | Vem de Yohanan, "Deus é gracioso" ou "agraciado por Deus".
antonio, antonia, anthony, antony, antonella, antonela, antonieta, tony | Antônio | it | Itália | latina (Roma Antiga) | Vem de Antonius, nome de uma família romana. O sentido original é incerto; a tradição o liga a "valioso", "de valor inestimável".
francisco, francisca, franciele, francielle, francine, francis, francesco, francesca | Francisco | it | Itália | italiana | Vem do latim medieval Franciscus, "francês" ou "homem livre". Espalhou-se pelo mundo por causa de São Francisco de Assis.
pedro, peter, pietro, pietra, pierre, petra | Pedro | gr | Grécia | grega | Vem de Petros, "pedra" ou "rocha".
carlos, carla, karla, charles, karl, carl, carlo, carol, carolina, caroline, karoline, carolaine | Carlos | de | Alemanha | germânica | Vem de Karl, "homem livre" ou "homem do povo".
lucas, luca, lucca, luke | Lucas | gr | Grécia | grega | Vem de Loukas, "natural da Lucânia", região do sul da Itália; também é associado a "luminoso".
luiz, luis, luiza, luisa, louis, louise, ludwig, luigi | Luiz | de | Alemanha | germânica | Vem de Hlodwig (Ludwig), "guerreiro famoso" ou "célebre na batalha".
paulo, paula, paul, pablo, paolo, paola, paulina, pauline | Paulo | it | Itália | latina (Roma Antiga) | Vem de Paulus, "pequeno" ou "humilde".
gabriel, gabriela, gabriele, gabrielle, gabrielly, gabriella | Gabriel | il | Israel | hebraica | Vem de Gavri'el, "homem de Deus" ou "Deus é a minha força".
marcos, marcus, marco, mark | Marcos | it | Itália | latina (Roma Antiga) | Vem de Marcus, ligado a Marte, o deus romano da guerra; por isso é lido como "guerreiro".
davi, david, davy | Davi | il | Israel | hebraica | Vem de David, "amado" ou "querido".
rafael, rafaela, raphael, rafaella, raphaela | Rafael | il | Israel | hebraica | Vem de Refa'el, "Deus curou".
daniel, daniela, daniele, danielle, daniella, danielly, danilo | Daniel | il | Israel | hebraica | Vem de Daniyyel, "Deus é o meu juiz".
miguel, michael, maicon, maycon, maikon, michel, michele, michelle, michelly, micaela, micael, mikael | Miguel | il | Israel | hebraica | Vem de Mikha'el, que é uma pergunta: "quem é como Deus?".
gustavo, gustav | Gustavo | se | Suécia | nórdica (sueca) | Vem de Gustav, provavelmente "cajado dos godos": o apoio, o sustentáculo do povo.
felipe, filipe, philip, phelipe, fellipe, felippe, philippe, filipa | Felipe | gr | Grécia | grega | Vem de Philippos, "amigo dos cavalos".
guilherme, william, willian, wiliam, wilhelm, guillermo | Guilherme | de | Alemanha | germânica | Vem de Wilhelm, junção de "vontade" e "elmo": o "protetor decidido".
eduardo, eduarda, edward | Eduardo | gb-eng | Inglaterra | inglesa (anglo-saxã) | Vem de Eadweard, "guardião das riquezas" ou "protetor próspero".
mateus, matheus, matthew, matteo, mateo, mathias, matias | Mateus | il | Israel | hebraica | Vem de Mattityahu, "dom de Deus" ou "presente de Deus".
bruno, bruna | Bruno | de | Alemanha | germânica | Vem de brun, "moreno", "de cor escura"; também é ligado a "couraça", a armadura do guerreiro.
marcelo, marcela, marcello, marcelle, marcella | Marcelo | it | Itália | latina (Roma Antiga) | Vem de Marcellus, diminutivo de Marcus: "pequeno guerreiro".
arthur, artur | Arthur | gb-wls | País de Gales | celta (galesa) | Origem debatida; a explicação mais aceita vem do celta artos, "urso". Ficou famoso pela lenda do Rei Arthur.
leonardo, leonard | Leonardo | de | Alemanha | germânica | Vem de Leonhard, "forte como um leão".
rodrigo, roderick, rui, ruy | Rodrigo | de | Alemanha | germânica | Vem de Hrodric, "rei famoso" ou "governante célebre". Chegou à Península Ibérica com os visigodos.
fernando, fernanda, ferdinando, hernando, hernan | Fernando | de | Alemanha | germânica | Vem de Ferdinand, "ousado na viagem" ou "viajante corajoso". Chegou à Península Ibérica com os visigodos.
jorge, george, georgia, giorgio | Jorge | gr | Grécia | grega | Vem de Georgios, "agricultor", "aquele que trabalha a terra".
andre, andrea, andreia, andressa, andreza, andrew, andres | André | gr | Grécia | grega | Vem de Andreas, "viril", "corajoso".
ricardo, richard | Ricardo | de | Alemanha | germânica | Vem de Ricohard, "governante forte", "poderoso e valente".
alexandre, alexandra, alessandra, alessandro, alex, alexander, alexsandro, alexsandra, alexia, sandro, sandra | Alexandre | gr | Grécia | grega | Vem de Alexandros, "defensor dos homens", "protetor da humanidade".
roberto, roberta, robert | Roberto | de | Alemanha | germânica | Vem de Hrodebert, "fama brilhante", "ilustre pela glória".
sergio, serge | Sérgio | it | Itália | latina (Roma Antiga) | Vem de Sergius, nome de uma antiga família romana. O sentido original é incerto; a tradição o lê como "guardião", "protetor".
tiago, thiago, iago, yago, jaco, jacob, james, jaime, jacques, jaqueline, jacqueline, santiago | Tiago | il | Israel | hebraica | Nasceu de "Sant'Iago", forma antiga de Jacó (Ya'aqov), "aquele que segura pelo calcanhar" ou "o que vem depois".
vinicius | Vinícius | it | Itália | latina (Roma Antiga) | Vem de Vinicius, nome de família romana ligado a vinum, "vinho".
diego, diogo | Diego | es | Espanha | espanhola | Origem debatida: pode ser uma forma de Tiago ou vir do latim Didacus, "instruído".
henrique, henry, enrique, enrico, heinrich, henri | Henrique | de | Alemanha | germânica | Vem de Heinrich, "senhor do lar", "governante da casa".
joaquim, joaquina, joachim | Joaquim | il | Israel | hebraica | Vem de Yehoyaqim, "Deus estabelece", "aquele que Deus eleva".
samuel | Samuel | il | Israel | hebraica | Vem de Shemu'el, "nome de Deus" ou "Deus ouviu".
victor, vitor, vittorio | Victor | it | Itália | latina (Roma Antiga) | Vem de victor, "vencedor", "vitorioso".
vitoria, victoria | Vitória | it | Itália | latina (Roma Antiga) | Vem de victoria, "vitória", "triunfo". Era também o nome da deusa romana da vitória.
caio, gaio | Caio | it | Itália | latina (Roma Antiga) | Vem de Gaius, um dos prenomes romanos mais antigos, associado a "alegre", "feliz".
igor | Igor | ru | Rússia | russa | Forma russa do nórdico Ingvarr, "guerreiro do deus Ing".
julio, julia, juliana, juliano, julie, juliane, giulia, julian, juliete, julieta | Júlio | it | Itália | latina (Roma Antiga) | Vem de Iulius, nome da família de Júlio César. É lido como "jovem", "cheio de juventude".
cesar, cezar | César | it | Itália | latina (Roma Antiga) | Vem de Caesar, sobrenome de Júlio César que virou título dos imperadores. A leitura tradicional é "cabeludo", "de cabeleira farta".
renato, renata, rene, renee | Renato | it | Itália | latina | Vem de Renatus, "renascido", "nascido de novo".
fabio, fabia, fabiano, fabiana, fabiane, fabiola | Fábio | it | Itália | latina (Roma Antiga) | Vem de Fabius, nome de família romana ligado a faba, "fava": o "cultivador de favas".
leandro, leandra | Leandro | gr | Grécia | grega | Vem de Leandros, "homem-leão".
mauricio, mauro, maura, maurice | Maurício | it | Itália | latina (Roma Antiga) | Vem de Mauritius, "mouro", "de pele escura".
wagner, vagner | Wagner | de | Alemanha | alemã | Vem do sobrenome alemão Wagner, a profissão de "fabricante de carroças".
wellington, welington, wellinton, uelinton | Wellington | gb-eng | Inglaterra | inglesa | Nome de lugar na Inglaterra que virou sobrenome e título: ficou famoso com o Duque de Wellington, que derrotou Napoleão.
washington | Washington | gb-eng | Inglaterra | inglesa | Nome de um povoado inglês ("a vila do povo de Wassa") que virou sobrenome, o de George Washington.
anderson, andersen | Anderson | gb-eng | Inglaterra | inglesa | Sobrenome que quer dizer "filho de Andrew (André)".
jefferson, jeferson, geferson | Jefferson | gb-eng | Inglaterra | inglesa | Sobrenome que quer dizer "filho de Jeffrey".
edson, edison | Edson | gb-eng | Inglaterra | inglesa | Sobrenome que quer dizer "filho de Ed (Edward)".
milton | Milton | gb-eng | Inglaterra | inglesa | Nome de lugar que virou sobrenome: "a vila do moinho".
nelson | Nelson | gb-eng | Inglaterra | inglesa | Sobrenome que quer dizer "filho de Neil".
wilson, uilson | Wilson | gb-eng | Inglaterra | inglesa | Sobrenome que quer dizer "filho de Will (William)".
robson, robinson | Robson | gb-eng | Inglaterra | inglesa | Sobrenome que quer dizer "filho de Rob (Robert)".
emerson, emersom | Emerson | gb-eng | Inglaterra | inglesa | Sobrenome que quer dizer "filho de Emery".
everton, ewerton, heverton | Everton | gb-eng | Inglaterra | inglesa | Nome de lugar na Inglaterra: "a vila dos javalis".
wesley, weslley, uesley, weslei | Wesley | gb-eng | Inglaterra | inglesa | Nome de lugar que virou sobrenome: "a campina do oeste".
jackson, jakson, jacson | Jackson | gb-eng | Inglaterra | inglesa | Sobrenome que quer dizer "filho de Jack".
cleiton, clayton, kleiton, cleyton | Cleiton | gb-eng | Inglaterra | inglesa | Vem de Clayton, nome de lugar: "o povoado da terra argilosa".
osvaldo, oswaldo | Osvaldo | gb-eng | Inglaterra | inglesa (anglo-saxã) | Vem de Osweald, "poder divino".
alfredo, alfred | Alfredo | gb-eng | Inglaterra | inglesa (anglo-saxã) | Vem de Ælfræd, "conselho dos elfos", ou seja, "conselheiro sábio".
kevin, kevyn, keven | Kevin | ie | Irlanda | irlandesa (gaélica) | Vem de Caoimhín, "de nascimento nobre", "gentil".
ryan, rian, rayan | Ryan | ie | Irlanda | irlandesa (gaélica) | Vem do sobrenome Ó Riain, "pequeno rei".
bryan, brian, brayan, braian | Bryan | ie | Irlanda | irlandesa (gaélica) | Vem de Brian, provavelmente "nobre", "elevado".
oscar | Oscar | ie | Irlanda | irlandesa (gaélica) | Na tradição irlandesa quer dizer "amigo dos cervos". Também é ligado ao anglo-saxão Osgar, "lança divina".
kelly, kely, keli, kelli | Kelly | ie | Irlanda | irlandesa (gaélica) | Vem do sobrenome Ó Ceallaigh, lido como "guerreiro" ou "de cabeça brilhante".
wallace, walace | Wallace | gb-sct | Escócia | escocesa | Vem do sobrenome escocês Wallace, do anglo-normando waleis: "galês", "estrangeiro".
ronaldo, ronald | Ronaldo | gb-sct | Escócia | nórdica (via Escócia) | Vem do nórdico Rögnvaldr, "aquele que governa com conselhos", na forma escocesa Ronald.
brenda | Brenda | gb-sct | Escócia | nórdica (via Escócia) | Vem do nórdico Brandr, "espada", pelas ilhas do norte da Escócia.
breno, brenno | Breno | fr | França | celta (gaulesa) | Vem de Brennus, nome de chefes gauleses da Antiguidade; é lido como "chefe", "líder".
alan, allan, alain, allen, alana, alanna, allana | Alan | fr | França | celta (bretã) | Nome bretão levado à Inglaterra pelos normandos. O sentido é incerto: as leituras comuns são "rocha" e "belo".
gael | Gael | fr | França | celta (bretã) | Forma do bretão Gaël. O sentido é incerto e costuma ser ligado a "gaélico", o povo celta.
enzo | Enzo | it | Itália | italiana | Forma italiana curta de nomes como Lorenzo e Vincenzo; também é ligado ao germânico Heinz (Henrique), "senhor do lar".
lorenzo, lourenco, laurence, lawrence, lorenza | Lorenzo | it | Itália | italiana | Forma italiana de Lourenço, do latim Laurentius: "natural de Laurento" ou "coroado de louros".
heitor, hector | Heitor | gr | Grécia | grega | Vem de Hektor, "aquele que guarda", "o que resiste". É o herói troiano da Ilíada.
theo, teo, teodoro, theodoro, theodore, teodora | Theo | gr | Grécia | grega | Vem de theos, "Deus". É a forma curta de Teodoro, "presente de Deus".
bernardo, bernard, bernadete, bernardete | Bernardo | de | Alemanha | germânica | Vem de Bernhard, "forte como um urso".
benjamin, benjamim | Benjamin | il | Israel | hebraica | Vem de Binyamin, "filho da mão direita", ou seja, "filho da felicidade".
nicolas, nicolau, nicholas, nicollas, nicole, nicolle, nicoly, nicolly, nicola | Nicolas | gr | Grécia | grega | Vem de Nikolaos, "vitória do povo".
isaac, isaque, isac | Isaac | il | Israel | hebraica | Vem de Yitzhak, "ele ri" ou "riso".
noah, noe | Noah | il | Israel | hebraica | Vem de Noach, "descanso", "repouso".
murilo, murillo | Murilo | es | Espanha | espanhola | Vem do sobrenome espanhol Murillo, "pequeno muro".
otavio, octavio, otavia, octavia | Otávio | it | Itália | latina (Roma Antiga) | Vem de Octavius, "oitavo": tradicionalmente, o oitavo filho.
emanuel, manuel, manoel, manuela, manoela, manuella, emanuele, emanuelle, emanuelly, emanuela, emmanuel | Emanuel | il | Israel | hebraica | Vem de Immanu'el, "Deus conosco".
raimundo, raimunda, raymond, ramon | Raimundo | de | Alemanha | germânica | Vem de Raginmund, "protetor sábio", "o que protege com bons conselhos".
sebastiao, sebastian, sebastiana | Sebastião | gr | Grécia | grega | Vem de Sebastianos, de sebastos: "venerável", "sagrado".
geraldo, geralda, gerald, gerard, gerardo | Geraldo | de | Alemanha | germânica | Vem de Gerwald, "aquele que governa com a lança".
rogerio, roger, rogeria | Rogério | de | Alemanha | germânica | Vem de Hrodger, "lança famosa", "guerreiro célebre".
flavio, flavia, flaviano, flaviana, flaviane | Flávio | it | Itália | latina (Roma Antiga) | Vem de Flavius, "dourado", "de cabelos louros".
reinaldo, reginaldo, reynaldo, reginald | Reinaldo | de | Alemanha | germânica | Vem de Raginwald, "aquele que governa com conselhos".
marcio, marcia | Márcio | it | Itália | latina (Roma Antiga) | Vem de Marcius, "dedicado a Marte", o deus romano da guerra.
cristiano, cristian, christian, cristhian, kristian, cristiana, cristiane, christiane, cristina, christina, cristine | Cristiano | it | Itália | latina | Vem de Christianus, "cristão", "seguidor de Cristo".
adriano, adriana, adrian, adriane, adrien | Adriano | it | Itália | latina (Roma Antiga) | Vem de Hadrianus, "natural de Ádria", cidade do norte da Itália que deu nome ao Mar Adriático.
hugo, ugo | Hugo | de | Alemanha | germânica | Vem de hug, "mente", "espírito", "inteligência".
yuri, iuri, yury | Yuri | ru | Rússia | russa | Forma russa de Jorge, do grego Georgios, "agricultor".
italo | Ítalo | it | Itália | latina (Roma Antiga) | Vem de Italus, "italiano", "natural da Itália".
jonas | Jonas | il | Israel | hebraica | Vem de Yonah, "pomba".
josue, joshua | Josué | il | Israel | hebraica | Vem de Yehoshua, "Deus é salvação".
jesus | Jesus | il | Israel | hebraica | Vem de Yeshua, "Deus salva".
moises, moses | Moisés | il | Israel | hebraica | Vem de Moshe, tradicionalmente "tirado das águas". Pode ter raiz no egípcio mes, "filho".
elias, elijah | Elias | il | Israel | hebraica | Vem de Eliyahu, "o meu Deus é Javé".
saulo, saul | Saulo | il | Israel | hebraica | Vem de Sha'ul, "pedido", "desejado".
tomas, thomas, tomaz, thomaz, tome | Tomás | sy | Síria | aramaica | Vem do aramaico Te'oma, "gêmeo". O aramaico era a língua da antiga região de Aram, hoje Síria.
mario | Mário | it | Itália | latina (Roma Antiga) | Vem de Marius, nome de família romana ligado a Marte, deus da guerra, ou a mas, "másculo".
mariana, mariane, marianna, mariano | Mariana | it | Itália | latina (Roma Antiga) | Vem de Marianus, "da família de Mário". No uso popular, também é entendido como a junção de Maria e Ana.
eric, erick, erik, erica, erika, ericka | Eric | no | Noruega | nórdica | Vem de Eiríkr, "governante eterno", "sempre poderoso".
ingrid, ingride | Ingrid | no | Noruega | nórdica | Junta o nome do deus Ing com "bela": "a beleza de Ing".
claudio, claudia, claudete, claude | Cláudio | it | Itália | latina (Roma Antiga) | Vem de Claudius, nome de uma família romana, de claudus: "coxo", "manco".
celso, celsa | Celso | it | Itália | latina (Roma Antiga) | Vem de Celsus, "elevado", "sublime".
cicero, cicera | Cícero | it | Itália | latina (Roma Antiga) | Vem de Cicero, de cicer: "grão-de-bico". Era o apelido de família do famoso orador romano.
severino, severina, severo | Severino | it | Itália | latina (Roma Antiga) | Vem de Severinus, de severus: "sério", "austero".
benedito, benedita, bento, benedict | Benedito | it | Itália | latina | Vem de Benedictus, "abençoado", "bendito".
domingos, domingas, dominique, domenico, dominic | Domingos | it | Itália | latina | Vem de Dominicus, "do Senhor", "que pertence a Deus". Era dado a quem nascia no domingo.
lucia, lucio, luzia, lucy, luciano, luciana, luciane, lucian | Lúcia | it | Itália | latina (Roma Antiga) | Vem de lux, "luz": "luminosa", "nascida com a luz do dia".
fabricio, fabricia | Fabrício | it | Itália | latina (Roma Antiga) | Vem de Fabricius, de faber: "artesão", "ferreiro".
patricia, patricio, patrick, patrik | Patrícia | it | Itália | latina (Roma Antiga) | Vem de patricius, "nobre", "da classe dos patrícios" de Roma.
vicente, vincent, vincenzo | Vicente | it | Itália | latina (Roma Antiga) | Vem de Vincentius, "vencedor", "aquele que vence".
walter, valter | Walter | de | Alemanha | germânica | Vem de Walthari, "comandante do exército".
alberto, alberta, albert, adalberto | Alberto | de | Alemanha | germânica | Vem de Adalbert, "nobre e brilhante".
augusto, augusta, agostinho | Augusto | it | Itália | latina (Roma Antiga) | Vem de augustus, "sagrado", "venerável", "majestoso". Foi o título do primeiro imperador romano.
gilberto, gilbert | Gilberto | de | Alemanha | germânica | Vem de Gisilbert, "promessa brilhante".
raul, raoul, ralph | Raul | de | Alemanha | germânica | Vem de Radulf, junção de "conselho" e "lobo": o "lobo conselheiro".
arnaldo | Arnaldo | de | Alemanha | germânica | Vem de Arnwald, "aquele que governa como a águia".
armando | Armando | de | Alemanha | germânica | Vem de Hermann, "homem do exército", "guerreiro".
orlando, rolando, roland | Orlando | de | Alemanha | germânica | Forma italiana de Rolando, do germânico Hrodland: "terra famosa".
ernesto | Ernesto | de | Alemanha | germânica | Vem de Ernst, "sério", "firme".
amelia | Amélia | de | Alemanha | germânica | Vem de amal, "trabalho", "esforço": "a trabalhadora".
cleber, kleber, cleberson, kleberson | Cléber | de | Alemanha | alemã | Vem do sobrenome alemão Kleber, ligado ao ofício de quem rebocava e colava paredes.
marlene, marleni | Marlene | de | Alemanha | alemã | Junção alemã de Maria e Magdalene. Ficou famoso com a atriz Marlene Dietrich.
rubens, ruben, rubem | Rubens | il | Israel | hebraica | Vem de Re'uven, "eis um filho!".
silvio, silvia, silvana, silvano, sylvia | Sílvio | it | Itália | latina (Roma Antiga) | Vem de silva, "floresta": "aquele que vem da mata".
leo, leao, leon | Léo | it | Itália | latina | Vem de leo, "leão".
tales, thales | Tales | gr | Grécia | grega | Vem de Thales, do verbo thallein, "florescer".
denis, dennis, denise, denize, dionisio | Dênis | gr | Grécia | grega | Vem de Dionysios, "consagrado a Dionísio", o deus grego do vinho.
evandro | Evandro | gr | Grécia | grega | Vem de Euandros, "homem bom", "homem valente".
eugenio, eugenia | Eugênio | gr | Grécia | grega | Vem de Eugenios, "bem-nascido".
estevao, stephanie, estefani, estefany, stefany, stephany, stefani, estefania, esteban, steven, stephen, stefano | Estêvão | gr | Grécia | grega | Vem de Stephanos, "coroa", "coroado".
jonathan, jonatan, jonatas, jhonatan, jonathas, jhonata, jonata, jhonatas, johnatan | Jonathan | il | Israel | hebraica | Vem de Yehonatan, "Deus deu", "dádiva de Deus".
natan, nathan, natanael, nathanael | Natan | il | Israel | hebraica | Vem de Natan, "ele deu", "presente de Deus".
israel | Israel | il | Israel | hebraica | Vem de Yisra'el, "aquele que luta com Deus". É o nome que Jacó recebe na Bíblia.
ismael | Ismael | il | Israel | hebraica | Vem de Yishma'el, "Deus ouve".
levi, levy | Levi | il | Israel | hebraica | Vem de Lewi, "unido", "ligado".
jair | Jair | il | Israel | hebraica | Vem de Ya'ir, "ele ilumina".
joel | Joel | il | Israel | hebraica | Vem de Yo'el, "Javé é Deus".
caleb, kaleb, calebe, kalebe | Caleb | il | Israel | hebraica | Vem de Kalev, tradicionalmente entendido como "fiel", "de todo o coração".
ezequiel | Ezequiel | il | Israel | hebraica | Vem de Yehezqel, "Deus fortalece".
isaias | Isaías | il | Israel | hebraica | Vem de Yesha'yahu, "Deus é salvação".
jeremias | Jeremias | il | Israel | hebraica | Vem de Yirmeyahu, "Deus eleva".
salomao | Salomão | il | Israel | hebraica | Vem de Shelomoh, da palavra shalom, "paz": "o pacífico".
tobias | Tobias | il | Israel | hebraica | Vem de Toviyyah, "Deus é bom".
adao, adam | Adão | il | Israel | hebraica | Vem de adam, "homem", "feito da terra".
abel | Abel | il | Israel | hebraica | Vem de Hevel, "sopro", "respiração".
abraao, abraham, ibrahim | Abraão | il | Israel | hebraica | Vem de Avraham, "pai de muitos povos".
eloa, eloah | Eloá | il | Israel | hebraica | Vem de Eloah, "Deus".
ravi | Ravi | in | Índia | sânscrita | Vem do sânscrito ravi, "sol".
caua, kaua, cauan, kauan | Cauã | br | Brasil | tupi | Vem do tupi kaûã, "gavião".
ubirajara | Ubirajara | br | Brasil | tupi | Do tupi, "senhor da lança". Ficou conhecido pelo romance de José de Alencar.
moacir, moacyr | Moacir | br | Brasil | tupi | Do tupi, "aquele que vem da dor". É o filho de Iracema no romance de José de Alencar.
iracema | Iracema | br | Brasil | tupi | Nome criado por José de Alencar a partir do tupi, com o sentido de "lábios de mel".
yara, iara | Yara | br | Brasil | tupi | Do tupi, "senhora das águas": a mãe-d'água das lendas brasileiras.
taina, thayna, tayna, thaina, tainara, thainara | Tainá | br | Brasil | tupi | Do tupi, "estrela".
jaci, jacy | Jaci | br | Brasil | tupi | Do tupi îasy, "lua".
araci, aracy | Araci | br | Brasil | tupi | Do tupi, "mãe do dia", "aurora".
jussara | Jussara | br | Brasil | tupi | Do tupi, nome de uma palmeira nativa da Mata Atlântica, a juçara.
aparecida, aparecido, cida | Aparecida | br | Brasil | portuguesa (brasileira) | Homenagem a Nossa Senhora Aparecida, padroeira do Brasil, cuja imagem "apareceu" no rio Paraíba do Sul em 1717.
beatriz, beatrice, bia | Beatriz | it | Itália | latina | Vem de Beatrix, "aquela que traz felicidade".
leticia, laetitia | Letícia | it | Itália | latina | Vem de laetitia, "alegria", "felicidade".
amanda | Amanda | it | Itália | latina | Vem de amanda, "digna de ser amada".
camila, camilla, camile, camille, camilly, camilo, kamila, kamilly | Camila | it | Itália | latina (Roma Antiga) | Vem de Camilla; em Roma, camillus era o jovem que ajudava nas cerimônias religiosas.
jessica, jesica, gessica, jessika | Jéssica | gb-eng | Inglaterra | inglesa | Nome criado por Shakespeare na peça "O Mercador de Veneza", provavelmente a partir do hebraico Iscá, "Deus contempla".
vanessa, vanesa | Vanessa | ie | Irlanda | irlandesa (literária) | Nome inventado em 1713 pelo escritor irlandês Jonathan Swift, juntando pedaços do nome de uma amiga, Esther Vanhomrigh.
pamela, pamella | Pâmela | gb-eng | Inglaterra | inglesa | Nome criado pelo poeta inglês Philip Sidney no século XVI, a partir do grego: "toda mel", "toda doçura".
shirley, shirlei, sirlei, sirley | Shirley | gb-eng | Inglaterra | inglesa | Nome de lugar que virou sobrenome: "a clareira luminosa".
poliana, polyana, pollyana, pollyanna, poliane | Poliana | us | Estados Unidos | americana (literária) | Vem de "Pollyanna" (1913), romance da americana Eleanor H. Porter; o nome junta Polly e Anna.
samanta, samantha | Samanta | us | Estados Unidos | americana | Surgiu nos Estados Unidos no século XVIII, provavelmente como feminino de Samuel.
sabrina | Sabrina | gb-wls | País de Gales | celta (galesa) | Nome latino do rio Severn, que nasce no País de Gales, e da ninfa que vivia nele segundo a lenda.
larissa, larisa, laryssa | Larissa | gr | Grécia | grega | Vem de Lárissa, cidade antiga da Grécia; o nome quer dizer "cidadela".
aline, alyne, adelina, adeline | Aline | fr | França | francesa | Forma francesa curta de Adeline, de raiz germânica: "nobre".
alice, alicia, alyce | Alice | fr | França | francesa | Vem do francês antigo Aalis, forma curta do germânico Adalheidis (Adelaide): "de linhagem nobre".
heloisa, eloisa, heloise, heloiza | Heloísa | fr | França | francesa | Forma francesa (Héloïse) do germânico Helewidis, lido como "saudável".
lorena, lorraine, lorrayne, lorrane | Lorena | fr | França | francesa | Vem de Lorraine, região do leste da França: "o reino de Lotário".
gisele, gisela, giselle, gizele, giseli, gisely | Gisele | fr | França | francesa | Forma francesa do germânico gisil, "promessa", "penhor".
ivone, yvone, ivonete, yvonne, ivete, ivette, yvette, ivo, yves | Ivone | fr | França | francesa | Vem de Yvonne, de raiz germânica: iv, o "teixo", árvore usada para fazer arcos.
solange | Solange | fr | França | francesa | Vem do latim Sollemnia, "solene", pelo nome de uma santa francesa.
helena, elena, helen, helene, ellen, elen, elaine, heleno | Helena | gr | Grécia | grega | Vem de Helene, "tocha": "a reluzente", "a que brilha".
laura, lauro, lauren | Laura | it | Itália | latina | Vem de laurus, "loureiro", a árvore cujas folhas coroavam os vencedores.
sofia, sophia, sophie, sofie | Sofia | gr | Grécia | grega | Vem de sophia, "sabedoria".
isabela, isabella, isabel, isabelle, isabelly, isabele, isabeli, isabelli, izabela, izabel, elisabete, elizabete, elizabeth, elisabeth, elisa, eliza, elis, liz, lisa, bete | Isabela | il | Israel | hebraica | Forma de Isabel, a versão ibérica de Elisabete: do hebraico Elisheva, "Deus é o meu juramento".
valentina, valentim, valentin, valentino | Valentina | it | Itália | latina | Vem de valens, "valente", "forte", "cheio de saúde".
cecilia, cecilio, cecile, sheila, sheyla | Cecília | it | Itália | latina (Roma Antiga) | Vem de Caecilius, nome de família romana ligado a caecus, "cego". Santa Cecília é a padroeira dos músicos.
maite, mayte | Maitê | es | Espanha | basca | Vem do basco maite, "amada". O País Basco fica entre a Espanha e a França.
paloma | Paloma | es | Espanha | espanhola | Vem do espanhol paloma, "pomba", símbolo da paz.
carmen, carmem, carmo, carmelita, carmela | Carmen | es | Espanha | espanhola | Homenagem a Nossa Senhora do Carmo. Vem do Monte Carmelo: em hebraico, Karmel, "jardim".
jade | Jade | es | Espanha | espanhola | Nome da pedra preciosa; a palavra vem do espanhol "piedra de ijada".
teresa, tereza, terezinha, teresinha, theresa, thereza, therezinha | Teresa | es | Espanha | ibérica | Aparece primeiro na Península Ibérica. A origem é incerta: costuma ser ligada ao grego therizein, "colher", "ceifar".
yasmin, iasmin, yasmim, iasmim, jasmin, jasmim, jasmine | Yasmin | ir | Irã | persa | Vem do persa yasamin, a flor "jasmim".
ester, esther, hester | Ester | ir | Irã | persa | Vem provavelmente do persa stara, "estrela".
catarina, katarina, catherine, katherine, katharina, catharina, caterina, karina, carina, karine, karen, katia, catia, kate | Catarina | gr | Grécia | grega | Vem de Aikaterine. O sentido original é incerto, mas ficou associado a katharos, "pura".
margarida, margarete, margareth, margaret, margot | Margarida | gr | Grécia | grega | Vem de margarites, "pérola".
rita | Rita | it | Itália | italiana | Forma curta de Margherita (Margarida), do grego margarites, "pérola".
bianca, bianka | Bianca | it | Itália | italiana | Vem do italiano bianca, "branca", "clara".
graziela, graziele, grazielle, grazi, graciela, graca, grace | Graziela | it | Itália | italiana | Vem de grazia, "graça".
sonia, sonya | Sônia | ru | Rússia | russa | Diminutivo russo de Sofia, do grego sophia, "sabedoria".
vera | Vera | ru | Rússia | russa | Vem do russo vera, "fé". Também coincide com o latim vera, "verdadeira".
nadia, nadja | Nádia | ru | Rússia | russa | Diminutivo de Nadezhda, "esperança".
olga | Olga | ru | Rússia | russa | Forma russa do nórdico Helga, "santa", "abençoada".
milena, mylena, milene | Milena | cz | República Tcheca | eslava | Vem da raiz eslava mil, "graciosa", "querida".
natalia, nathalia, natalie, natasha, natali, nataly, nathaly, natalino | Natália | it | Itália | latina | Vem de natalis, "nascimento": era dado a quem nascia no Natal.
debora, deborah | Débora | il | Israel | hebraica | Vem de Devorah, "abelha".
rosa, rose, rosana, rosane, roseane, rosiane, roseli, rosely, rosilene, rosimeire, rosemeire, rosemary, rosangela | Rosa | it | Itália | latina | Vem de rosa, a flor.
lara | Lara | it | Itália | latina (Roma Antiga) | Vem de Lara, ninfa da mitologia romana. Também é usada como forma curta do nome russo Larissa.
livia, livio | Lívia | it | Itália | latina (Roma Antiga) | Vem de Livius, nome de uma família romana; o sentido original é incerto.
lavinia | Lavínia | it | Itália | latina (Roma Antiga) | Nome da esposa de Eneias na mitologia romana; a cidade de Lavínio foi batizada em sua homenagem.
luna | Luna | it | Itália | latina | Vem de luna, "lua". Era também a deusa romana da lua.
angela, angelo, angelica, angelina, angelita, angel | Ângela | gr | Grécia | grega | Vem de angelos, "mensageiro", "anjo".
simone, simao, simon, simeao | Simone | il | Israel | hebraica | Vem de Shim'on (Simão), "aquele que ouve". A forma Simone chegou pelo francês.
clara, clarice, clarisse, clarissa, claire | Clara | it | Itália | latina | Vem de clara, "clara", "brilhante", "ilustre".
olivia, oliver, olivio | Olívia | it | Itália | latina | Vem de oliva, "oliveira", a árvore símbolo da paz. Ficou popular com uma personagem de Shakespeare.
emily, emilly, emili, emilli, emyli, emilia, emilio, emilie, emile | Emily | it | Itália | latina (Roma Antiga) | Vem de Aemilius, nome de família romana ligado a aemulus: "rival", "aquele que se esforça para igualar".
agatha, agata | Ágatha | gr | Grécia | grega | Vem de agathos, "boa", "bondosa".
melissa, melisa | Melissa | gr | Grécia | grega | Vem de melissa, "abelha".
stella, estela, estella | Stella | it | Itália | latina | Vem de stella, "estrela".
aurora | Aurora | it | Itália | latina (Roma Antiga) | Vem de aurora, "amanhecer". Era a deusa romana que abria o dia.
isis | Ísis | eg | Egito | egípcia | Nome da deusa egípcia Ísis (Aset), ligado à palavra "trono".
isadora, isidoro, isidora | Isadora | gr | Grécia | grega | Vem de Isidoros, "presente de Ísis".
raquel, rachel, raquele | Raquel | il | Israel | hebraica | Vem de Rahel, "ovelha", símbolo de mansidão.
sara, sarah | Sara | il | Israel | hebraica | Vem de Sarah, "princesa".
rebeca, rebecca, rebeka | Rebeca | il | Israel | hebraica | Vem de Rivqah, "aquela que une", "laço".
rute, ruth | Rute | il | Israel | hebraica | Vem de Rut, "amiga", "companheira".
eva, eve | Eva | il | Israel | hebraica | Vem de Havvah, "vida", "aquela que vive".
madalena, magdalena, madeleine, magda | Madalena | il | Israel | hebraica | Quer dizer "de Magdala", cidade da Galileia cujo nome significa "torre".
noemi, noemia, naomi | Noemi | il | Israel | hebraica | Vem de No'omi, "agradável", "a minha doçura".
edna | Edna | il | Israel | hebraica | Vem de ednah, "prazer", "delícia": a mesma raiz de Éden.
susana, suzana, susan, suzane, susane, suzanne | Susana | il | Israel | hebraica | Vem de Shoshannah, "lírio", "açucena".
tamires, tamara, thamires, tamiris, thamiris, thamara, tamar | Tamires | il | Israel | hebraica | Vem de Tamar, "tamareira", "palmeira".
marta, martha | Marta | sy | Síria | aramaica | Vem do aramaico marta, "senhora", "dona da casa". O aramaico era a língua da antiga região de Aram, hoje Síria.
talita, thalita, talitha | Talita | sy | Síria | aramaica | Vem do aramaico talitha, "menina".
barbara, barbra | Bárbara | gr | Grécia | grega | Vem de barbaros, "estrangeira".
eunice | Eunice | gr | Grécia | grega | Vem de Eunike, "boa vitória".
irene, irina | Irene | gr | Grécia | grega | Vem de eirene, "paz".
lidia, lydia, lidiane | Lídia | gr | Grécia | grega | Quer dizer "natural da Lídia", região da antiga Ásia Menor.
ligia, lygia | Lígia | gr | Grécia | grega | Vem de ligeia, "melodiosa", "de voz clara".
ines, agnes, inez | Inês | gr | Grécia | grega | Vem de hagne, "pura".
iris | Íris | gr | Grécia | grega | Vem de iris, "arco-íris". Na mitologia grega, Íris era a mensageira dos deuses.
cintia, cynthia, cinthia, cyntia | Cíntia | gr | Grécia | grega | Vem de Kynthia, "do monte Cinto", um dos nomes da deusa Ártemis.
veronica, berenice, veronika | Verônica | gr | Grécia | grega | Forma latina de Berenice, do grego Pherenike: "aquela que traz a vitória".
thais, tais, thays | Thaís | gr | Grécia | grega | Vem de Thaïs, nome de uma célebre grega da Antiguidade. O sentido é incerto; a tradição o lê como "aquela que é contemplada com admiração".
celia, celio, celina, celine | Célia | it | Itália | latina (Roma Antiga) | Vem de Caelius, nome de família romana ligado a caelum, "céu".
gloria | Glória | it | Itália | latina | Vem de gloria, "glória", "fama".
marina, marino | Marina | it | Itália | latina | Vem de marinus, "do mar".
valeria, valerio, valerie | Valéria | it | Itália | latina (Roma Antiga) | Vem de Valerius, do verbo valere: "ser forte", "ter saúde".
viviane, vivian, viviana, vivianne, bibiana | Viviane | it | Itália | latina | Vem de vivus, "vivo": "cheia de vida".
regina, regiane | Regina | it | Itália | latina | Vem de regina, "rainha".
priscila, priscilla, prisca | Priscila | it | Itália | latina (Roma Antiga) | Diminutivo de Prisca, "antiga", "venerável".
tatiana, tatiane, tatiani, tatyana, tania | Tatiana | it | Itália | latina (Roma Antiga) | Vem de Tatianus, ligado a Tácio, rei dos sabinos. Ficou muito popular na Rússia.
diana, daiane, daiana, dayane, diane, dayana, daiany | Diana | it | Itália | latina (Roma Antiga) | Nome da deusa romana da caça e da lua; quer dizer "divina", "luminosa".
lilian, liliane, lilia, lily, liliana | Lilian | it | Itália | latina | Vem de lilium, "lírio".
fatima | Fátima | sa | Arábia Saudita | árabe | Vem de Fatimah, nome da filha do profeta Maomé. Em português, ganhou força com Nossa Senhora de Fátima.
leila, layla, laila | Leila | sa | Arábia Saudita | árabe | Vem de layla, "noite".
monica, monique, monika | Mônica | dz | Argélia | norte-africana | Nome de Santa Mônica, mãe de Santo Agostinho, nascida onde hoje é a Argélia. A origem é provavelmente berbere, e o sentido é incerto.
`;
