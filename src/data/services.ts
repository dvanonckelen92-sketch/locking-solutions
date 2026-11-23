import type { ImageMetadata } from 'astro';
import poortslot from '../assets/poortslot-met-cilinder.jpg';
import sluitplaat from '../assets/elektrische-sluitplaat-aluminium-deur.jpg';
import raambeslag from '../assets/raambeslag-oud-en-nieuw.jpg';
import valdorpel from '../assets/valdorpel-onder-deur.jpg';
import deurkruk from '../assets/deurkruk-met-sleutels.jpg';

export interface Section {
  h2: string;
  body: string[];
  list?: string[];
}

export interface Service {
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
          'Wie uw sleutel heeft, kan uw deur openen. Bij diefstal of verlies samen met uw adres raden we aan de cilinder meteen te laten vervangen. Dat kan tijdens dezelfde interventie. Meer uitleg vindt u bij sloten en cilinders.',
        ],
      },
    ],
    related: ['herstelling-na-inbraak', 'sloten-en-cilinders'],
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
    related: ['deur-openen', 'ramen-en-schuiframen'],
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
          'Naast klassieke mechanische sloten plaatsen we ook elektronische sloten, waarbij u de deur opent met een code, badge of een signaal van de parlofoon. Dat is handig voor bedrijven waar veel mensen in en uit gaan, of voor wie geen sleutels meer wil bijmaken.',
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
    related: ['elektrische-sloten', 'atelier'],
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
          'Welke het beste is, hangt af van de deur, het gebruik en de koppeling met parlofonie of toegangscontrole. Dat bekijken we ter plaatse.',
        ],
      },
      {
        h2: 'Herstellingen',
        body: [
          'Gaat een elektrische deur niet meer open, of sluit ze niet meer af? Dan zoeken we uit of het aan het slot, de sluitplaat, de voeding of de bediening ligt.',
        ],
      },
    ],
    related: ['video-parlofonie', 'deurdrangers'],
  },
  {
    slug: 'deurdrangers',
    name: 'Deurdrangers en vloerveren',
    seoTitle: 'Deurdranger of vloerveer plaatsen',
    description:
      'Deurdranger, deursluiter of vloerveer plaatsen of herstellen? Locking Solutions werkt met mechanische en gemotoriseerde deurdrangers. Bel ons.',
    h1: 'Deurdrangers, deursluiters en vloerveren.',
    short: 'Mechanische en gemotoriseerde deurdrangers en vloerveren.',
    intro:
      'Een deurdranger zorgt dat een deur vanzelf en gecontroleerd dichtgaat. Locking Solutions plaatst, regelt en herstelt mechanische en gemotoriseerde deurdrangers, deursluiters en vloerveren.',
    image: {
      src: valdorpel,
      alt: 'Witte binnendeur met een valdorpel tegen tocht onderaan de deur',
      caption: 'Valdorpel onderaan een binnendeur',
    },
    sections: [
      {
        h2: 'Mechanisch of gemotoriseerd',
        body: [
          'Een mechanische deurdranger boven op de deur volstaat voor de meeste deuren. Bij zware deuren, glazen deuren of plaatsen waar de deur er strak uit moet zien, is een vloerveer in de vloer een betere keuze. Een gemotoriseerde deurdranger opent de deur ook, wat handig is voor rolstoelgebruikers of in drukke gebouwen.',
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
    related: ['automatisatie', 'elektrische-sloten'],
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
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug)!;
