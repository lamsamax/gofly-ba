export interface DayActivity {
  time?: string;
  icon: 'plane-up' | 'plane-down' | 'plane' | 'bus' | 'hotel' | 'food' | 'walk' | 'info';
  text: string;
}

export interface Day {
  number: number;
  date: string;
  dayName: string;
  title: string;
  activities: DayActivity[];
}

export interface Departure {
  id: string;
  label: string;
  dates: string;
  days: Day[];
  installments: { label: string; amount: string; deadline: string }[];
  formUrl: string;
  pdfUrl: string;
  pdfLabel: string;
  climate: string;
}

export interface TravelTip {
  title: string;
  icon: string;
  text: string;
}

export interface LanguagePhrase {
  phrase: string;
  translation: string;
}

export interface FlightLeg {
  direction: string;
  date: string;
  from: string;
  departTime: string;
  to: string;
  arriveTime: string;
}

export interface FlightOption {
  label: string;
  note?: string;
  legs: FlightLeg[];
}

export interface Destination {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  heroGradient: string;
  price: string;
  priceNote: string;
  duration: string;
  dates: string;
  capacity: string;
  difficulty: string;
  difficultyFun: string;
  difficultyActivity: string;
  hasKids: string;
  route: string;
  story: {
    quote: string;
    paragraphs: string[];
  };
  days: Day[];
  notes: string[];
  included: string[];
  notIncluded: string[];
  installments: { label: string; amount: string; deadline: string }[];
  /** Kad postoji više termina polaska (različiti datumi, rate, forme za prijavu). */
  departures?: Departure[];
  travelTips?: TravelTip[];
  languagePhrases?: LanguagePhrase[];
  gallery?: { src: string; caption: string }[];
  /** Plakat/flajer putovanja — prikazuje se pored priče umjesto slike destinacije. */
  poster?: string;
  /** Opcije letova prikazane kao tekst. */
  flightOptions?: FlightOption[];
  flightInfo?: string;
}

export const DESTINATIONS: Record<string, Destination> = {
  istanbul: {
    slug: 'istanbul',
    name: 'Istanbul',
    region: 'Turska',
    tagline: 'Novogodišnje putovanje',
    heroGradient: 'linear-gradient(135deg, #1a0a00 0%, #3d1a00 50%, #1a0a00 100%)',
    price: '529,00 KM',
    priceNote: 'za studente i mlade · prvih 10 putnika 629,00 KM',
    duration: '4 dana / 3 noći',
    dates: '30.12.2026. – 02.01.2027.',
    capacity: 'Prvih 10 mjesta po promo cijeni',
    difficulty: '★★☆☆☆',
    difficultyFun: '★★★★★',
    difficultyActivity: '★★★☆☆',
    hasKids: 'DA',
    route: 'Sarajevo – Istanbul – Sarajevo',
    poster: '/images/istanbul-nova-godina.jpg',
    story: {
      quote: 'Dočekajte Novu godinu u Istanbulu — gradu na dva kontinenta, pod vatrometom iznad Bosfora.',
      paragraphs: [
        'Malo koji grad ispraća staru i dočekuje novu godinu kao Istanbul. Kada se otkuca ponoć, nebo iznad Bosfora zasja hiljadama boja, a cijeli grad izađe na obale da zajedno proslavi početak nove godine. Mi ćemo taj trenutak dočekati na Aga kapiji (Ağa Kapısı), jednom od najljepših vidikovaca s pogledom na Zlatni rog, Bosfor i osvijetljenu staru jezgru grada.',
        'Istanbul je grad u kojem se Evropa i Azija susreću, a prošlost i sadašnjost žive jedna pored druge. Aja Sofija, Plava džamija, Topkapi palata, Galata kula i živopisna Kapali čaršija pričaju priče stare stoljećima, dok mirisi začina, turske kahve i svježeg simita prate svaki vaš korak kroz uske ulice starog grada.',
        'Za četiri dana vodimo vas na obilazak grada, krstarenje Bosforom, shopping i dovoljno slobodnog vremena da Istanbul doživite na svoj način. Let iz Sarajeva sa Pegasusom, smještaj, transferi, pratilac grupe — i kafa :) — sve je organizovano. Vi samo ponesite dobro raspoloženje.',
      ],
    },
    days: [
      {
        number: 1, date: '30.12.', dayName: 'SRIJEDA', title: 'Sarajevo – Istanbul',
        activities: [
          { time: '11:10h', icon: 'bus', text: 'Okupljanje na sarajevskom aerodromu (cca).' },
          { time: '13:10h', icon: 'plane-up', text: 'Let iz Sarajeva za Istanbul (Pegasus).' },
          { time: '17:00h', icon: 'plane-down', text: 'Dolazak u Istanbul (po lokalnom vremenu).' },
          { icon: 'bus', text: 'Transfer do smještaja.' },
          { icon: 'hotel', text: 'Check in i vrijeme za odmor. Slobodno vrijeme.' },
          { icon: 'hotel', text: 'Noćenje.' },
        ],
      },
      {
        number: 2, date: '31.12.', dayName: 'ČETVRTAK', title: 'Istanbul – Doček Nove godine',
        activities: [
          { icon: 'bus', text: 'Obilazak grada busom.' },
          { icon: 'walk', text: 'Slobodno vrijeme za pripremu za novogodišnju noć.' },
          { icon: 'info', text: 'Doček Nove godine na Aga kapiji (Ağa Kapısı) uz pogled na vatromet iznad Bosfora.' },
          { icon: 'hotel', text: 'Noćenje.' },
        ],
      },
      {
        number: 3, date: '01.01.', dayName: 'PETAK', title: 'Istanbul – Krstarenje i shopping',
        activities: [
          { icon: 'walk', text: 'Krstarenje Bosforom.' },
          { icon: 'walk', text: 'Shopping.' },
          { icon: 'walk', text: 'Slobodno vrijeme.' },
          { icon: 'hotel', text: 'Noćenje.' },
        ],
      },
      {
        number: 4, date: '02.01.', dayName: 'SUBOTA', title: 'Istanbul – Sarajevo',
        activities: [
          { icon: 'hotel', text: 'Check out iz smještaja.' },
          { icon: 'bus', text: 'Transfer do aerodroma.' },
          { time: '12:10h ili 15:20h', icon: 'plane-up', text: 'Let iz Istanbula za Sarajevo (ovisno o opciji leta).' },
          { time: '12:05h ili 15:15h', icon: 'plane-down', text: 'Dolazak u Sarajevo (po lokalnom vremenu).' },
        ],
      },
    ],
    flightOptions: [
      {
        label: 'Opcija 1',
        note: 'Raniji povratak',
        legs: [
          { direction: 'Polazak', date: '30.12.2026.', from: 'Sarajevo', departTime: '13:10', to: 'Istanbul', arriveTime: '17:00' },
          { direction: 'Povratak', date: '02.01.2027.', from: 'Istanbul', departTime: '12:10', to: 'Sarajevo', arriveTime: '12:05' },
        ],
      },
      {
        label: 'Opcija 2',
        note: 'Kasniji povratak',
        legs: [
          { direction: 'Polazak', date: '30.12.2026.', from: 'Sarajevo', departTime: '13:10', to: 'Istanbul', arriveTime: '17:00' },
          { direction: 'Povratak', date: '02.01.2027.', from: 'Istanbul', departTime: '15:20', to: 'Sarajevo', arriveTime: '15:15' },
        ],
      },
    ],
    flightInfo: 'Letovi su sa aviokompanijom Pegasus, tarifa LIGHT. Sva vremena su lokalna (Istanbul je 2 sata ispred Sarajeva).',
    notes: [
      'Plan je podložan promjeni uslijed subjektivnih i objektivnih okolnosti i agencija zadržava pravo promjene i izmjene.',
      'Konačna opcija povratnog leta potvrđuje se prilikom prijave, u dogovoru sa agencijom.',
      'Cijena od 529,00 KM važi za studente i mlade, a cijena od 629,00 KM za prvih 10 putnika.',
      'Ovo putovanje je organizovano za stalne putnike na putovanjima Victorius travel agencije i napominjemo da kako organizujemo sebi i prijateljima, tako ćemo i ostalim putnicima.',
      'Za ovo putovanje važe opći uslovi putovanja agencije Victorius d.o.o.',
      'U toku cijelog putovanja sa grupom je pratilac grupe.',
    ],
    included: [
      'Povratna avio karta iz Sarajeva – Pegasus (tarifa LIGHT)',
      '3 noći smještaja u Istanbulu',
      'Transfer aerodrom – smještaj – aerodrom',
      'Usluge pratioca grupe u toku cijelog putovanja',
      'Usluge agencije',
      'PDV',
    ],
    notIncluded: [
      'Doplatu za kofer',
      'Individualne troškove ulaznica u muzeje, džamije i sl.',
      'Individualne troškove',
      'Bakšiš za pratioca grupe',
      'PZO 16,00 KM (obavezno u grupi ili individualno na preporučenu osiguranu sumu od 30.000 eura)',
    ],
    installments: [
      { label: 'Prijava i prva rata', amount: '200,00 KM', deadline: 'prilikom prijave' },
      { label: 'Druga rata', amount: 'ostatak', deadline: 'deset dana prije putovanja' },
    ],
    travelTips: [
      {
        title: 'Valuta i plaćanja',
        icon: '💶',
        text: 'Službena valuta je turska lira (TRY). Kartice se prihvataju u većini restorana, prodavnica i tržnih centara, ali je dobro imati i nešto gotovine za čaršiju, ulične štandove i taksi. Novac je najpovoljnije mijenjati u mjenjačnicama u gradu, a ne na aerodromu. Napojnice od 5–10% u restoranima su uobičajene.',
      },
      {
        title: 'Hrana',
        icon: '🥙',
        text: 'Obavezno probajte döner, balık ekmek (sendvič s ribom) kod Galata mosta, simit, baklavu, lokum, tursku kahvu i čaj koji se pije na svakom koraku. Vodu iz česme ne preporučujemo piti — kupujte flaširanu vodu.',
      },
      {
        title: 'Klima i odjeća',
        icon: '🧥',
        text: 'Istanbul krajem decembra i početkom januara ima hladnu i vlažnu zimsku klimu. Temperature se tokom dana najčešće kreću oko 5–10°C, uz moguću kišu i vjetar, posebno uz Bosfor. Za novogodišnju noć napolju ponesite toplu jaknu, kapu, šal, rukavice i udobnu obuću za hodanje.',
      },
      {
        title: 'Sigurnost',
        icon: '🛡',
        text: 'Istanbul je uglavnom siguran grad, ali je za novogodišnju noć u gužvi potreban dodatni oprez. Pazite na džeparoše oko Sultanahmeta, Taksima, Istiklal ulice i u javnom prevozu. Pasoš i vrijednosti čuvajte na sigurnom, a tokom dočeka se držite grupe i dogovorenog mjesta okupljanja.',
      },
      {
        title: 'Ulazne isprave',
        icon: '🛂',
        text: 'Državljanima BiH za ulazak u Tursku nije potrebna viza. Potreban je pasoš koji važi najmanje 150 dana od dana ulaska u zemlju.',
      },
      {
        title: 'Prevoz',
        icon: '🚇',
        text: 'Javni prevoz (metro, tramvaj, trajekti) je razvijen i povoljan — najpraktičnije je kupiti Istanbulkart karticu koja važi za sva prevozna sredstva. Trajekti preko Bosfora su ujedno i odličan način da vidite grad s vode.',
      },
      {
        title: 'Suveniri i shopping',
        icon: '🎁',
        text: 'Kapali čaršija i Egipatska (začinska) čaršija su raj za suvenire: turske lampe, keramika, ćilimi, začini, lokum i čaj. Cjenkanje je u čaršijama uobičajeno i očekivano. Za brendove i modernu kupovinu tu su Istiklal ulica i veliki tržni centri.',
      },
    ],
    gallery: [
      { src: '/images/istanbul-gallery/aja-sofija.jpg', caption: 'Aja Sofija' },
      { src: '/images/istanbul-gallery/plava-dzamija.jpg', caption: 'Plava džamija' },
      { src: '/images/istanbul-gallery/bosfor.jpg', caption: 'Bosfor' },
      { src: '/images/istanbul-gallery/kapali-carsija.jpg', caption: 'Kapali čaršija' },
    ],
    languagePhrases: [
      { phrase: 'Zdravo', translation: 'Merhaba' },
      { phrase: 'Hvala', translation: 'Teşekkürler' },
      { phrase: 'Da / Ne', translation: 'Evet / Hayır' },
      { phrase: 'Molim', translation: 'Lütfen' },
      { phrase: 'Izvinite', translation: 'Pardon' },
      { phrase: 'Dobro jutro', translation: 'Günaydın' },
      { phrase: 'Dobro veče', translation: 'İyi akşamlar' },
      { phrase: 'Doviđenja', translation: 'Hoşça kal' },
      { phrase: 'Sretna Nova godina', translation: 'Mutlu yıllar' },
      { phrase: 'Gdje je…?', translation: '… nerede?' },
      { phrase: 'Koliko košta?', translation: 'Ne kadar?' },
      { phrase: 'Prijatno', translation: 'Afiyet olsun' },
    ],
  },

  rim: {
    slug: 'rim',
    name: 'Rim',
    region: 'Italija',
    tagline: 'Avanturistički Pohod',
    heroGradient: 'linear-gradient(135deg, #1a0a00 0%, #3d1a00 50%, #1a0a00 100%)',
    price: '599,00 KM',
    priceNote: 'cijena za prvih 15 putnika · redovna cijena 699,00 KM',
    duration: '6 dana / 5 noći',
    dates: '21.11. ili 05.12.2026.',
    capacity: '15 mjesta po promo cijeni',
    difficulty: '★★★☆☆',
    difficultyFun: '★★★★★',
    difficultyActivity: '★★★★☆',
    hasKids: 'DA',
    route: 'Rim – Vatikan – Napulj',
    story: {
      quote: 'Vrijeme je za Rim! Grad historije, dobre hrane i umjetnosti koje morate doživjeti barem jednom.',
      paragraphs: [
        'Predstavljamo vam GoFly, novi brend za sve one koji vole putovati više, a trošiti manje. Fokus nam je na niskobudžetnim letovima, povoljnim destinacijama i putovanjima koja su dostupna svima. A za početak, vodimo vas u jedan od najljepših gradova Evrope.',
        'Rim je u antičko doba bio jedno od najvažnijih središta svijeta i prijestolnica moćnog Rimskog Carstva. Poznat je po bogatoj historiji, brojnim spomenicima i razvoju umjetnosti, arhitekture i prava. Najvažnija znamenitost je Koloseum, ogromni antički amfiteatar u kojem su se održavale gladijatorske borbe. Posebno su poznati i Rimski forum, Panteon i Fontana di Trevi. Stari dio grada prepun je trgova, uskih ulica, fontana i historijskih građevina, a Rim je jedinstven i po tome što se u njemu nalazi Vatikan, najmanja država na svijetu — sjedište Katoličke crkve, dom Bazilike svetog Petra, Vatikanskih muzeja i Sikstinske kapele sa čuvenim Michelangelovim freskama.',
        'Fakultativno vas vodimo i do Napulja, jednog od najstarijih gradova Italije na obali Tirenskog mora, u podnožju vulkana Vezuv — poznatog po istorijskom centru, obližnjim Pompejima i, naravno, pravoj pizzi napoletani. Prijavite se, spakujte se i krenite s nama u Rim.',
      ],
    },
    days: [
      {
        number: 1, date: '21.11.', dayName: 'SUBOTA', title: 'Sarajevo – Rim',
        activities: [
          { time: '15:00h', icon: 'bus', text: 'Okupljanje na sarajevskom aerodromu.' },
          { time: '17:10h', icon: 'plane-up', text: 'Polazak iz Sarajeva.' },
          { time: '18:35h', icon: 'plane-down', text: 'Dolazak u Rim.' },
          { icon: 'walk', text: 'Transfer do smještaja. Check in. Vrijeme za odmor.' },
          { icon: 'walk', text: 'U dogovoreno vrijeme sa vodičem upoznavanje grada. Slobodno vrijeme.' },
          { icon: 'hotel', text: 'Noćenje.' },
        ],
      },
      {
        number: 2, date: '22.11.', dayName: 'NEDJELJA', title: 'Rim',
        activities: [
          { icon: 'walk', text: 'Obilazak grada sa vodičem u dogovoreno vrijeme.' },
          { icon: 'walk', text: 'Slobodno vrijeme.' },
          { icon: 'hotel', text: 'Noćenje.' },
        ],
      },
      {
        number: 3, date: '23.11.', dayName: 'PONEDJELJAK', title: 'Rim – Vatikan – Rim',
        activities: [
          { icon: 'walk', text: 'Obilazak Vatikana uz vodiča.' },
          { icon: 'walk', text: 'Slobodno vrijeme.' },
          { icon: 'walk', text: 'Večernji izlazak u Rimu.' },
          { icon: 'hotel', text: 'Noćenje.' },
        ],
      },
      {
        number: 4, date: '24.11.', dayName: 'UTORAK', title: 'Rim – Napulj – Rim',
        activities: [
          { icon: 'bus', text: 'Fakultativni izlet u Napulj. Uz dogovor sa grupom obilazak grada.' },
          { icon: 'walk', text: 'Slobodno vrijeme.' },
          { icon: 'bus', text: 'Povratak u Rim i večernji izlazak.' },
          { icon: 'hotel', text: 'Noćenje.' },
        ],
      },
      {
        number: 5, date: '25.11.', dayName: 'SRIJEDA', title: 'Rim',
        activities: [
          { icon: 'info', text: 'Slobodan dan. Uz dogovor s grupom moguće organizovati dodatni izlet ili slično.' },
          { icon: 'hotel', text: 'Noćenje.' },
        ],
      },
      {
        number: 6, date: '26.11.', dayName: 'ČETVRTAK', title: 'Rim – Sarajevo',
        activities: [
          { icon: 'hotel', text: 'Check out iz smještaja.' },
          { icon: 'walk', text: 'Slobodno vrijeme do polaska na aerodrom.' },
          { time: '16:00h', icon: 'bus', text: 'Polazak na aerodrom prema dogovoru (cca).' },
          { time: '19:05h', icon: 'plane-up', text: 'Let iz Rima za Sarajevo.' },
          { time: '20:35h', icon: 'plane-down', text: 'Dolazak u Sarajevo.' },
        ],
      },
    ],
    notes: [
      'Plan je podložan promjeni uslijed subjektivnih i objektivnih okolnosti i agencija zadržava pravo promjene i izmjene.',
      'Plan je kreiran više za avanturiste nego za turiste.',
      'Plan nije za osobe koje su razmažene i koje nisu spremne za avanturu.',
      'Ovo putovanje je organizovano za stalne putnike na putovanjima Victorius travel agencije i napominjemo da kako organizujemo sebi i prijateljima, tako ćemo i ostalim putnicima.',
      'Za ovo putovanje važe opći uslovi putovanja agencije Victorius d.o.o.',
      'U toku cijelog putovanja angažovan je vodič koji će biti s nama tokom cijelog putovanja.',
    ],
    included: [
      'Povratna karta avio prevoza iz Sarajeva – Wizz Air',
      'Ruksak kao ručni prtljag',
      '5 noći u 1/2 ili 1/3 sobama',
      'Transfer aerodrom – smještaj – aerodrom',
      'Usluge agencije',
      'PDV',
    ],
    notIncluded: [
      'Obilazak Rima sa lokalnim vodičem',
      'Obilazak Vatikana i Vatikanskih muzeja sa lokalnim vodičem',
      'Moguće organizovati odlazak u Napulj vozom ili sl.',
      'Doplatu za kofer',
      'Turistička taxa: 4 eura po noći',
      'Individualne troškove ulaznica u muzeje i sl.',
      'Individualne troškove',
      'Bakšiš za vodiča (pratioca grupe) – 15,00–20,00 €',
      'PZO 16,00 KM (obavezno u grupi ili individualno na preporučenu osiguranu sumu od 30.000 eura)',
      'Fakultativno osiguranje u slučaju spriječenosti učešća na putovanju (80,00 KM)',
    ],
    installments: [
      { label: 'Prva rata i prijava', amount: '200,00 KM', deadline: 'do kraja oktobra' },
      { label: 'Druga rata', amount: 'ostatak', deadline: 'deset dana prije putovanja' },
    ],
    departures: [
      {
        id: 'novembar',
        label: 'Novembar 2026.',
        dates: '21.11. – 26.11.2026.',
        days: [
          {
            number: 1, date: '21.11.', dayName: 'SUBOTA', title: 'Sarajevo – Rim',
            activities: [
              { time: '15:00h', icon: 'bus', text: 'Okupljanje na sarajevskom aerodromu.' },
              { time: '17:10h', icon: 'plane-up', text: 'Polazak iz Sarajeva.' },
              { time: '18:35h', icon: 'plane-down', text: 'Dolazak u Rim.' },
              { icon: 'walk', text: 'Transfer do smještaja. Check in. Vrijeme za odmor.' },
              { icon: 'walk', text: 'U dogovoreno vrijeme sa vodičem upoznavanje grada. Slobodno vrijeme.' },
              { icon: 'hotel', text: 'Noćenje.' },
            ],
          },
          {
            number: 2, date: '22.11.', dayName: 'NEDJELJA', title: 'Rim',
            activities: [
              { icon: 'walk', text: 'Obilazak grada sa vodičem u dogovoreno vrijeme.' },
              { icon: 'walk', text: 'Slobodno vrijeme.' },
              { icon: 'hotel', text: 'Noćenje.' },
            ],
          },
          {
            number: 3, date: '23.11.', dayName: 'PONEDJELJAK', title: 'Rim – Vatikan – Rim',
            activities: [
              { icon: 'walk', text: 'Obilazak Vatikana uz vodiča.' },
              { icon: 'walk', text: 'Slobodno vrijeme.' },
              { icon: 'walk', text: 'Večernji izlazak u Rimu.' },
              { icon: 'hotel', text: 'Noćenje.' },
            ],
          },
          {
            number: 4, date: '24.11.', dayName: 'UTORAK', title: 'Rim – Napulj – Rim',
            activities: [
              { icon: 'bus', text: 'Fakultativni izlet u Napulj. Uz dogovor sa grupom obilazak grada.' },
              { icon: 'walk', text: 'Slobodno vrijeme.' },
              { icon: 'bus', text: 'Povratak u Rim i večernji izlazak.' },
              { icon: 'hotel', text: 'Noćenje.' },
            ],
          },
          {
            number: 5, date: '25.11.', dayName: 'SRIJEDA', title: 'Rim',
            activities: [
              { icon: 'info', text: 'Slobodan dan. Uz dogovor s grupom moguće organizovati dodatni izlet ili slično.' },
              { icon: 'hotel', text: 'Noćenje.' },
            ],
          },
          {
            number: 6, date: '26.11.', dayName: 'ČETVRTAK', title: 'Rim – Sarajevo',
            activities: [
              { icon: 'hotel', text: 'Check out iz smještaja.' },
              { icon: 'walk', text: 'Slobodno vrijeme do polaska na aerodrom.' },
              { time: '16:00h', icon: 'bus', text: 'Polazak na aerodrom prema dogovoru (cca).' },
              { time: '19:05h', icon: 'plane-up', text: 'Let iz Rima za Sarajevo.' },
              { time: '20:35h', icon: 'plane-down', text: 'Dolazak u Sarajevo.' },
            ],
          },
        ],
        installments: [
          { label: 'Prva rata i prijava', amount: '200,00 KM', deadline: 'do kraja oktobra' },
          { label: 'Druga rata', amount: 'ostatak', deadline: 'deset dana prije putovanja' },
        ],
        formUrl: 'https://docs.google.com/forms/d/1oAGaGuBM4eRWdM6WTVHUql_Jt46J7p3mu2nCmWwGQQs/viewform',
        pdfUrl: '/pdf/rim-novembar-2026.pdf',
        pdfLabel: 'Plan i program – Novembar (PDF)',
        climate: 'Rim u novembru ima blagu jesensku klimu. Temperature se najčešće kreću oko 10–18°C tokom dana, dok su noći hladnije. Vrijeme je promjenjivo, pa su mogući sunčani, ali i kišni dani — ponesite slojevitu odjeću, topliju jaknu, kišobran i udobnu obuću za hodanje.',
      },
      {
        id: 'decembar',
        label: 'Decembar 2026.',
        dates: '05.12. – 10.12.2026.',
        days: [
          {
            number: 1, date: '05.12.', dayName: 'SUBOTA', title: 'Sarajevo – Rim',
            activities: [
              { time: '15:00h', icon: 'bus', text: 'Okupljanje na sarajevskom aerodromu.' },
              { time: '17:10h', icon: 'plane-up', text: 'Polazak iz Sarajeva.' },
              { time: '18:35h', icon: 'plane-down', text: 'Dolazak u Rim.' },
              { icon: 'walk', text: 'Transfer do smještaja. Check in. Vrijeme za odmor.' },
              { icon: 'walk', text: 'U dogovoreno vrijeme sa vodičem upoznavanje grada. Slobodno vrijeme.' },
              { icon: 'hotel', text: 'Noćenje.' },
            ],
          },
          {
            number: 2, date: '06.12.', dayName: 'NEDJELJA', title: 'Rim',
            activities: [
              { icon: 'walk', text: 'Obilazak grada sa vodičem u dogovoreno vrijeme.' },
              { icon: 'walk', text: 'Slobodno vrijeme.' },
              { icon: 'hotel', text: 'Noćenje.' },
            ],
          },
          {
            number: 3, date: '07.12.', dayName: 'PONEDJELJAK', title: 'Rim – Vatikan – Rim',
            activities: [
              { icon: 'walk', text: 'Obilazak Vatikana uz vodiča.' },
              { icon: 'walk', text: 'Slobodno vrijeme.' },
              { icon: 'walk', text: 'Večernji izlazak u Rimu.' },
              { icon: 'hotel', text: 'Noćenje.' },
            ],
          },
          {
            number: 4, date: '08.12.', dayName: 'UTORAK', title: 'Rim – Napulj – Rim',
            activities: [
              { icon: 'bus', text: 'Fakultativni izlet u Napulj. Uz dogovor sa grupom obilazak grada.' },
              { icon: 'walk', text: 'Slobodno vrijeme.' },
              { icon: 'bus', text: 'Povratak u Rim i večernji izlazak.' },
              { icon: 'hotel', text: 'Noćenje.' },
            ],
          },
          {
            number: 5, date: '09.12.', dayName: 'SRIJEDA', title: 'Rim',
            activities: [
              { icon: 'info', text: 'Slobodan dan. Uz dogovor s grupom moguće organizovati dodatni izlet ili slično.' },
              { icon: 'hotel', text: 'Noćenje.' },
            ],
          },
          {
            number: 6, date: '10.12.', dayName: 'ČETVRTAK', title: 'Rim – Sarajevo',
            activities: [
              { icon: 'hotel', text: 'Check out iz smještaja.' },
              { icon: 'walk', text: 'Slobodno vrijeme do polaska na aerodrom.' },
              { time: '16:00h', icon: 'bus', text: 'Polazak na aerodrom prema dogovoru (cca).' },
              { time: '19:05h', icon: 'plane-up', text: 'Let iz Rima za Sarajevo.' },
              { time: '20:35h', icon: 'plane-down', text: 'Dolazak u Sarajevo.' },
            ],
          },
        ],
        installments: [
          { label: 'Prva rata i prijava', amount: '100,00 KM', deadline: 'do sredine oktobra' },
          { label: 'Druga rata', amount: '200,00 KM', deadline: 'do sredine novembra' },
          { label: 'Treća rata', amount: 'ostatak', deadline: 'deset dana prije putovanja' },
        ],
        formUrl: 'https://docs.google.com/forms/d/1AlV0QE01fcbs2cNNcfYnTq1g0FwG6q9hFS5ADLJJXi4/viewform',
        pdfUrl: '/pdf/rim-decembar-2026.pdf',
        pdfLabel: 'Plan i program – Decembar (PDF)',
        climate: 'Rim u decembru ima blagu, ali hladniju zimsku klimu. Temperature se najčešće kreću oko 6–14°C tokom dana, uz povremenu kišu. Ponesite topliju jaknu ili kaput, džemper, šal i udobnu obuću za hodanje.',
      },
    ],
    travelTips: [
      {
        title: 'Valuta i plaćanja',
        icon: '💶',
        text: 'Službena valuta je euro (€). Gotovo svuda možete plaćati karticama, naročito u restoranima, prodavnicama, hotelima i većim muzejima — obratite pažnju na moguće provizije izvan Eurozone. Napojnice nisu obavezne, ali se očekuje simbolična zahvalnica, npr. 5–10% u restoranu, zaokruživanje cijene u taksiju, ili 1–2 € za vodiča.',
      },
      {
        title: 'Hrana i zdravlje',
        icon: '🍝',
        text: 'Rimska kuhinja je jednostavna i zasnovana na svježim namirnicama: pasta carbonara, cacio e pepe, amatriciana, supplì i tanka hrskava pizza romana. Voda iz česme je sigurna za piće, a po gradu su brojne javne česme (nasoni) s besplatnom pitkom vodom. Apoteke (farmacia) prepoznajete po zelenom krstu.',
      },
      {
        title: 'Klima i odjeća',
        icon: '🧥',
        text: 'Pogledajte napomenu uz odabrani termin putovanja iznad — klima se razlikuje za novembar i decembar.',
      },
      {
        title: 'Sigurnost',
        icon: '🛡',
        text: 'Rim je uglavnom siguran grad, ali kao i u drugim velikim evropskim gradovima budite oprezni u gužvama. Najčešći problem su sitne krađe i džeparenje, posebno oko Koloseuma, Fontane di Trevi, Vatikana, stanice Termini i u javnom prevozu. Nosite torbu ispred sebe u gužvi, a pasoš i vrijednosti čuvajte na sigurnom (sef u hotelu).',
      },
      {
        title: 'Internet',
        icon: '📶',
        text: 'Savjetuje se uzimanje lokalne SIM kartice ili e-sima kako biste bili uvijek dostupni. Tip utičnica je isti kao kod nas, pa punjače ne morate mijenjati.',
      },
      {
        title: 'Prevoz',
        icon: '🚇',
        text: 'Gradski prevoz (autobusi, tramvaji, metro) dobro je razvijen i povoljan. Metro je najbrži za veće udaljenosti, a historijski centar — Koloseum, Panteon, Fontana di Trevi, Piazza Navona — najbolje je obilaziti pješice jer su znamenitosti relativno blizu jedna drugoj.',
      },
      {
        title: 'Suveniri i zabava',
        icon: '🎁',
        text: 'Miniature Koloseuma, proizvodi s motivima Vatikana, ručno izrađena keramika, kožni proizvodi, maslinovo ulje i tjestenina popularni su suveniri. Za zabavu izdvajaju se večernje šetnje historijskim centrom i noćni obilazak osvijetljenih znamenitosti.',
      },
    ],
    gallery: [
      { src: '/images/rim-gallery/kolosej.jpg', caption: 'Koloseum' },
      { src: '/images/rim-gallery/fontana-di-trevi.jpg', caption: 'Fontana di Trevi' },
      { src: '/images/rim-gallery/panteon.jpg', caption: 'Panteon' },
      { src: '/images/rim-gallery/vatikan.jpg', caption: 'Vatikan' },
    ],
    languagePhrases: [
      { phrase: 'Zdravo', translation: 'Ciao' },
      { phrase: 'Hvala', translation: 'Grazie' },
      { phrase: 'Da / Ne', translation: 'Sì / No' },
      { phrase: 'Molim', translation: 'Per favore' },
      { phrase: 'Izvinite', translation: 'Scusi' },
      { phrase: 'Dobro jutro', translation: 'Buongiorno' },
      { phrase: 'Dobro veče', translation: 'Buonasera' },
      { phrase: 'Doviđenja', translation: 'Arrivederci' },
      { phrase: 'Kako si?', translation: 'Come stai?' },
      { phrase: 'Gdje je…?', translation: 'Dov’è…?' },
      { phrase: 'Koliko košta?', translation: 'Quanto costa?' },
      { phrase: 'Prijatno', translation: 'Buon appetito' },
    ],
  },
};
