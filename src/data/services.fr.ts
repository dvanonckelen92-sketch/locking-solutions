// Franse versie van de diensten. `key` verwijst naar de Nederlandse slug, zodat
// beide talen aan elkaar gekoppeld blijven (hreflang, gerelateerde diensten).
// Interne links in de teksten gebruiken de Franse adressen.
import type { Service } from './services';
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
import { openingRates, ratesFor } from './business';

const [rDag, rAvond, rNacht] = ratesFor('fr');

export const servicesFr: Service[] = [
  {
    key: 'deur-openen',
    slug: 'ouverture-de-porte',
    name: 'Ouverture de porte, 24/7',
    seoTitle: 'Ouverture de porte par un serrurier, 24/7',
    description:
      'Enfermé dehors ou clé perdue ? Locking Solutions à Heers ouvre votre porte jour et nuit, sans dégâts quand c’est possible. Appelez le +32 494 48 66 70.',
    h1: 'Enfermé dehors ? Nous ouvrons votre porte, jour et nuit.',
    short: 'Enfermé dehors, clé cassée ou perdue. Joignables jour et nuit.',
    intro:
      'La porte a claqué derrière vous, la clé s’est cassée dans la serrure ou elle a tout simplement disparu. Ça n’arrive jamais au bon moment. C’est pourquoi Locking Solutions assure un service de garde qui intervient 24 heures sur 24 et 7 jours sur 7, pour les particuliers comme pour les entreprises.',
    urgent: true,
    sections: [
      {
        h2: 'Comment se déroule une intervention',
        body: [
          'Vous nous appelez et expliquez brièvement la situation : quelle porte, quel type de serrure si vous le savez, et où vous vous trouvez. Sur cette base, vous recevez un prix clair à l’avance, sans mauvaise surprise.',
          'Sur place, nous choisissons la méthode qui épargne le plus possible la porte et la serrure. Une porte simplement claquée s’ouvre généralement sans dégâts. Si le cylindre doit malgré tout être remplacé, nous vous le disons d’abord et en plaçons immédiatement un nouveau, pour que vous puissiez refermer votre porte normalement.',
        ],
      },
      {
        h2: 'Quand nous appeler',
        body: ['Les situations les plus fréquentes pour lesquelles nous intervenons :'],
        list: [
          'Porte claquée avec la clé restée à l’intérieur',
          'Clé perdue ou volée',
          'Clé cassée dans le cylindre',
          'Serrure bloquée ou qui ne tourne plus',
          'Porte d’un bâtiment d’entreprise ou d’un commerce qui ne s’ouvre plus',
        ],
      },
      {
        h2: 'Clé volée ? Faites remplacer le cylindre',
        body: [
          'Celui qui a votre clé peut ouvrir votre porte. En cas de vol ou de perte avec votre adresse, nous vous conseillons de faire remplacer le cylindre tout de suite. C’est possible pendant la même intervention. Plus d’explications sur la page [serrures et cylindres](/fr/services/serrures-et-cylindres).',
        ],
      },
    ],
    related: ['herstelling-na-inbraak', 'sloten-en-cilinders'],
    faq: [
      {
        q: 'Ma serrure sera-t-elle toujours cassée ?',
        a: 'Non. Une porte simplement claquée s’ouvre généralement sans dégâts. Si la porte est fermée à clé, la clé cassée ou la serrure défectueuse, le cylindre doit parfois être percé ou remplacé. Nous vous le disons d’avance.',
      },
      {
        q: 'Combien coûte une ouverture de porte la nuit ou le week-end ?',
        a: `La nuit (${rNacht.when}), vous payez € ${rNacht.price} HTVA pour la première heure. En soirée, c’est € ${rAvond.price}, pendant les heures de bureau € ${rDag.price}. Dans un rayon de ${openingRates.radiusKm} km autour de Heers, il n’y a pas de frais de déplacement.`,
      },
      {
        q: 'Ma porte peut-elle être refermée le jour même ?',
        a: 'Oui. Après notre intervention, la porte peut toujours être refermée, au minimum avec une serrure provisoire. Si une serrure doit être commandée, nous revenons pour la réparation définitive.',
      },
      {
        q: 'Est-ce que je paie 6 % ou 21 % de TVA ?',
        a: 'Pour une habitation privée de plus de 10 ans, la TVA est de 6 %. Pour une habitation de moins de 10 ans, elle est de 21 %. Pour un bâtiment professionnel, c’est 21 %.',
      },
    ],
  },
  {
    key: 'herstelling-na-inbraak',
    slug: 'reparation-apres-cambriolage',
    name: 'Réparation après cambriolage',
    seoTitle: 'Réparation après cambriolage',
    description:
      'Refermer vite votre habitation ou commerce après un cambriolage ? Locking Solutions répare portes, fenêtres et serrures, même la nuit.',
    h1: 'Après un cambriolage : d’abord refermer en sécurité.',
    short: 'Porte ou fenêtre forcée ? Nous refermons et réparons, même la nuit.',
    intro:
      'Après un cambriolage, vous ne voulez qu’une chose : que votre habitation ou votre commerce puisse de nouveau être fermé. Locking Solutions intervient aussi en dehors des heures de bureau pour réparer ou sécuriser provisoirement les portes, fenêtres et serrures forcées.',
    urgent: true,
    sections: [
      {
        h2: 'Ce que nous faisons après un cambriolage',
        body: [
          'Nous veillons d’abord à ce que le bâtiment puisse être refermé. Si une serrure, un cylindre ou une garniture est endommagé, nous le remplaçons sur place quand la pièce est disponible. Si une réparation définitive n’est pas possible tout de suite, nous sécurisons l’ouverture provisoirement et revenons pour terminer.',
          'Ensuite, nous regardons ensemble comment faire mieux. Un cambriolage montre souvent exactement où se trouvait le point faible : un cylindre qui dépasse, une fenêtre sans poignée verrouillable, un châssis coulissant qu’on peut soulever de son rail.',
        ],
      },
      {
        h2: 'Ce que nous réparons et améliorons',
        body: [],
        list: [
          'Portes et châssis de porte forcés',
          'Serrures et cylindres endommagés',
          'Fenêtres et châssis coulissants à la quincaillerie cassée',
          'Grilles et portails',
          'Cylindres de sécurité et verrouillage supplémentaire',
        ],
      },
      {
        h2: 'Pour votre assurance',
        body: [
          'Prenez des photos des dégâts avant toute réparation et prévenez la police. Conservez aussi la facture de la réparation, votre assureur la demande généralement.',
        ],
      },
    ],
    related: ['deur-openen', 'glasbreuk'],
    faq: [
      {
        q: 'Que faire après un cambriolage ?',
        a: 'Prévenez la police, photographiez les dégâts avant toute réparation et appelez-nous pour refermer votre habitation ou votre commerce. Gardez la facture de la réparation pour votre assureur.',
      },
      {
        q: 'Une vitre a été brisée pendant le cambriolage ?',
        a: 'Nous fermons d’abord l’ouverture provisoirement, puis nous remplaçons le vitrage. Plus d’infos sur la page [bris de vitre](/fr/services/bris-de-vitre).',
      },
    ],
  },
  {
    key: 'glasbreuk',
    slug: 'bris-de-vitre',
    name: 'Bris de vitre',
    seoTitle: 'Bris de vitre après cambriolage ou tempête',
    description:
      'Vitre brisée après un cambriolage ou une tempête ? Locking Solutions ferme l’ouverture avec un panneau en bois, puis remplace le vitrage.',
    h1: 'Vitre brisée ? D’abord fermer, ensuite un nouveau vitrage.',
    short: 'Après un cambriolage ou une tempête : fermeture provisoire et remplacement du vitrage.',
    intro:
      'Une vitre brisée après un cambriolage ou une fenêtre cassée pendant une tempête : l’ouverture doit d’abord être refermée. Locking Solutions la stabilise provisoirement, par exemple avec un panneau en bois, puis remplace le vitrage.',
    sections: [
      {
        h2: 'D’abord fermer provisoirement',
        body: [
          'La priorité est que votre habitation ou votre commerce soit de nouveau fermé. Nous plaçons un panneau en bois ou une autre fermeture provisoire dans l’ouverture, pour que personne ne puisse entrer et que la pluie reste dehors. Nous mesurons ensuite l’ouverture pour le nouveau vitrage.',
        ],
      },
      {
        h2: 'Remplacement du vitrage',
        body: [
          'Dès que le nouveau vitrage est prêt, nous revenons le placer. Si la serrure, la quincaillerie de fenêtre ou la porte sont aussi endommagées, nous les réparons lors du même passage. Après un cambriolage, découvrez sur la page [réparation après cambriolage](/fr/services/reparation-apres-cambriolage) ce que nous vérifions encore.',
        ],
      },
      {
        h2: 'Pour votre assurance',
        body: [
          'Prenez des photos des dégâts avant de ranger quoi que ce soit et conservez la facture de la réparation. En cas de cambriolage, prévenez aussi la police.',
        ],
      },
      {
        h2: 'Une porte en verre qui claque de plus en plus fort ?',
        body: [
          'Un pivot de sol usé est une cause connue de bris de vitre sur les portes en verre. Une porte qui claque sans freiner ou qui frotte au sol mérite donc d’être contrôlée à temps. Voir [pivot de sol pour porte en verre](/fr/services/pivot-de-sol-porte-en-verre).',
        ],
      },
    ],
    related: ['herstelling-na-inbraak', 'vloerveer-glazen-deur'],
    faq: [
      {
        q: 'Que faire en premier quand une vitre est brisée ?',
        a: 'Restez à l’écart des éclats et prenez des photos pour votre assurance. Appelez-nous ensuite : nous fermons d’abord l’ouverture provisoirement, pour que l’habitation soit de nouveau fermée.',
      },
      {
        q: 'Le vitrage peut-il être remplacé tout de suite ?',
        a: 'Généralement pas, car le nouveau vitrage est fabriqué sur mesure. C’est pourquoi nous fermons d’abord l’ouverture provisoirement, par exemple avec un panneau en bois, et plaçons le vitrage dès qu’il est prêt.',
      },
    ],
  },
  {
    key: 'sloten-en-cilinders',
    slug: 'serrures-et-cylindres',
    name: 'Serrures et cylindres',
    seoTitle: 'Remplacer une serrure ou un cylindre',
    description:
      'Remplacer, réparer ou placer une serrure ou un cylindre ? Locking Solutions place cylindres standard et de sécurité, serrures mécaniques et électroniques.',
    h1: 'Une serrure et un cylindre adaptés à chaque porte.',
    short: 'Pose, réparation et remplacement. Standard ou sécurisé, mécanique ou électronique.',
    intro:
      'La serrure et le cylindre déterminent la qualité de fermeture d’une porte. Locking Solutions place, répare et remplace serrures et cylindres pour portes d’entrée, portes arrière, bâtiments professionnels, grilles et portails.',
    image: {
      src: poortslot,
      alt: 'Portail de jardin vert avec serrure encastrée, poignées noires et cylindre avec clé',
      caption: 'Serrure encastrée avec cylindre sur un portail de jardin',
    },
    sections: [
      {
        h2: 'Cylindre standard ou de sécurité',
        body: [
          'Il existe un cylindre adapté à chaque porte. Un cylindre standard suffit pour une porte intérieure ou un débarras. Pour une porte d’entrée ou un bâtiment professionnel, nous conseillons un cylindre de sécurité, plus résistant au perçage, à l’arrachage et à la manipulation. Nous vérifions la longueur et le type dont votre porte a besoin, pour que le cylindre ne dépasse pas.',
        ],
      },
      {
        h2: 'Serrures mécaniques et électroniques',
        body: [
          'En plus des serrures mécaniques classiques, nous plaçons aussi des serrures électroniques : la porte s’ouvre avec un code, un badge ou un signal du parlophone. C’est pratique pour les entreprises où beaucoup de personnes entrent et sortent, ou pour ceux qui ne veulent plus faire de doubles de clés. Avec [DOM Tapkey](/fr/services/controle-d-acces), votre smartphone devient la clé.',
        ],
      },
      {
        h2: 'Quand remplacer ?',
        body: [],
        list: [
          'Lors d’un déménagement, pour que personne d’autre n’ait encore une clé',
          'Après la perte ou le vol d’une clé',
          'Quand la serrure tourne difficilement ou que la clé accroche',
          'Quand vous voulez améliorer la sécurité de votre habitation',
        ],
      },
    ],
    related: ['toegangscontrole', 'atelier'],
    faq: [
      {
        q: 'Quand faut-il remplacer une serrure ou un cylindre ?',
        a: 'Lors d’un déménagement, après la perte ou le vol d’une clé, après une tentative d’effraction, ou quand la clé tourne difficilement ou accroche.',
      },
      {
        q: 'Quelle est la différence entre un cylindre standard et un cylindre de sécurité ?',
        a: 'Un cylindre de sécurité résiste mieux au perçage, à l’arrachage et à la manipulation. Nous le conseillons pour une porte d’entrée ou un bâtiment professionnel. Pour une porte intérieure ou un débarras, un cylindre standard suffit.',
      },
      {
        q: 'Qu’est-ce qu’une serrure multipoints ?',
        a: 'Une serrure qui verrouille la porte à plusieurs hauteurs en même temps, par exemple en haut, au milieu et en bas. La porte est ainsi beaucoup plus difficile à forcer.',
      },
    ],
  },
  {
    key: 'ramen-en-schuiframen',
    slug: 'fenetres-et-chassis-coulissants',
    name: 'Fenêtres et coulissants',
    seoTitle: 'Réparer fenêtre et châssis coulissant',
    description:
      'Fenêtre ou châssis coulissant qui ne ferme plus bien ? Locking Solutions répare et sécurise quincaillerie de fenêtre, coulissants, portes et grilles.',
    h1: 'Des fenêtres et coulissants qui ferment à nouveau correctement.',
    short: 'Réparation et sécurisation de fenêtres, coulissants, portes et grilles.',
    intro:
      'Une fenêtre qui ne se verrouille plus ou un châssis coulissant qui glisse difficilement, c’est plus qu’un désagrément. C’est souvent aussi le chemin le plus facile pour entrer. Locking Solutions répare et sécurise fenêtres, châssis coulissants, portes et grilles.',
    image: {
      src: raambeslag,
      alt: 'Pièces de quincaillerie de fenêtre usées couleur cuivre à côté d’une pièce neuve galvanisée sur un établi',
      caption: 'Quincaillerie de fenêtre usée à côté de la pièce de rechange',
    },
    sections: [
      {
        h2: 'Remplacer une quincaillerie usée',
        body: [
          'Le mécanisme d’une fenêtre ou d’une porte s’use. Des pièces cassent, les galets de fermeture n’accrochent plus et la poignée tourne dans le vide. Souvent, il ne faut pas remplacer toute la fenêtre : avec la bonne pièce de rechange, elle fonctionne comme avant. Sur la photo, vous voyez une pièce usée à côté de la nouvelle.',
        ],
      },
      {
        h2: 'Mieux sécuriser',
        body: [
          'Nous regardons aussi si vos fenêtres et châssis coulissants sont bien sécurisés. Des poignées verrouillables, des points de verrouillage supplémentaires ou une protection contre le soulèvement d’un coulissant compliquent sérieusement la tâche des cambrioleurs.',
        ],
        list: [
          'Fenêtres et châssis oscillo-battants',
          'Châssis et portes coulissants',
          'Portes et garnitures de porte',
          'Grilles et portails de jardin',
        ],
      },
    ],
    related: ['herstelling-na-inbraak', 'sloten-en-cilinders'],
  },
  {
    key: 'elektrische-sloten',
    slug: 'serrures-electriques',
    name: 'Serrures électriques',
    seoTitle: 'Placer une serrure électrique ou motorisée',
    description:
      'Placer ou réparer une serrure électrique, une serrure motorisée ou une ventouse ? Locking Solutions travaille avec des serrures à solénoïde et motorisées.',
    h1: 'Serrures électriques, serrures motorisées et ventouses.',
    short: 'Serrures à solénoïde et motorisées, gâches électriques et ventouses.',
    intro:
      'Avec une serrure électrique, une porte s’ouvre avec un bouton, un badge, un code ou via le parlophone. Locking Solutions place et répare serrures à solénoïde, serrures motorisées, gâches électriques et ventouses électromagnétiques.',
    image: {
      src: sluitplaat,
      alt: 'Gâche électrique effeff (ASSA ABLOY) encastrée dans le châssis d’une porte de commerce en aluminium',
      caption: 'Gâche électrique dans un châssis de porte en aluminium',
    },
    sections: [
      {
        h2: 'Quel système convient à votre porte ?',
        body: [
          'Une gâche électrique dans le châssis est la solution la plus simple : la serrure de la porte reste, la gâche se libère sur un signal. Une serrure motorisée verrouille elle-même la porte en plusieurs points et ferme automatiquement. Une ventouse électromagnétique maintient une porte fermée tant qu’elle est alimentée, ce qu’on utilise souvent pour les issues de secours et le contrôle d’accès.',
          'Le meilleur choix dépend de la porte, de l’usage et du lien avec le [parlophone](/fr/services/parlophonie-et-videophonie) ou le [contrôle d’accès](/fr/services/controle-d-acces). Nous l’évaluons sur place.',
        ],
      },
      {
        h2: 'Réparations',
        body: [
          'Une porte électrique ne s’ouvre plus, ou ne se verrouille plus ? Nous cherchons si le problème vient de la serrure, de la gâche, de l’alimentation ou de la commande.',
        ],
      },
    ],
    related: ['toegangscontrole', 'video-parlofonie'],
    faq: [
      {
        q: 'Ma porte électrique ne s’ouvre plus. Est-ce la serrure ?',
        a: 'Pas toujours. Cela peut aussi venir de la gâche, de l’alimentation, du câblage ou de la commande. Nous le vérifions sur place.',
      },
    ],
  },
  {
    key: 'toegangscontrole',
    slug: 'controle-d-acces',
    name: 'Contrôle d’accès',
    seoTitle: 'Contrôle d’accès avec DOM Tapkey',
    description:
      'Ouvrir vos portes avec votre smartphone ou un badge ? Locking Solutions installe DOM Tapkey : cylindres et garnitures digitales, gérés via une app.',
    h1: 'Votre smartphone comme clé, avec DOM Tapkey.',
    short: 'Cylindres digitaux, garnitures et lecteurs muraux. Accès géré via une app.',
    intro:
      'Avec DOM Tapkey, vous ouvrez vos portes avec votre smartphone ou un badge, et vous donnez accès à d’autres sans faire de double de clé. Locking Solutions installe le système dans des habitations, immeubles à appartements, bureaux et maisons de vacances.',
    sections: [
      {
        h2: 'Comment ça marche',
        body: [
          'Vous gérez tout dans l’app Tapkey gratuite, ou dans le portail web sur PC ou tablette. Vous y donnez accès à quelqu’un, sans limite ou uniquement pour certains jours, heures et portes. Retirer un accès est tout aussi rapide.',
          'Les serrures fonctionnent de manière autonome. Une porte s’ouvre avec le smartphone, même sans connexion internet, ou avec un badge. Le journal indique qui a ouvert quelle porte et quand.',
        ],
      },
      {
        h2: 'Pourquoi ne plus utiliser de clés classiques',
        body: [],
        list: [
          'Plus de risque en cas de clé perdue ou volée : vous retirez l’accès dans l’app',
          'Pas lié à un seul appareil : vous vous connectez sur n’importe quel smartphone, PC ou tablette',
          'Accès temporaire pour une aide ménagère, un artisan ou un invité, sans remise de clé',
          'Donner accès est aussi possible depuis Google Agenda',
          'La communication entre l’app et la serrure est chiffrée de bout en bout',
        ],
      },
      {
        h2: 'Pour quelles portes',
        body: ['Tapkey existe pour de nombreuses applications. Quelques exemples :'],
        list: [
          'Habitation et maison de vacances : porte d’entrée, garage et portail de jardin',
          'Immeubles à appartements : hall d’entrée et parties communes, avec accès temporaire pour livreurs et artisans',
          'Bureaux et petites entreprises : qui peut entrer où, et quand',
          'Espaces de coworking : salles de réunion et casiers',
          'Clôtures, casiers et boîtes aux lettres',
        ],
      },
      {
        h2: 'Les éléments disponibles',
        body: [],
        list: [
          'Cylindres à bouton digitaux, aussi en version Pro contrôlée des deux côtés',
          'Demi-cylindres digitaux',
          'Garnitures digitales pour Tapkey et ENiQ, et avec clavier à code (DOM EasyKey)',
          'Lecteurs muraux (Access Manager et Hisec)',
          'Cadenas',
          'Serrures de casier (DOM Tapkey LoQ)',
        ],
      },
      {
        h2: 'Qu’est-ce qui convient à votre porte ?',
        body: [
          'Nous évaluons sur place quel élément convient à votre porte. Si la porte a déjà une [serrure électrique](/fr/services/serrures-electriques) ou un parlophone, nous adaptons Tapkey en conséquence.',
        ],
      },
    ],
    related: ['elektrische-sloten', 'sloten-en-cilinders'],
    productGroups: [
      {
        h2: 'Cylindres digitaux DOM',
        intro:
          'Un cylindre digital remplace le cylindre classique de votre serrure. Plus besoin de clé : la porte s’ouvre avec votre smartphone ou un badge. DOM propose trois cylindres digitaux, chacun pour son propre système.',
        items: [
          {
            name: 'DOM Tapkey Pro',
            text: 'Le cylindre pour Tapkey : vous le gérez avec l’app sur votre smartphone.',
            points: [
              'S’ouvre avec votre smartphone (NFC ou Bluetooth) ou avec un badge',
              'Badge perdu ? Bloquez-le dans l’app et créez-en un nouveau',
              'La pile dure jusqu’à 3 ans et son état est visible dans l’app',
              'Existe aussi en cadenas et en cylindre à levier',
            ],
            image: domTapkeyPro,
            alt: 'Cylindre à bouton digital DOM Tapkey Pro en inox avec anneau lumineux vert et logo Tapkey',
          },
          {
            name: 'DOM ENiQ Pro',
            text: 'Le cylindre du système ENiQ, géré avec le logiciel ou l’app ENiQ.',
            points: [
              'S’ouvre avec des badges et cartes Mifare, dont DESFire',
              'Programmation par logiciel, carte maîtresse ou clé USB',
              'Besoin plus tard de fonctions en ligne ? Inutile de remplacer le cylindre',
            ],
            image: domEniqPro,
            alt: 'Cylindre à bouton digital DOM ENiQ Pro en inox avec logo DOM sur le bouton de lecture',
          },
          {
            name: 'DOM ELS Pro',
            text: 'Le cylindre du système ELS, qui fonctionne avec des badges 125 kHz.',
            points: [
              'S’ouvre avec des badges RFID 125 kHz, comme Hitag et EM',
              'Programmation par logiciel, carte maîtresse, carte de programmation ou clé USB',
              'Connexion sans fil possible par radio (868 MHz)',
            ],
            image: domElsPro,
            alt: 'Cylindre à bouton digital DOM ELS Pro en inox avec anneau lumineux vert',
          },
        ],
        shared:
          'Les trois conviennent aux portes anti-effraction (SKG3), coupe-feu (T90) et extérieures (IP65). Ils existent en demi-cylindre et double cylindre, et en version pour portes en verre. La pile se remplace par l’extérieur, et il existe quatre finitions : inox, noir, blanc et laiton poli.',
        credit: 'Photos produits : DOM Security',
      },
      {
        h2: 'Garnitures digitales DOM',
        layout: 'grid',
        intro:
          'Avec une garniture digitale, le lecteur est intégré dans la garniture, au-dessus de la poignée. La serrure de la porte reste en place, et les trous de fixation existants peuvent souvent être réutilisés. Il existe des garnitures pour Tapkey, pour ENiQ et avec clavier à code.',
        items: [
          {
            name: 'DOM Tapkey Guard',
            text: 'Poignée digitale pour portes intérieures, gérée avec l’app Tapkey.',
            points: [
              'S’ouvre avec votre smartphone (NFC ou Bluetooth) ou avec un badge',
              'En version étroite, large et compacte, avec un ou deux lecteurs',
              'Compatible avec tous les cylindres profilés européens courants',
              'Un signal lumineux et sonore indique tout de suite si vous pouvez entrer',
            ],
            image: domTapkeyGuard,
            alt: 'Garniture digitale DOM Tapkey Guard en inox avec lecteur noir, LED vertes et poignée droite',
          },
          {
            name: 'DOM Tapkey Guard S',
            text: 'La version extérieure de la Tapkey Guard, pour portes extérieures et portails.',
            points: [
              'Certifiée SKG3, la classe anti-effraction la plus élevée',
              'Étanche à la poussière et à l’eau (IP66)',
              'Résistante au vandalisme (grade 4 selon EN 1906)',
              'Les trous de fixation existants conviennent souvent',
            ],
            image: domTapkeyGuardS,
            alt: 'Garniture digitale extérieure DOM Tapkey Guard S noire avec lecteur intégré et poignée',
          },
          {
            name: 'DOM ENiQ Guard',
            text: 'Garniture digitale du système ENiQ, gérée avec l’app ou le logiciel ENiQ.',
            points: [
              'Pas de nouveaux trous : l’ancienne garniture est retirée, la Guard prend sa place',
              'S’ouvre avec des badges Mifare ou Legic, ou avec le smartphone',
              'Fonctionne avec les autres produits ENiQ, comme le cylindre ENiQ Pro',
              'Disponible en 3 couleurs',
            ],
            image: domEniqGuard,
            alt: 'Garniture digitale DOM ENiQ Guard noire avec LED vertes et poignée',
          },
          {
            name: 'DOM ENiQ Guard S',
            text: 'La version extérieure de l’ENiQ Guard, pour portes extérieures.',
            points: [
              'Garniture de sécurité ES1, classe de résistance 2 selon EN 16867, avec protection anti-perçage',
              'Étanche à la poussière et à l’eau (IP66)',
              'Version étroite pour portes à profilés, large pour couvrir d’anciens trous',
            ],
            image: domEniqGuardS,
            alt: 'Garniture digitale extérieure DOM ENiQ Guard S noire avec LED vertes et poignée',
          },
          {
            name: 'DOM EasyKey Slim',
            text: 'Garniture avec clavier : la porte s’ouvre avec un code chiffré, sans badge ni clé.',
            points: [
              'Jusqu’à 150 codes utilisateur de 4 à 6 chiffres',
              'Touches en braille',
              'Bloquée 1 minute après 5 codes erronés',
              'Ouverture de secours avec une clé mécanique',
            ],
            image: domEasykeySlim,
            alt: 'Garniture électronique DOM EasyKey Slim avec touches chiffrées, braille et poignée',
          },
          {
            name: 'DOM EasyKey Adapt',
            text: 'Le même clavier que la Slim, avec lequel vous pouvez garder le cylindre existant.',
            points: [
              'S’adapte à presque toutes les serrures encastrées',
              'Accès libre : la porte reste ouverte temporairement sans code',
              'La pile dure jusqu’à 3 ans et prévient quand elle est presque vide',
            ],
            image: domEasykeyAdapt,
            alt: 'Garniture électronique DOM EasyKey Adapt avec touches chiffrées et poignée',
          },
        ],
        credit: 'Photos produits : DOM Security',
      },
    ],
    faq: [
      {
        q: 'Tapkey fonctionne-t-il sans internet ?',
        a: 'Oui. La porte s’ouvre avec le smartphone, même sans connexion internet. Vous pouvez aussi utiliser un badge.',
      },
      {
        q: 'Et si je perds mon smartphone ?',
        a: 'Vous n’êtes pas lié à un seul appareil. Vous vous connectez sur un autre appareil, un PC ou une tablette et retirez l’accès de l’appareil perdu.',
      },
      {
        q: 'Puis-je garder ma serrure existante ?',
        a: 'Avec une garniture digitale, oui : la serrure de la porte reste, seule la garniture est remplacée. Les trous de fixation existants peuvent souvent être réutilisés.',
      },
      {
        q: 'Puis-je donner un accès temporaire à quelqu’un ?',
        a: 'Oui. Vous donnez accès pour certains jours, heures et portes, et vous le retirez quand vous voulez. Pratique pour une aide ménagère, un artisan ou le locataire d’une maison de vacances.',
      },
    ],
  },
  {
    key: 'deurdrangers',
    slug: 'ferme-portes',
    name: 'Ferme-portes',
    seoTitle: 'Placer ou réparer un ferme-porte',
    description:
      'Placer, régler ou réparer un ferme-porte ? Locking Solutions travaille avec des ferme-portes mécaniques et motorisés. Appelez-nous.',
    h1: 'Ferme-portes mécaniques et motorisés.',
    short: 'Ferme-portes mécaniques et motorisés.',
    intro:
      'Un ferme-porte fait en sorte qu’une porte se referme d’elle-même, de façon contrôlée. Locking Solutions place, règle et répare des ferme-portes mécaniques et motorisés.',
    image: {
      src: valdorpel,
      alt: 'Porte intérieure blanche avec un seuil automatique contre les courants d’air en bas de la porte',
      caption: 'Seuil automatique au bas d’une porte intérieure',
    },
    sections: [
      {
        h2: 'Mécanique ou motorisé',
        body: [
          'Un ferme-porte mécanique en haut de la porte suffit pour la plupart des portes. Pour les portes lourdes, les portes en verre ou quand la porte doit rester épurée, un pivot de sol dans le sol est un meilleur choix. Plus d’infos sur la page [pivot de sol pour porte en verre](/fr/services/pivot-de-sol-porte-en-verre). Un ferme-porte motorisé ouvre aussi la porte, ce qui est pratique pour les utilisateurs de fauteuil roulant ou dans les bâtiments très fréquentés.',
        ],
      },
      {
        h2: 'Une porte qui claque ou ne se ferme pas',
        body: [
          'La porte claque fort, reste entrouverte ou se ferme beaucoup trop lentement ? Un bon réglage suffit souvent. Si le ferme-porte est usé ou perd de l’huile, nous le remplaçons.',
          'Une porte a aussi besoin d’une bonne étanchéité. Sur la photo, vous voyez un seuil automatique, qui descend en bas de la porte quand elle est fermée et bloque ainsi les courants d’air.',
        ],
      },
    ],
    related: ['vloerveer-glazen-deur', 'automatisatie'],
  },
  {
    key: 'vloerveer-glazen-deur',
    slug: 'pivot-de-sol-porte-en-verre',
    name: 'Pivot de sol porte en verre',
    seoTitle: 'Réparer le pivot de sol d’une porte en verre',
    description:
      'Porte en verre qui claque fort ou frotte au sol ? Locking Solutions répare et remplace pivots de sol (freins de sol) et boîtiers, surtout de DormaKaba.',
    h1: 'Porte en verre qui claque ou qui frotte ? Nous réparons le pivot de sol.',
    short: 'Porte en verre qui claque ou frotte. Réparation ou remplacement du pivot de sol et du boîtier.',
    intro:
      'Une porte en verre de commerce ou de bureau, la porte d’entrée d’un immeuble à appartements ou une porte pivotante repose généralement sur un pivot de sol, aussi appelé frein de sol : le mécanisme dans le sol qui referme la porte de façon contrôlée. Quand il lâche, vous le remarquez de deux façons. La porte claque sans freiner, ou elle s’affaisse et frotte au sol. Locking Solutions répare et remplace les pivots de sol, surtout de DormaKaba.',
    sections: [
      {
        h2: 'Fuite d’huile : la porte claque sans freiner',
        body: [
          'Un pivot de sol freine la porte grâce à de l’huile. Si cette huile fuit, il perd peu à peu son freinage et la porte claque de plus en plus fort. Sur une porte en verre, c’est plus que du bruit : chaque coup sollicite le verre, qui peut finir par casser.',
        ],
      },
      {
        h2: 'Affaissement : la porte frotte au sol ou contre le châssis',
        body: [
          'Si la porte s’affaisse, elle frotte au sol ou contre le châssis. Cela met aussi le verre sous tension et peut, avec un peu de malchance, mener à un bris de vitre. N’attendez donc pas que la porte se bloque complètement.',
        ],
      },
      {
        h2: 'Vous reconnaissez un de ces problèmes ?',
        body: [],
        list: [
          'La porte claque fort ou se ferme trop vite',
          'La porte frotte au sol ou contre le châssis',
          'La porte s’ouvre ou se ferme difficilement',
          'La porte ne reste plus ouverte, ou ne se verrouille plus',
          'Il y a de l’huile autour de la plaque de recouvrement au sol',
          'Un nouveau réglage n’aide plus',
        ],
      },
      {
        h2: 'D’abord contrôler, ensuite remplacer',
        body: [
          'Un pivot de sol ne doit pas toujours être remplacé tout de suite. Parfois, il suffit de régler à nouveau la vitesse de fermeture et le coup final : la dernière partie du mouvement, quand la porte entre dans la serrure. C’est pourquoi nous commençons par regarder ce qui se passe.',
          'Si le pivot de sol perd de l’huile, ou si le réglage n’a plus d’effet, les pièces internes sont usées. Un nouveau pivot de sol est alors la seule solution durable.',
        ],
      },
      {
        h2: 'Remplacer un boîtier rouillé',
        body: [
          'Le pivot de sol se trouve dans un boîtier encastré dans le sol. Souvent, ce boîtier est rouillé. Un nouveau pivot ne suffit alors pas : nous retirons l’ancien boîtier, en plaçons un nouveau et le scellons à nouveau au ciment. Pour un ancien modèle, nous adaptons ou remplaçons le boîtier.',
          'Après l’installation, nous coulons généralement une masse de remplissage dans le boîtier, un gel hydrofuge. Elle empêche l’humidité d’entrer, pour que le boîtier ne rouille plus, et maintient le pivot de sol à la bonne place.',
        ],
      },
      {
        h2: 'Surtout DormaKaba',
        body: [
          'Nous travaillons surtout avec des pivots de sol DormaKaba. Vous avez une autre marque ou vous ne savez pas ? Envoyez-nous une photo de la porte et de la plaque de recouvrement au sol. Nous vous dirons ce qui est possible.',
          'Le verre est déjà cassé ? Nous fermons d’abord l’ouverture [provisoirement](/fr/services/bris-de-vitre).',
        ],
      },
    ],
    related: ['glasbreuk', 'deurdrangers'],
    faq: [
      {
        q: 'Pourquoi ma porte en verre claque-t-elle soudain si fort ?',
        a: 'Le plus souvent, le pivot de sol perd de l’huile et ne freine plus la porte. Faites-le contrôler rapidement, car chaque coup sollicite le verre.',
      },
      {
        q: 'Pourquoi ma porte en verre frotte-t-elle au sol ?',
        a: 'La porte s’est affaissée, souvent parce que le pivot de sol est usé ou que le boîtier est rouillé. Une porte qui frotte met le verre sous tension.',
      },
      {
        q: 'Faut-il ouvrir le sol pour remplacer un pivot de sol ?',
        a: 'Pas toujours. Si le boîtier est encore bon, nous remplaçons seulement le pivot de sol. S’il est rouillé, nous le retirons et en scellons un nouveau au ciment.',
      },
      {
        q: 'Un pivot de sol peut-il être réglé au lieu d’être remplacé ?',
        a: 'Parfois, oui. Si la porte se ferme trop vite ou ne se verrouille pas bien, régler la vitesse de fermeture et le coup final aide souvent. Si le pivot perd de l’huile ou si le réglage n’aide plus, il doit être remplacé.',
      },
      {
        q: 'Un frein de sol, c’est la même chose qu’un pivot de sol ?',
        a: 'Oui. Les deux termes désignent le mécanisme dans le sol qui referme une porte en verre de façon contrôlée.',
      },
    ],
  },
  {
    key: 'automatisatie',
    slug: 'automatisation',
    name: 'Automatisation',
    seoTitle: 'Automatisation de portes et portails',
    description:
      'Placer ou réparer un opérateur de porte battante, un moteur de volet ou une motorisation de portail ? Locking Solutions automatise portes, portails et volets.',
    h1: 'Des portes, portails et volets qui s’ouvrent tout seuls.',
    short: 'Opérateurs de portes battantes, moteurs de volets et motorisations de portail.',
    intro:
      'L’automatisation permet de commander une porte, un portail ou un volet avec un bouton, une télécommande ou un interrupteur. Locking Solutions place et répare opérateurs de portes battantes, moteurs de volets et motorisations de portail.',
    sections: [
      {
        h2: 'Ce que nous automatisons',
        body: [],
        list: [
          'Opérateurs pour portes battantes intérieures et extérieures',
          'Moteurs de volets',
          'Motorisations pour portails de jardin et d’entrée',
        ],
      },
      {
        h2: 'Combiné avec serrures et parlophonie',
        body: [
          'Une porte automatique doit aussi se verrouiller en toute sécurité. Comme nous nous occupons à la fois des serrures, des motorisations et de la parlophonie, nous pouvons les accorder entre elles : le portail s’ouvre via le parlophone, la porte se verrouille après fermeture.',
        ],
      },
    ],
    related: ['deurdrangers', 'video-parlofonie'],
  },
  {
    key: 'video-parlofonie',
    slug: 'parlophonie-et-videophonie',
    name: 'Parlophonie et vidéophonie',
    seoTitle: 'Réparer un parlophone ou vidéophone',
    description:
      'Parlophone ou vidéophone en panne ? Locking Solutions répare la parlophonie de presque toutes les marques, ainsi que les serrures électriques reliées.',
    h1: 'Réparation de parlophonie et vidéophonie, presque toutes marques.',
    short: 'Réparations sur presque toutes les marques et les serrures reliées.',
    intro:
      'Un parlophone qui ne sonne plus, n’affiche plus d’image ou n’ouvre plus la porte. Locking Solutions répare la parlophonie et la vidéophonie de presque toutes les marques, ainsi que les serrures qui y sont reliées.',
    image: {
      src: deurkruk,
      alt: 'Poignée noire sur une porte en aluminium foncé avec des clés dans le cylindre',
      caption: 'Porte extérieure en aluminium avec poignée et cylindre',
    },
    sections: [
      {
        h2: 'Parlophone et serrure vont de pair',
        body: [
          'Pour beaucoup de pannes, le problème ne vient pas du parlophone lui-même, mais de la serrure électrique ou de la gâche qu’il commande. Comme nous connaissons les deux, nous cherchons la cause dans tout le système : poste extérieur, poste intérieur, alimentation, câblage et serrure.',
        ],
      },
      {
        h2: 'Pour habitations et immeubles à appartements',
        body: [
          'Nous intervenons sur la parlophonie de maisons unifamiliales, d’immeubles à appartements et de bâtiments professionnels.',
        ],
      },
    ],
    related: ['elektrische-sloten', 'automatisatie'],
  },
  {
    key: 'atelier',
    slug: 'atelier-et-cles',
    name: 'Atelier et clés',
    seoTitle: 'Double de clé et réparation de serrure',
    description:
      'Faire un double de clé ou réparer une vieille serrure ? Dans l’atelier de Locking Solutions à Heers, nous reproduisons des clés et restaurons des serrures.',
    h1: 'Notre propre atelier pour serrures et clés.',
    short: 'Réparation et restauration de serrures, reproduction de clés.',
    intro:
      'Locking Solutions dispose de son propre atelier à Heers. Nous y réparons et restaurons des serrures et y reproduisons des clés.',
    sections: [
      {
        h2: 'Réparer et restaurer des serrures',
        body: [
          'Une serrure qui accroche ne doit pas toujours partir. Une vieille serrure de meuble, la serrure d’une porte d’entrée d’époque ou un mécanisme qui n’est plus vendu peut souvent encore être réparé. À l’atelier, nous le démontons, le nettoyons et remplaçons ce qui est usé.',
        ],
      },
      {
        h2: 'Reproduction de clés',
        body: [
          'Besoin d’une clé supplémentaire pour un colocataire, une aide ménagère ou un voisin ? Contactez-nous et dites-nous de quel type de clé il s’agit. C’est aussi possible pendant une intervention.',
        ],
      },
    ],
    related: ['sloten-en-cilinders', 'ramen-en-schuiframen'],
    faq: [
      {
        q: 'Peut-on reproduire n’importe quelle clé ?',
        a: 'Les clés ordinaires, oui. Pour une clé d’un système de fermeture sécurisé, le certificat de propriété ou la carte de clé est nécessaire.',
      },
    ],
  },
];
