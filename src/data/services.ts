import type { ImageMetadata } from 'astro';
import poortslot from '../assets/poortslot-met-cilinder.jpg';
import sluitplaat from '../assets/elektrische-sluitplaat-aluminium-deur.jpg';
import raambeslag from '../assets/raambeslag-oud-en-nieuw.jpg';
import valdorpel from '../assets/valdorpel-onder-deur.jpg';
import deurkruk from '../assets/deurkruk-met-sleutels.jpg';
import domTapkeyPro from '../assets/dom/dom-tapkey-pro-cilinder.webp';
import domEniqPro from '../assets/dom/dom-eniq-pro-cilinder.webp';
import domElsPro from '../assets/dom/dom-els-pro-cilinder.webp';
import domTapkeyGuard from '../assets/dom/dom-tapkey-guard.webp';
import domTapkeyGuardS from '../assets/dom/dom-tapkey-guard-s.webp';
import domEniqGuard from '../assets/dom/dom-eniq-guard.webp';
import domEniqGuardS from '../assets/dom/dom-eniq-guard-s.webp';
import domEasykeySlim from '../assets/dom/dom-easykey-slim.webp';
import domEasykeyAdapt from '../assets/dom/dom-easykey-adapt.webp';
import { openingRates } from './business';
import { servicesFr } from './services.fr';
import type { Lang } from '../i18n';

const [rDag, rAvond, rNacht] = openingRates.periods;

/** Body- en lijstteksten mogen interne links bevatten als [ankertekst](/pad). */
export interface Section {
  h2: string;
  body: string[];
  list?: string[];
}

/** Product met foto, bv. de digitale cilinders van DOM. Gegevens van de fabrikant. */
export interface Product {
  name: string;
  text: string;
  points: string[];
  image: ImageMetadata;
  alt: string;
}

export interface ProductGroup {
  h2: string;
  intro: string;
  items: Product[];
  /** Eigenschappen die alle producten in de groep delen */
  shared?: string;
  credit: string;
  /** 'list': foto links, tekst rechts (brede foto's). 'grid': kaarten met foto bovenaan (hoge foto's). */
  layout?: 'list' | 'grid';
}

export interface Faq {
  q: string;
  /** Kort antwoord van 1 tot 3 zinnen. Mag interne links bevatten. */
  a: string;
}

export interface Service {
  /** Taalonafhankelijke sleutel = Nederlandse slug. Leeg bij de Nederlandse diensten zelf. */
  key?: string;
  slug: string;
  /** Korte naam voor menu en kaarten */
  name: string;
  /** Title-tag zonder merksuffix, liefst ≤ 45 tekens */
  seoTitle: string;
  description: string;
  h1: string;
  /** Eén zin voor de dienstkaart op home en overzicht */
  short: string;
  intro: string;
  sections: Section[];
  image?: { src: ImageMetadata; alt: string; caption: string };
  /** Is dit een dienst die ook buiten de kantooruren loopt? */
  urgent?: boolean;
  related: string[];
  /** Veelgestelde vragen, zichtbaar op de pagina én als FAQPage in schema.org */
  faq?: Faq[];
  productGroups?: ProductGroup[];
}

export const services: Service[] = [
  {
    slug: 'deur-openen',
    name: 'Deur openen, 24/7',
    seoTitle: 'Deur openen door slotenmaker, 24/7',
    description:
      'Buitengesloten of sleutel kwijt? Locking Solutions uit Heers opent uw deur dag en nacht, zonder schade waar het kan. Bel +32 494 48 66 70.',
    h1: 'Buitengesloten? Wij openen uw deur, dag en nacht.',
    short: 'Buitengesloten, sleutel afgebroken of kwijt. Dag en nacht bereikbaar.',
    intro:
      'De deur viel achter u dicht, de sleutel brak af in het slot of hij is gewoon weg. Dat gebeurt nooit op een handig moment. Daarom heeft Locking Solutions een wachtdienst die 24 uur op 24 en 7 dagen op 7 interventies doet, voor particulieren en bedrijven.',
    urgent: true,
    sections: [
      {
        h2: 'Hoe een interventie verloopt',
        body: [
          'U belt en vertelt kort wat er aan de hand is: welke deur, welk soort slot als u het weet, en waar u staat. Op basis daarvan krijgt u vooraf een duidelijke prijs, zodat u niet voor verrassingen staat.',
          'Ter plaatse kiezen we de methode die de deur en het slot zo veel mogelijk spaart. Een dichtgevallen deur krijgen we meestal open zonder schade. Moet een cilinder toch vervangen worden, dan zeggen we dat vooraf en plaatsen we meteen een nieuwe, zodat u de deur weer gewoon kan afsluiten.',
        ],
      },
      {
        h2: 'Wanneer u ons belt',
        body: ['De meest voorkomende situaties waarvoor we uitrukken:'],
        list: [
          'Deur dichtgevallen met de sleutel nog binnen',
          'Sleutel verloren of gestolen',
          'Sleutel afgebroken in de cilinder',
          'Slot dat blokkeert of niet meer draait',
          'Deur van een bedrijfspand of handelszaak die niet meer opengaat',
        ],
      },
      {
        h2: 'Sleutel gestolen? Laat de cilinder vervangen',
        body: [
          'Wie uw sleutel heeft, kan uw deur openen. Bij diefstal of verlies samen met uw adres raden we aan de cilinder meteen te laten vervangen. Dat kan tijdens dezelfde interventie. Meer uitleg vindt u bij [sloten en cilinders](/diensten/sloten-en-cilinders).',
        ],
      },
    ],
    related: ['herstelling-na-inbraak', 'sloten-en-cilinders'],
    faq: [
      {
        q: 'Wordt mijn slot altijd kapotgemaakt?',
        a: 'Nee. Een deur die enkel dichtgevallen is, krijgen we meestal open zonder schade. Is de deur op slot gedraaid, de sleutel afgebroken of het slot defect, dan moet de cilinder soms uitgeboord of vervangen worden. Dat zeggen we u vooraf.',
      },
      {
        q: 'Wat kost een deur openen ’s nachts of in het weekend?',
        a: `’s Nachts (${rNacht.when}) betaalt u € ${rNacht.price} excl. btw voor het eerste uur. ’s Avonds is dat € ${rAvond.price}, tijdens de werkuren € ${rDag.price}. Binnen ${openingRates.radiusKm} km rond Heers komen er geen verplaatsingskosten bij.`,
      },
      {
        q: 'Kan mijn deur dezelfde dag weer op slot?',
        a: 'Ja. Na onze interventie kan de deur altijd minstens met een tijdelijk slot weer afgesloten worden. Moet een slot besteld worden, dan komen we terug om het definitief te herstellen.',
      },
      {
        q: 'Betaal ik 6% of 21% btw?',
        a: 'Voor een privéwoning ouder dan 10 jaar geldt 6% btw, voor een woning jonger dan 10 jaar 21%. Voor een bedrijfspand is het 21%.',
      },
    ],
  },
  {
    slug: 'herstelling-na-inbraak',
    name: 'Herstelling na inbraak',
    seoTitle: 'Herstelling na inbraak, deur en slot',
    description:
      'Na een inbraak uw woning of zaak snel weer afsluiten? Locking Solutions herstelt deuren, ramen en sloten en beveiligt ze beter. Ook ’s nachts.',
    h1: 'Na een inbraak: eerst weer veilig afsluiten.',
    short: 'Deur of raam geforceerd? We sluiten af en herstellen, ook ’s nachts.',
    intro:
      'Na een inbraak wilt u maar één ding: dat uw woning of zaak weer dicht kan. Locking Solutions komt ook buiten de kantooruren om geforceerde deuren, ramen en sloten te herstellen of voorlopig te beveiligen.',
    urgent: true,
    sections: [
      {
        h2: 'Wat we na een inbraak doen',
        body: [
          'Eerst zorgen we dat het pand weer afsluitbaar is. Is een slot, cilinder of beslag beschadigd, dan vervangen we het ter plaatse als het onderdeel voorhanden is. Lukt een definitieve herstelling niet meteen, dan beveiligen we de opening voorlopig en komen we terug om het af te werken.',
          'Daarna kijken we samen hoe het beter kan. Een inbraak toont vaak precies waar het zwakke punt zat: een cilinder die uitsteekt, een raam zonder afsluitbare kruk, een schuifraam dat uit zijn rail getild kan worden.',
        ],
      },
      {
        h2: 'Wat we herstellen en verbeteren',
        body: [],
        list: [
          'Geforceerde deuren en deurkozijnen',
          'Beschadigde sloten en cilinders',
          'Ramen en schuiframen met kapot beslag',
          'Hekken en poorten',
          'Beveiligde cilinders en extra vergrendeling',
        ],
      },
      {
        h2: 'Voor uw verzekering',
        body: [
          'Maak foto’s van de schade voor er iets hersteld wordt en verwittig de politie. Bewaar ook de factuur van de herstelling, die vraagt uw verzekeraar meestal.',
        ],
      },
    ],
    related: ['deur-openen', 'glasbreuk'],
    faq: [
      {
        q: 'Wat moet ik doen na een inbraak?',
        a: 'Verwittig de politie, maak foto’s van de schade voor er iets hersteld wordt en bel ons om de woning of zaak weer af te sluiten. Bewaar de factuur van de herstelling voor uw verzekeraar.',
      },
      {
        q: 'Is er een ruit gebroken bij de inbraak?',
        a: 'Dan maken we de opening eerst tijdelijk dicht en vervangen we daarna het glas. Meer daarover leest u bij [glasbreuk](/diensten/glasbreuk).',
      },
    ],
  },
  {
    slug: 'glasbreuk',
    name: 'Glasbreuk',
    seoTitle: 'Glasbreuk herstellen na inbraak of storm',
    description:
      'Ruit gebroken na een inbraak of storm? Locking Solutions maakt de opening tijdelijk dicht, bijvoorbeeld met een houten paneel, en vervangt de beglazing.',
    h1: 'Ruit gebroken? Eerst dicht, daarna nieuw glas.',
    short: 'Na inbraak of storm: tijdelijk dichtmaken en de beglazing vervangen.',
    intro:
      'Een ingeslagen ruit na een inbraak of een raam dat sneuvelde tijdens een storm: dan moet de opening eerst weer dicht. Locking Solutions stabiliseert de opening tijdelijk, bijvoorbeeld met een houten paneel, en vervangt daarna de beglazing.',
    sections: [
      {
        h2: 'Eerst tijdelijk dichtmaken',
        body: [
          'De eerste zorg is dat uw woning of zaak weer afgesloten is. We plaatsen een houten paneel of een andere tijdelijke afsluiting in de opening, zodat niemand binnen kan en het niet binnenregent. Meteen daarna meten we de opening op voor het nieuwe glas.',
        ],
      },
      {
        h2: 'Beglazing vervangen',
        body: [
          'Zodra het nieuwe glas klaar is, komen we terug om het te plaatsen. Is er ook schade aan het slot, het raambeslag of de deur, dan herstellen we dat in dezelfde beurt. Na een inbraak leest u bij [herstelling na inbraak](/diensten/herstelling-na-inbraak) wat we nog meer nakijken.',
        ],
      },
      {
        h2: 'Voor uw verzekering',
        body: [
          'Maak foto’s van de schade voor er iets opgeruimd wordt en bewaar de factuur van de herstelling. Bij een inbraak verwittigt u ook de politie.',
        ],
      },
      {
        h2: 'Glazen deur die steeds harder dichtslaat?',
        body: [
          'Een versleten vloerveer is een bekende oorzaak van glasbreuk bij glazen deuren. Een deur die ongeremd dichtslaat of over de vloer sleept, laat u dus best op tijd nakijken. Zie [vloerveer glazen deur](/diensten/vloerveer-glazen-deur).',
        ],
      },
    ],
    related: ['herstelling-na-inbraak', 'vloerveer-glazen-deur'],
    faq: [
      {
        q: 'Wat doe ik eerst als een ruit gebroken is?',
        a: 'Blijf weg van de scherven en neem foto’s voor uw verzekering. Bel ons daarna: we maken de opening eerst tijdelijk dicht, zodat de woning weer afgesloten is.',
      },
      {
        q: 'Kan het glas meteen vervangen worden?',
        a: 'Meestal niet, want nieuw glas wordt op maat gemaakt. Daarom sluiten we de opening eerst tijdelijk af, bijvoorbeeld met een houten paneel, en plaatsen we het glas zodra het klaar is.',
      },
    ],
  },
  {
    slug: 'sloten-en-cilinders',
    name: 'Sloten en cilinders',
    seoTitle: 'Slot of cilinder vervangen',
    description:
      'Slot of cilinder vervangen, herstellen of laten plaatsen? Locking Solutions plaatst standaard en beveiligde cilinders en mechanische en elektronische sloten.',
    h1: 'Een passend slot en een passende cilinder voor elke deur.',
    short: 'Plaatsen, herstellen en vervangen. Standaard of beveiligd, mechanisch of elektronisch.',
    intro:
      'Het slot en de cilinder bepalen hoe goed een deur afsluit. Locking Solutions plaatst, herstelt en vervangt sloten en cilinders voor voordeuren, achterdeuren, bedrijfspanden, hekken en poorten.',
    image: {
      src: poortslot,
      alt: 'Groene tuinpoort met insteekslot, zwarte krukken en een cilinder met sleutel',
      caption: 'Insteekslot met cilinder op een tuinpoort',
    },
    sections: [
      {
        h2: 'Standaard of beveiligde cilinder',
        body: [
          'Voor elke deur bestaat een passende cilinder. Een standaardcilinder volstaat voor een binnendeur of berging. Voor een voordeur of een bedrijfspand raden we een beveiligde cilinder aan, die beter bestand is tegen openboren, trekken en manipulatie. We kijken mee welke lengte en welk type uw deur nodig heeft, zodat de cilinder niet uitsteekt.',
        ],
      },
      {
        h2: 'Mechanische en elektronische sloten',
        body: [
          'Naast klassieke mechanische sloten plaatsen we ook elektronische sloten, waarbij u de deur opent met een code, badge of een signaal van de parlofoon. Dat is handig voor bedrijven waar veel mensen in en uit gaan, of voor wie geen sleutels meer wil bijmaken. Met [DOM Tapkey](/diensten/toegangscontrole) wordt uw smartphone de sleutel.',
        ],
      },
      {
        h2: 'Wanneer vervangen?',
        body: [],
        list: [
          'Bij verhuis, zodat niemand anders nog een sleutel heeft',
          'Na verlies of diefstal van een sleutel',
          'Als het slot stroef draait of de sleutel blijft haken',
          'Als u de beveiliging van uw woning wilt verbeteren',
        ],
      },
    ],
    related: ['toegangscontrole', 'atelier'],
    faq: [
      {
        q: 'Wanneer moet ik een slot of cilinder vervangen?',
        a: 'Bij een verhuis, na verlies of diefstal van een sleutel, na een inbraakpoging, of als de sleutel stroef draait of blijft haken.',
      },
      {
        q: 'Wat is het verschil tussen een standaardcilinder en een veiligheidscilinder?',
        a: 'Een veiligheidscilinder is beter bestand tegen openboren, trekken en manipulatie. Voor een voordeur of bedrijfspand raden we hem aan. Voor een binnendeur of berging volstaat een standaardcilinder.',
      },
      {
        q: 'Wat is een meerpuntsslot?',
        a: 'Een slot dat de deur op meerdere hoogtes tegelijk vergrendelt, bijvoorbeeld boven, in het midden en onder. Zo is de deur veel moeilijker te forceren.',
      },
    ],
  },
  {
    slug: 'ramen-en-schuiframen',
    name: 'Ramen en schuiframen',
    seoTitle: 'Raambeslag en schuiframen herstellen',
    description:
      'Raam of schuifraam dat niet meer goed sluit? Locking Solutions herstelt en beveiligt raambeslag, schuiframen, deuren en hekken. Bel +32 494 48 66 70.',
    h1: 'Ramen en schuiframen die weer sluiten zoals het hoort.',
    short: 'Herstelling en beveiliging van ramen, schuiframen, deuren en hekken.',
    intro:
      'Een raam dat niet meer vergrendelt of een schuifraam dat zwaar loopt, is meer dan een ergernis. Het is vaak ook de makkelijkste weg naar binnen. Locking Solutions herstelt en beveiligt ramen, schuiframen, deuren en hekken.',
    image: {
      src: raambeslag,
      alt: 'Versleten koperkleurige onderdelen van raambeslag naast een nieuw verzinkt onderdeel op een werkbank',
      caption: 'Versleten raambeslag naast het nieuwe vervangstuk',
    },
    sections: [
      {
        h2: 'Versleten beslag vervangen',
        body: [
          'Het mechanisme in een raam of deur slijt. Onderdelen breken, sluitnokken grijpen niet meer en de kruk draait door. Vaak hoeft niet het hele raam vervangen te worden: met het juiste vervangstuk werkt het weer als voorheen. Op de foto ziet u zo’n versleten stuk naast het nieuwe onderdeel.',
        ],
      },
      {
        h2: 'Beter beveiligen',
        body: [
          'We bekijken ook hoe goed uw ramen en schuiframen beveiligd zijn. Afsluitbare krukken, extra vergrendelpunten of een beveiliging tegen het uittillen van een schuifraam maken het inbrekers een stuk moeilijker.',
        ],
        list: [
          'Ramen en draaikiepramen',
          'Schuiframen en schuifdeuren',
          'Deuren en deurbeslag',
          'Hekken en tuinpoorten',
        ],
      },
    ],
    related: ['herstelling-na-inbraak', 'sloten-en-cilinders'],
  },
  {
    slug: 'elektrische-sloten',
    name: 'Elektrische sloten',
    seoTitle: 'Elektrisch slot of motorslot plaatsen',
    description:
      'Elektrisch slot, motorslot of elektromagneet laten plaatsen of herstellen? Locking Solutions werkt met solenoïde- en motorsloten voor woning en bedrijf.',
    h1: 'Elektrische sloten, motorsloten en elektromagneten.',
    short: 'Solenoïde- en motorsloten, elektrische sluitplaten en elektromagneten.',
    intro:
      'Met een elektrisch slot gaat een deur open met een knop, een badge, een code of via de parlofoon. Locking Solutions plaatst en herstelt solenoïdesloten, motorsloten, elektrische sluitplaten en elektromagneten.',
    image: {
      src: sluitplaat,
      alt: 'Elektrische sluitplaat van effeff (ASSA ABLOY) ingebouwd in het kozijn van een aluminium winkeldeur',
      caption: 'Elektrische sluitplaat in een aluminium deurkozijn',
    },
    sections: [
      {
        h2: 'Welk systeem past bij uw deur?',
        body: [
          'Een elektrische sluitplaat in het kozijn is de eenvoudigste oplossing: het slot in de deur blijft, de sluitplaat laat los op een signaal. Een motorslot vergrendelt de deur zelf op meerdere punten en sluit automatisch af. Een elektromagneet houdt een deur dicht zolang er stroom op staat, wat vaak gebruikt wordt bij nooduitgangen en toegangscontrole.',
          'Welke het beste is, hangt af van de deur, het gebruik en de koppeling met [parlofonie](/diensten/video-parlofonie) of [toegangscontrole](/diensten/toegangscontrole). Dat bekijken we ter plaatse.',
        ],
      },
      {
        h2: 'Herstellingen',
        body: [
          'Gaat een elektrische deur niet meer open, of sluit ze niet meer af? Dan zoeken we uit of het aan het slot, de sluitplaat, de voeding of de bediening ligt.',
        ],
      },
    ],
    related: ['toegangscontrole', 'video-parlofonie'],
    faq: [
      {
        q: 'Mijn elektrische deur gaat niet meer open. Ligt het aan het slot?',
        a: 'Niet altijd. Het kan ook aan de sluitplaat, de voeding, de bekabeling of de bediening liggen. Dat zoeken we ter plaatse uit.',
      },
    ],
  },
  {
    slug: 'toegangscontrole',
    name: 'Toegangscontrole',
    seoTitle: 'Toegangscontrole met DOM Tapkey',
    description:
      'Deuren openen met uw smartphone of badge? Locking Solutions plaatst DOM Tapkey: digitale cilinders, deurbeslag en wandlezers, beheerd via een app.',
    h1: 'Uw smartphone als sleutel, met DOM Tapkey.',
    short: 'Digitale cilinders, deurbeslag en wandlezers. Toegang geven via een app.',
    intro:
      'Met DOM Tapkey opent u deuren met uw smartphone of een badge, en geeft u anderen toegang zonder een sleutel bij te maken. Locking Solutions plaatst het systeem in woningen, appartementsgebouwen, kantoren en vakantiewoningen.',
    sections: [
      {
        h2: 'Hoe het werkt',
        body: [
          'U beheert alles in de gratis Tapkey-app, of in het webportaal op pc of tablet. Daar geeft u iemand toegang, onbeperkt of enkel voor bepaalde dagen, uren en deuren. Intrekken gaat even snel.',
          'De sloten werken op zichzelf. Een deur opent met de smartphone, ook zonder internetverbinding, of met een badge. In het logboek ziet u wie welke deur wanneer geopend heeft.',
        ],
      },
      {
        h2: 'Waarom geen gewone sleutels meer',
        body: [],
        list: [
          'Geen risico meer bij een verloren of gestolen sleutel: u trekt de toegang in de app in',
          'Niet gebonden aan één toestel: u logt in op elke smartphone, pc of tablet',
          'Tijdelijke toegang voor een poetshulp, vakman of gast, zonder sleuteloverdracht',
          'Toegang geven kan ook vanuit Google Agenda',
          'De communicatie tussen app en slot is end-to-end versleuteld',
        ],
      },
      {
        h2: 'Voor welke deuren',
        body: ['Tapkey bestaat voor heel wat toepassingen. Een paar voorbeelden:'],
        list: [
          'Woning en vakantiewoning: voordeur, garage en tuinpoort',
          'Appartementsgebouwen: inkom en gemeenschappelijke delen, met tijdelijke toegang voor leveranciers en vakmensen',
          'Kantoren en kleine ondernemingen: wie mag waar binnen, en wanneer',
          'Flexplekken en coworking: vergaderzalen en lockers',
          'Hekwerk, kluisjes en brievenbussen',
        ],
      },
      {
        h2: 'Welke onderdelen er zijn',
        body: [],
        list: [
          'Digitale knopcilinders, ook in een Pro-uitvoering die aan beide zijden gecontroleerd is',
          'Digitale halve cilinders',
          'Digitaal deurbeslag voor Tapkey en ENiQ, en met codepaneel (DOM EasyKey)',
          'Wandlezers (Access Manager en Hisec)',
          'Hangsloten',
          'Lockersloten (DOM Tapkey LoQ)',
        ],
      },
      {
        h2: 'Wat past bij uw deur?',
        body: [
          'Welk onderdeel bij uw deur past, bekijken we ter plaatse. Heeft de deur al een [elektrisch slot](/diensten/elektrische-sloten) of een parlofoon, dan stemmen we Tapkey daarop af.',
        ],
      },
    ],
    related: ['elektrische-sloten', 'sloten-en-cilinders'],
    productGroups: [
    {
      h2: 'Digitale cilinders van DOM',
      intro:
        'Een digitale cilinder vervangt de gewone cilinder in uw slot. Er is geen sleutel meer nodig: de deur opent met uw smartphone of een badge. DOM heeft drie digitale cilinders, elk voor een eigen systeem.',
      items: [
        {
          name: 'DOM Tapkey Pro',
          text: 'De cilinder voor Tapkey: u beheert hem met de app op uw smartphone.',
          points: [
            'Opent met uw smartphone (NFC of Bluetooth) of met een badge',
            'Badge kwijt? Blokkeer hem in de app en maak een nieuwe aan',
            'De batterij gaat tot 3 jaar mee en u ziet de status in de app',
            'Ook als hangslot en als hevelcilinder',
          ],
          image: domTapkeyPro,
          alt: 'Digitale knopcilinder DOM Tapkey Pro in roestvrij staal met groen oplichtende ring en Tapkey-logo',
        },
        {
          name: 'DOM ENiQ Pro',
          text: 'De cilinder voor het ENiQ-systeem, dat u beheert met de ENiQ-software of -app.',
          points: [
            'Opent met Mifare-badges en -kaarten, waaronder DESFire',
            'Programmeren met software, een masterkaart of een USB-sleutel',
            'Later online functies nodig? Dan hoeft de cilinder niet vervangen te worden',
          ],
          image: domEniqPro,
          alt: 'Digitale knopcilinder DOM ENiQ Pro in roestvrij staal met DOM-logo op de leesknop',
        },
        {
          name: 'DOM ELS Pro',
          text: 'De cilinder voor het ELS-systeem, dat werkt met 125 kHz-badges.',
          points: [
            'Opent met RFID-badges van 125 kHz, zoals Hitag en EM',
            'Programmeren met software, een masterkaart, een programmeerkaart of een USB-sleutel',
            'Draadloos te koppelen via radio (868 MHz)',
          ],
          image: domElsPro,
          alt: 'Digitale knopcilinder DOM ELS Pro in roestvrij staal met groen oplichtende ring',
        },
      ],
      shared:
        'Alle drie zijn geschikt voor inbraakwerende deuren (SKG3), brandwerende deuren (T90) en buitendeuren (IP65). Ze bestaan als halve en dubbele cilinder en in een uitvoering voor glazen deuren. De batterij vervangt u langs de buitenkant, en er zijn vier afwerkingen: roestvrij staal, zwart, wit en gepolijst messing.',
      credit: 'Productfoto’s: DOM Security',
    },
    {
      h2: 'Digitaal deurbeslag van DOM',
      layout: 'grid',
      intro:
        'Bij digitaal deurbeslag zit de lezer in het beslag zelf, boven de kruk. Het slot in de deur blijft, en vaak kunnen de bestaande boorgaten gebruikt worden. Er is deurbeslag voor Tapkey, voor ENiQ en met een codepaneel.',
      items: [
        {
          name: 'DOM Tapkey Guard',
          text: 'Digitale deurkruk voor binnendeuren, beheerd met de Tapkey-app.',
          points: [
            'Opent met uw smartphone (NFC of Bluetooth) of met een badge',
            'In een smalle, brede en compacte uitvoering, met één of twee lezers',
            'Past bij alle gangbare Europese profielcilinders',
            'Een licht- en geluidssignaal toont meteen of u binnen mag',
          ],
          image: domTapkeyGuard,
          alt: 'Digitaal deurbeslag DOM Tapkey Guard in roestvrij staal met zwarte lezer, groene leds en rechte kruk',
        },
        {
          name: 'DOM Tapkey Guard S',
          text: 'De buitenvariant van de Tapkey Guard, voor buitendeuren en poorten.',
          points: [
            'SKG3-gecertificeerd, de hoogste inbraakwerendheidsklasse',
            'Stof- en waterdicht (IP66)',
            'Bestand tegen vandalisme (grade 4 volgens EN 1906)',
            'Vaak passen de bestaande montagegaten',
          ],
          image: domTapkeyGuardS,
          alt: 'Digitaal buitendeurbeslag DOM Tapkey Guard S in zwart met geïntegreerde lezer en kruk',
        },
        {
          name: 'DOM ENiQ Guard',
          text: 'Digitaal deurbeslag voor het ENiQ-systeem, beheerd met de ENiQ-app of -software.',
          points: [
            'Geen nieuwe boorgaten: het oude beslag gaat eraf, de Guard komt erop',
            'Opent met Mifare- of Legic-badges of met de smartphone',
            'Werkt samen met de andere ENiQ-producten, zoals de ENiQ Pro-cilinder',
            'Verkrijgbaar in 3 kleuren',
          ],
          image: domEniqGuard,
          alt: 'Digitaal deurbeslag DOM ENiQ Guard in zwart met groene leds en kruk',
        },
        {
          name: 'DOM ENiQ Guard S',
          text: 'De buitenvariant van de ENiQ Guard, voor buitendeuren.',
          points: [
            'Veiligheidsbeslag ES1, weerstandsklasse 2 volgens EN 16867, met boorbeveiliging',
            'Stof- en waterdicht (IP66)',
            'Smalle uitvoering voor profieldeuren, brede om oude gaten af te dekken',
          ],
          image: domEniqGuardS,
          alt: 'Digitaal buitendeurbeslag DOM ENiQ Guard S in zwart met groene leds en kruk',
        },
        {
          name: 'DOM EasyKey Slim',
          text: 'Deurbeslag met codepaneel: de deur opent met een cijfercode, zonder badge of sleutel.',
          points: [
            'Tot 150 gebruikerscodes van 4 tot 6 cijfers',
            'Toetsen met braille',
            'Na 5 foute codes 1 minuut geblokkeerd',
            'Noodopening met een mechanische sleutel',
          ],
          image: domEasykeySlim,
          alt: 'Elektronisch deurbeslag DOM EasyKey Slim met cijfertoetsen, braille en kruk',
        },
        {
          name: 'DOM EasyKey Adapt',
          text: 'Hetzelfde codepaneel als de Slim, waarbij u de bestaande cilinder kan blijven gebruiken.',
          points: [
            'Past op bijna elk insteekslot',
            'Vrije toegang: de deur tijdelijk open zonder code',
            'De batterij gaat tot 3 jaar mee en waarschuwt als ze bijna leeg is',
          ],
          image: domEasykeyAdapt,
          alt: 'Elektronisch deurbeslag DOM EasyKey Adapt met cijfertoetsen en kruk',
        },
      ],
      credit: 'Productfoto’s: DOM Security',
    },
    ],
    faq: [
      {
        q: 'Werkt Tapkey zonder internet?',
        a: 'Ja. De deur opent met de smartphone, ook zonder internetverbinding. U kan ook een badge gebruiken.',
      },
      {
        q: 'Wat als ik mijn smartphone verlies?',
        a: 'U bent niet aan één toestel gebonden. U logt in op een ander toestel, een pc of een tablet en trekt de toegang van het verloren toestel in.',
      },
      {
        q: 'Kan ik mijn bestaande slot houden?',
        a: 'Met digitaal deurbeslag wel: het slot in de deur blijft, enkel het beslag wordt vervangen. Vaak kunnen de bestaande boorgaten gebruikt worden.',
      },
      {
        q: 'Kan ik iemand tijdelijk toegang geven?',
        a: 'Ja. U geeft toegang voor bepaalde dagen, uren en deuren, en trekt ze weer in wanneer u wilt. Handig voor een poetshulp, een vakman of de huurder van een vakantiewoning.',
      },
    ],
  },
  {
    slug: 'deurdrangers',
    name: 'Deurdrangers',
    seoTitle: 'Deurdranger plaatsen of herstellen',
    description:
      'Deurdranger of deursluiter plaatsen, afstellen of herstellen? Locking Solutions werkt met mechanische en gemotoriseerde deurdrangers. Bel ons.',
    h1: 'Deurdrangers en deursluiters.',
    short: 'Mechanische en gemotoriseerde deurdrangers en deursluiters.',
    intro:
      'Een deurdranger zorgt dat een deur vanzelf en gecontroleerd dichtgaat. Locking Solutions plaatst, regelt en herstelt mechanische en gemotoriseerde deurdrangers en deursluiters.',
    image: {
      src: valdorpel,
      alt: 'Witte binnendeur met een valdorpel tegen tocht onderaan de deur',
      caption: 'Valdorpel onderaan een binnendeur',
    },
    sections: [
      {
        h2: 'Mechanisch of gemotoriseerd',
        body: [
          'Een mechanische deurdranger boven op de deur volstaat voor de meeste deuren. Bij zware deuren, glazen deuren of plaatsen waar de deur er strak uit moet zien, is een vloerveer in de vloer een betere keuze. Daarover leest u meer bij [vloerveer glazen deur](/diensten/vloerveer-glazen-deur). Een gemotoriseerde deurdranger opent de deur ook, wat handig is voor rolstoelgebruikers of in drukke gebouwen.',
        ],
      },
      {
        h2: 'Deur die slaat of niet dichtgaat',
        body: [
          'Slaat de deur hard dicht, blijft ze op een kier staan of sluit ze veel te traag? Vaak lost een goede afstelling dat op. Is de dranger versleten of lekt hij olie, dan vervangen we hem.',
          'Bij een deur hoort ook een goede afdichting. Op de foto ziet u een valdorpel, die onderaan de deur zakt als ze dicht is en zo tocht tegenhoudt.',
        ],
      },
    ],
    related: ['vloerveer-glazen-deur', 'automatisatie'],
  },
  {
    slug: 'vloerveer-glazen-deur',
    name: 'Vloerveer glazen deur',
    seoTitle: 'Vloerveer glazen deur herstellen',
    description:
      'Glazen deur die hard dichtslaat of over de vloer sleept? Locking Solutions herstelt en vervangt vloerveren en vloerpotten, vooral van DormaKaba.',
    h1: 'Glazen deur die dichtslaat of sleept? Wij herstellen de vloerveer.',
    short: 'Glazen deur die dichtslaat of sleept. Vloerveer en vloerpot herstellen of vervangen.',
    intro:
      'Een glazen winkel- of kantoordeur, de inkomdeur van een appartementsgebouw of een pivoterende deur hangt meestal op een vloerveer, ook wel vloerpomp genoemd: het mechanisme in de vloer dat de deur gecontroleerd laat dichtgaan. Begeeft die het, dan merkt u dat op twee manieren. De deur slaat ongeremd dicht, of ze zakt door en sleept over de vloer. Locking Solutions herstelt en vervangt vloerveren, vooral van DormaKaba.',
    sections: [
      {
        h2: 'Olielekkage: de deur slaat ongeremd dicht',
        body: [
          'Een vloerveer remt de deur af met olie. Lekt die olie weg, dan verliest hij na verloop van tijd zijn rem en slaat de deur steeds harder dicht. Bij een glazen deur is dat meer dan lawaai: elke klap belast het glas, en op den duur kan het breken.',
        ],
      },
      {
        h2: 'Verzakking: de deur sleept over de vloer of tegen het kader',
        body: [
          'Zakt de deur door, dan schuurt ze over de vloer of tegen het deurkader. Ook dat zet spanning op het glas en kan met wat pech tot glasbreuk leiden. Wacht dus niet tot de deur helemaal vastloopt.',
        ],
      },
      {
        h2: 'Herkent u een van deze klachten?',
        body: [],
        list: [
          'De deur slaat hard dicht of valt te snel toe',
          'De deur sleept over de vloer of schuurt tegen het kader',
          'De deur opent of sluit zwaar',
          'De deur blijft niet meer open staan, of valt niet meer in het slot',
          'Er ligt olie rond de afdekplaat in de vloer',
          'Opnieuw afstellen helpt niet meer',
        ],
      },
      {
        h2: 'Eerst nakijken, dan pas vervangen',
        body: [
          'Niet elke vloerveer moet meteen weg. Soms volstaat het om de sluitsnelheid en de eindslag opnieuw af te stellen: het laatste stukje waarmee de deur in het slot valt. Daarom kijken we eerst wat er aan de hand is.',
          'Lekt de vloerveer olie, of heeft afstellen geen effect meer, dan zijn de onderdelen binnenin versleten. Dan is een nieuwe vloerveer de enige oplossing die blijft duren.',
        ],
      },
      {
        h2: 'Doorgeroeste vloerpot vervangen',
        body: [
          'De vloerveer zit in een houder in de vloer, de vloerpot. Vaak is die vloerpot doorgeroest. Dan volstaat een nieuwe vloerveer niet: we halen de oude pot uit, plaatsen een nieuwe en gieten die opnieuw in met cement. Bij een oud model passen we de vloerpot aan of vervangen we hem.',
          'Na de installatie gieten we meestal een opvulmassa in de vloerpot, een waterkerende gel. Die houdt vocht buiten, zodat de pot niet opnieuw roest, en houdt de vloerveer op de juiste plaats.',
        ],
      },
      {
        h2: 'Vooral DormaKaba',
        body: [
          'We werken vooral met vloerveren van DormaKaba. Hebt u een ander merk of weet u het niet, stuur dan een foto van de deur en van de afdekplaat in de vloer. Dan zeggen we wat mogelijk is.',
          'Is het glas al gebroken? Dan maken we de opening eerst [tijdelijk dicht](/diensten/glasbreuk).',
        ],
      },
    ],
    related: ['glasbreuk', 'deurdrangers'],
    faq: [
      {
        q: 'Waarom slaat mijn glazen deur ineens hard dicht?',
        a: 'Meestal lekt de vloerveer olie, waardoor hij de deur niet meer afremt. Laat hem snel nakijken, want elke klap belast het glas.',
      },
      {
        q: 'Waarom sleept mijn glazen deur over de vloer?',
        a: 'De deur is verzakt, vaak omdat de vloerveer versleten of de vloerpot doorgeroest is. Een sleepende deur zet spanning op het glas.',
      },
      {
        q: 'Moet de vloer open om een vloerveer te vervangen?',
        a: 'Niet altijd. Is de vloerpot nog goed, dan vervangen we alleen de vloerveer. Is de pot doorgeroest, dan halen we hem uit en gieten we een nieuwe in met cement.',
      },
      {
        q: 'Kan een vloerveer afgesteld worden in plaats van vervangen?',
        a: 'Soms wel. Sluit de deur te snel of valt ze niet goed in het slot, dan helpt het vaak om de sluitsnelheid en de eindslag af te stellen. Lekt de vloerveer olie of helpt afstellen niet meer, dan moet hij vervangen worden.',
      },
      {
        q: 'Is een vloerpomp hetzelfde als een vloerveer?',
        a: 'Ja. Beide woorden worden gebruikt voor het mechanisme in de vloer dat een glazen deur gecontroleerd laat dichtgaan.',
      },
    ],
  },
  {
    slug: 'automatisatie',
    name: 'Automatisatie',
    seoTitle: 'Automatisatie van deuren en poorten',
    description:
      'Draaideuraandrijving, rolluikmotor of poortsluiter laten plaatsen of herstellen? Locking Solutions automatiseert deuren, poorten en rolluiken.',
    h1: 'Deuren, poorten en rolluiken die vanzelf opengaan.',
    short: 'Draaideuraandrijvingen, rolluikmotoren en poortsluiters.',
    intro:
      'Automatisatie maakt een deur, poort of rolluik bedienbaar met een knop, afstandsbediening of schakelaar. Locking Solutions plaatst en herstelt draaideuraandrijvingen, rolluikmotoren en poortsluiters.',
    sections: [
      {
        h2: 'Wat we automatiseren',
        body: [],
        list: [
          'Draaideuraandrijvingen voor binnen- en buitendeuren',
          'Rolluikmotoren',
          'Poortsluiters voor tuin- en oprijpoorten',
        ],
      },
      {
        h2: 'Combineren met sloten en parlofonie',
        body: [
          'Een automatische deur moet ook veilig afsluiten. Omdat we zowel sloten als aandrijvingen en parlofonie doen, kunnen we die op elkaar afstemmen: de poort gaat open via de parlofoon, de deur vergrendelt na het sluiten.',
        ],
      },
    ],
    related: ['deurdrangers', 'video-parlofonie'],
  },
  {
    slug: 'video-parlofonie',
    name: 'Video- en parlofonie',
    seoTitle: 'Parlofoon of videofoon herstellen',
    description:
      'Parlofoon of videofoon defect? Locking Solutions herstelt vrijwel elk merk video- en parlofonie, samen met de bijhorende elektrische sloten.',
    h1: 'Herstelling van video- en parlofonie, vrijwel elk merk.',
    short: 'Herstellingen aan vrijwel elk merk en de bijhorende sloten.',
    intro:
      'Een parlofoon die niet meer belt, geen beeld meer geeft of de deur niet meer opent. Locking Solutions voert herstellingen uit aan vrijwel elk merk video- en parlofonie, en aan de sloten die eraan verbonden zijn.',
    image: {
      src: deurkruk,
      alt: 'Zwarte deurkruk op een donkere aluminium deur met sleutels in de cilinder',
      caption: 'Aluminium buitendeur met kruk en cilinder',
    },
    sections: [
      {
        h2: 'Parlofoon en slot horen bij elkaar',
        body: [
          'Bij veel storingen ligt het probleem niet in de parlofoon zelf, maar in het elektrische slot of de sluitplaat die hij aanstuurt. Omdat we beide kennen, zoeken we de oorzaak over het hele systeem: buitenpost, binnenpost, voeding, bekabeling en slot.',
        ],
      },
      {
        h2: 'Voor woningen en appartementsgebouwen',
        body: [
          'We werken aan parlofonie in eengezinswoningen, appartementsgebouwen en bedrijfspanden.',
        ],
      },
    ],
    related: ['elektrische-sloten', 'automatisatie'],
  },
  {
    slug: 'atelier',
    name: 'Atelier en sleutels',
    seoTitle: 'Sleutels bijmaken en sloten herstellen',
    description:
      'Sleutel laten bijmaken of een oud slot laten herstellen? In het eigen atelier van Locking Solutions in Heers dupliceren we sleutels en restaureren we sloten.',
    h1: 'Een eigen atelier voor sloten en sleutels.',
    short: 'Sloten herstellen en restaureren, sleutels dupliceren.',
    intro:
      'Locking Solutions heeft een eigen atelier in Heers. Daar herstellen en restaureren we sloten en maken we sleutels bij.',
    sections: [
      {
        h2: 'Sloten herstellen en restaureren',
        body: [
          'Niet elk slot moet weg als het hapert. Een oud kastslot, een slot van een authentieke voordeur of een mechanisme dat niet meer te koop is, kan vaak nog hersteld worden. In het atelier halen we het uit elkaar, reinigen we het en vervangen we wat versleten is.',
        ],
      },
      {
        h2: 'Sleutels dupliceren',
        body: [
          'Hebt u een extra sleutel nodig voor een huisgenoot, een poetshulp of een buur? Neem contact op en vertel welk type sleutel het is. Tijdens een interventie kan het ook.',
        ],
      },
    ],
    related: ['sloten-en-cilinders', 'ramen-en-schuiframen'],
    faq: [
      {
        q: 'Kan ik elke sleutel laten bijmaken?',
        a: 'Gewone sleutels wel. Voor een sleutel van een beveiligd sluitsysteem is het eigendomscertificaat of de sleutelkaart nodig.',
      },
    ],
  },
];

/** Sleutel die een dienst in beide talen verbindt (de Nederlandse slug). */
export const serviceKey = (s: Service) => s.key ?? s.slug;

export const getServices = (lang: Lang = 'nl') => (lang === 'fr' ? servicesFr : services);

/** Dienst op sleutel (Nederlandse slug), in de gevraagde taal. */
export const getService = (key: string, lang: Lang = 'nl') => {
  const found = getServices(lang).find((s) => serviceKey(s) === key);
  if (!found) throw new Error(`Onbekende dienst: ${key} (${lang})`);
  return found;
};
