export const languages = {
  sk: "SK",
  en: "EN",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "sk";

/**
 * Strings shared by components and page views. Slovak is the source of
 * truth; the English dictionary must provide every key (enforced by the type).
 */
const sk = {
  "nav.home": "Domov",
  "nav.events": "Udalosti",
  "nav.projects": "Naše riešenia",
  "nav.courses": "Kurzy",
  "nav.podcasts": "Podcasty",
  "nav.team": "Náš tím",
  "nav.about": "O nás",
  "nav.contact": "Kontakt",
  "nav.contactButton": "Kontaktujte nás",
  "nav.openMenu": "Otvoriť hlavné menu",
  "nav.language": "Jazyk",

  "footer.contactHeading": "Kontaktujte nás",
  "footer.emailLabel": "Napíšte nám na",
  "footer.phoneLabel": "Zavolajte nám na",
  "footer.socialHeading": "Spojte sa s nami",
  "footer.facebook": "Sledujte nás na Facebooku",
  "footer.addressLabel": "Nájdete nás v",
  "footer.address": "Banská Bystrica, Slovensko",
  "footer.copyright": "Autorské práva © 2024",
  "footer.phoneCopied": "Telefónne číslo skopírované!",

  "home.aboutTitle": "O nás",
  "home.aboutText":
    "Dialogue Centre je nezisková organizácia. Našou víziou je prispieť k rozvoju kultúry dialógu medzi ľuďmi naprieč občianskou spoločnosťou, komunitami a verejnou sférou. Prostredníctvom facilitácie kolektívnej inteligencie, budovania kapacít v participatívnom líderstve a depolarizácii podporujeme spoluprácu, hľadanie múdrych riešení pre výzvy dneška a kvalitné medziľudské vzťahy.",
  "home.aboutImageAlt": "About Us Image",
  "home.heroAlt": "Large colorful text ",

  "news.heading": "Novinky",
  "news.podcastCoverAlt": "Obálka podcastu",
  "news.podcastTitle": "Nový podcast: Agenti Koexistencie – Epizóda 1",
  "news.podcastText":
    "Rozhovor s holandským filozofom Bartom Brandsmom o tom ako porozumieť polarizácii",
  "news.play": "Prehrať →",
  "news.podcastDate": "5. augusta 2025",

  "stats.workshops": "vzdelávacích workshopov",
  "stats.dialogues": "verejných dialógov",
  "stats.meetings": "participatívnych stretnutí",
  "stats.participants": "účastníkov",

  "carousel.more": "Zistite viac",
  "carousel.workshops.title": "Workshopy na prácu s polarizáciou",
  "carousel.workshops.text":
    "Zrealizovali sme workshopy v Banskej Bystrici s cieľom znížiť polarizáciu a podporiť konštruktívny dialóg.Workshopy vnímame ako viac než len vzdelávacie podujatia – sú cestou k posilneniu spolupráce a vzájomnému porozumeniu.",
  "carousel.workshops.alt": "workshopy",
  "carousel.dialogues.title": " Verejné dialógy",
  "carousel.dialogues.text":
    "Realizujeme Verejné dialógy– jedinečný formát, kde sa ľudia stretávajú, aby otvorene hovorili o aktuálnych spoločenských témach.",
  "carousel.dialogues.alt": "Verejne dialogy",
  "carousel.agents.title": "Agenti koexistencie",
  "carousel.agents.text":
    "Podporujeme inovatívne prístupy k verejnej správe a inkluzívnej tvorbe politík prostredníctvom medzinárodnej siete Agenti Koexistencie",
  "carousel.agents.alt": "Agenti koexistencie",
  "carousel.green.title": "Zelené sídliská",
  "carousel.green.text":
    "Zastrešovali sme participatívny proces pre mesto Banská Bystrica do novembra 2021, organizovali verejné diskusie a prieskumy s obyvateľmi, ktoré slúžili ako podklad pre návrhy architektov a plánovanie verejných priestorov.",
  "carousel.green.alt": "Zelené sídliská",

  "events.heading": "Nadchádzajúce podujatia",
  "events.none": "Zatiaľ nie sú naplánované žiadne podujatia. Sledujte nás pre viac informácií už čoskoro.",
  "events.archivePrefix": "Medzitým si môžete pozrieť",
  "events.archiveLink": "archív zrealizovaných podujatí",
  "events.facebook": "Facebook link",
  "events.register": "Registrovať sa",
  "events.today": "Dnes",
  "events.tomorrow": "Zajtra",
  "events.inDaysFew": "o {n} dni",
  "events.inDaysMany": "o {n} dní",
  "events.gallery": "Galéria",

  "projects.more": "Viac",
  "projects.education": "Vzdelávanie a tréningy",
  "projects.innovation": "Podpora demokratických inovácií",
  "projects.participation": "Participácia a facilitácia",
  "projects.workshops.name": "Workshopy “Ako strategicky pracovať s polarizáciou”",
  "projects.workshops.text": "Organizujeme workshopy zamerané na strategickú aj praktickú prácu s polarizáciou",
  "projects.dialogues.name": "Verejné dialógy",
  "projects.dialogues.text":
    "Organizujeme verejné dialógy - cvičisko pre demokratické zručnosti na aktuálne spoločenské témy",
  "projects.leaders.name": "Kurikulum tréningu „Participatívne líderky“",
  "projects.leaders.text":
    "Projekt Participatívne líderky priniesol návrh kurikula tréningu na rozvoj ženského participatívneho líderstva",
  "projects.ogp.name": "Iniciatíva Partnerstva pre Otvorené vládnutie na miestnej úrovni v Banskej Bystrici",
  "projects.ogp.text":
    "Spolupráca s Mestom Banská Bystrica pri zavádzaní demokratickej inovácie v oblasti otvoreného a participatívneho spravovania v prostredí samospráv ",
  "projects.agents.name": "Agenti koexistencie",
  "projects.agents.text": `Posilňovanie demokratickej inovácie zameranej na rozvoj otvoreného a participatívneho
      spravovania v prostredí samospráv.`,
  "projects.park.name": "Participatívny proces k projektu revitalizácie mestského parku",
  "projects.park.text": "Zabezpečenie komplexného participatívneho procesu k projektu revitalizácie mestského parku",
  "projects.green.name": "Participatívny proces k projektu revitalizácie sídliskových priestranstiev",
  "projects.green.text":
    "Zabezpečenie komplexného participatívneho procesu k projektu revitalizácie Zelených sídlisk",

  "team.portraitAlt": "Portrait of {name}",
  "team.readMore": "Read more",
  "team.readLess": "Read less",
  "team.collaborators": "Spolupracujeme s:",
  "team.bio.miska":
    "Pochádza z Banskej Bystrice, no titul magister práv získala na Univerzite Komenského v Bratislave. Po ukončení Magisterského štúdia absolvovala 9-mesačnú stáž v Českej Ženskej Lobby v Prahe, kde pôsobila ako asistentka projektovej manažérky projektu Hájíme práva žen v ČR, ktorá započala jej prácu v neziskovom sektore. V Dialogue centre pôsobí ako riaditeľka od roku 2022.",
  "team.bio.miska2":
    "Michaela Beran Sladkayová pochádza z Nitrianskych Sučian, no počas vysokoškolského štúdia sa usadila v Banskej Bystrici. Od mlada sa zapájala do komunitného života, čo ju priviedlo k štúdiu andragogiky na Pedagogickej fakulte UMB, kde absolvovala všetky tri stupne štúdia. Počas školy sa venovala dobrovoľníctvu a pôsobila v Univerzitnom pastoračnom centre.",
  "team.bio.gabriel":
    "Vyštudoval filozofiu na Filozofickej fakulte UK v Bratislave, no čoskoro sa preorientoval na prácu programátora a analytika. Po roku 1989 založil softvérovú firmu, ktorú viedol približne 25 rokov až do odchodu do dôchodku. Projekty firmy formoval jeho záujem o výskum a spoločenské vedy. Dnes sa venuje rodine, ski-alpinizmu, literatúre, filozofii a tai-chi.",
  "team.bio.tomas":
    "Junior koordinátor podujatí a workshopov. Dbá na to, aby každé podujatie bolo v súlade s hodnotami organizácie. Vyštudovaný psychológ,  zameriava sa najmä na spoločenské a ľudskoprávne témy.",
  "team.bio.lucka":
    "Pochádza z Košíc, no svoje technologické vzdelanie získala najprv v Brne a až neskôr aj v Košiciach. Najprv vyštudovala bioinformatiku na Masarykovej univerzite, neskôr pokračovala magisterským štúdiom umelej inteligencie a strojového učenia na Technickej univerzite v Košiciach kde získala titul Ing. V našom tíme zastrešuje obsah a sociálne siete, no zároveň je našou technickou oporou. Neustále vylepšuje náš web, pridáva nové funkcie a promptne rieši všetky technické výzvy.",
  "team.bio.sonicka":
    "Soňa, s vášňou pre kultúru dialógu a otvorenú správu vecí verejných, vedie na Mestskom úrade v Banskej Bystrici Oddelenie participácie a inovácií v otvorenom vládnutí. Svoje úsilie vkladá do iniciatívy OGP Local, kde podporuje transparentnosť a partnerstvo. Ako zakladateľka organizácie Dialogue Centre a expertka na demokratické inovácie prináša do otvoreného vládnutia svieže pohľady ako aj svoje vedomosti z psychológie podnikania, ktorú vyštudovala v Londýne.",

  "contact.heading": "Neváhajte sa nám ozvať",
  "contact.subheading": "Sme tu pre vás",
  "contact.country": "Slovakia",
  "contact.companyId": "IČO",

  "courses.heading": "Kurzy",

  "podcasts.heading": "Podcasty",
  "podcasts.coverAlt": "Obálka podcastu {title}",
  "podcasts.moreAboutTopic": "More about the topic →",
  "podcasts.audioUnsupported": "Váš prehliadač nepodporuje prehrávanie zvuku.",
};

export type UIKey = keyof typeof sk;

const en: Record<UIKey, string> = {
  "nav.home": "Home",
  "nav.events": "Events",
  "nav.projects": "Our work",
  "nav.courses": "Courses",
  "nav.podcasts": "Podcasts",
  "nav.team": "Our team",
  "nav.about": "About us",
  "nav.contact": "Contact",
  "nav.contactButton": "Contact us",
  "nav.openMenu": "Open main menu",
  "nav.language": "Language",

  "footer.contactHeading": "Contact us",
  "footer.emailLabel": "Write to us at",
  "footer.phoneLabel": "Call us at",
  "footer.socialHeading": "Connect with us",
  "footer.facebook": "Follow us on Facebook",
  "footer.addressLabel": "You can find us in",
  "footer.address": "Banská Bystrica, Slovakia",
  "footer.copyright": "Copyright © 2024",
  "footer.phoneCopied": "Phone number copied!",

  "home.aboutTitle": "About us",
  "home.aboutText":
    "Dialogue Centre is a non-profit organisation. Our vision is to contribute to a culture of dialogue between people across civil society, communities and the public sphere. By facilitating collective intelligence, building capacity in participatory leadership and working on depolarisation, we support cooperation, the search for wise solutions to today's challenges, and good relationships between people.",
  "home.aboutImageAlt": "About Us Image",
  "home.heroAlt": "Large colorful text ",

  "news.heading": "News",
  "news.podcastCoverAlt": "Podcast cover",
  "news.podcastTitle": "New podcast: Agents of Coexistence – Episode 1",
  "news.podcastText":
    "A conversation with Dutch philosopher Bart Brandsma about how to understand polarisation",
  "news.play": "Listen →",
  "news.podcastDate": "5 August 2025",

  "stats.workshops": "educational workshops",
  "stats.dialogues": "public dialogues",
  "stats.meetings": "participatory meetings",
  "stats.participants": "participants",

  "carousel.more": "Learn more",
  "carousel.workshops.title": "Workshops on working with polarisation",
  "carousel.workshops.text":
    "We ran workshops in Banská Bystrica to reduce polarisation and support constructive dialogue. We see them as more than educational events – they are a path to stronger cooperation and mutual understanding.",
  "carousel.workshops.alt": "workshops",
  "carousel.dialogues.title": "Public dialogues",
  "carousel.dialogues.text":
    "We run Public Dialogues – a unique format where people meet to talk openly about current social issues.",
  "carousel.dialogues.alt": "Public dialogues",
  "carousel.agents.title": "Agents of Coexistence",
  "carousel.agents.text":
    "We support innovative approaches to public administration and inclusive policy-making through the international Agents of Coexistence network",
  "carousel.agents.alt": "Agents of Coexistence",
  "carousel.green.title": "Green Neighbourhoods",
  "carousel.green.text":
    "Until November 2021 we led the participatory process for the city of Banská Bystrica, organising public discussions and resident surveys that informed the architects' designs and the planning of public spaces.",
  "carousel.green.alt": "Green Neighbourhoods",

  "events.heading": "Upcoming events",
  "events.none": "There are no events planned yet. Follow us for more information soon.",
  "events.archivePrefix": "In the meantime, you can browse the",
  "events.archiveLink": "archive of past events",
  "events.facebook": "Facebook link",
  "events.register": "Register",
  "events.today": "Today",
  "events.tomorrow": "Tomorrow",
  "events.inDaysFew": "in {n} days",
  "events.inDaysMany": "in {n} days",
  "events.gallery": "Gallery",

  "projects.more": "More",
  "projects.education": "Education and training",
  "projects.innovation": "Supporting democratic innovation",
  "projects.participation": "Participation and facilitation",
  "projects.workshops.name": "Workshops “How to Work Strategically with Polarisation”",
  "projects.workshops.text": "We organise workshops focused on strategic and practical work with polarisation",
  "projects.dialogues.name": "Public dialogues",
  "projects.dialogues.text":
    "We organise public dialogues – a training ground for democratic skills on current social topics",
  "projects.leaders.name": "“Participatory Women Leaders” training curriculum",
  "projects.leaders.text":
    "The Participatory Women Leaders project produced a draft training curriculum for developing women's participatory leadership",
  "projects.ogp.name": "Open Government Partnership Local Initiative in Banská Bystrica",
  "projects.ogp.text":
    "Cooperation with the City of Banská Bystrica on introducing democratic innovation in open and participatory local governance",
  "projects.agents.name": "Agents of Coexistence",
  "projects.agents.text":
    "Strengthening democratic innovation aimed at developing open and participatory local governance.",
  "projects.park.name": "Participatory process for the city park revitalisation",
  "projects.park.text": "Delivering a comprehensive participatory process for the city park revitalisation project",
  "projects.green.name": "Participatory process for revitalising housing-estate spaces",
  "projects.green.text":
    "Delivering a comprehensive participatory process for the Green Neighbourhoods revitalisation project",

  "team.portraitAlt": "Portrait of {name}",
  "team.readMore": "Read more",
  "team.readLess": "Read less",
  "team.collaborators": "We work with:",
  "team.bio.miska":
    "She comes from Banská Bystrica and earned her law degree at Comenius University in Bratislava. After her master's studies she completed a 9-month internship at the Czech Women's Lobby in Prague, working as an assistant project manager on the project “Defending Women's Rights in the Czech Republic”, which started her career in the non-profit sector. She has been the director of Dialogue Centre since 2022.",
  "team.bio.miska2":
    "Michaela Beran Sladkayová comes from Nitrianske Sučany but settled in Banská Bystrica during her university studies. From a young age she was involved in community life, which led her to study andragogy at the Faculty of Education of Matej Bel University, where she completed all three degrees. During her studies she volunteered and worked at the University Pastoral Centre.",
  "team.bio.gabriel":
    "He studied philosophy at the Faculty of Arts of Comenius University in Bratislava but soon moved on to work as a programmer and analyst. After 1989 he founded a software company, which he ran for about 25 years until his retirement. The company's projects were shaped by his interest in research and the social sciences. Today he devotes his time to his family, ski touring, literature, philosophy and tai chi.",
  "team.bio.tomas":
    "Junior coordinator of events and workshops. He makes sure every event is in line with the organisation's values. A psychologist by training, he focuses mainly on social and human-rights topics.",
  "team.bio.lucka":
    "She comes from Košice and gained her technical education first in Brno and later in Košice. She studied bioinformatics at Masaryk University and then completed a master's degree in artificial intelligence and machine learning at the Technical University of Košice. In our team she looks after content and social media and is also our technical backbone – she keeps improving our website, adds new features and promptly solves every technical challenge.",
  "team.bio.sonicka":
    "Soňa, who is passionate about a culture of dialogue and open governance, heads the Department of Participation and Innovation in Open Government at the Banská Bystrica City Office. She puts her energy into the OGP Local initiative, promoting transparency and partnership. As the founder of Dialogue Centre and an expert in democratic innovation, she brings fresh perspectives to open government, along with her knowledge of business psychology, which she studied in London.",

  "contact.heading": "Don't hesitate to get in touch",
  "contact.subheading": "We are here for you",
  "contact.country": "Slovakia",
  "contact.companyId": "Company ID",

  "courses.heading": "Courses",

  "podcasts.heading": "Podcasts",
  "podcasts.coverAlt": "Podcast cover {title}",
  "podcasts.moreAboutTopic": "More about the topic →",
  "podcasts.audioUnsupported": "Your browser does not support audio playback.",
};

export const ui: Record<Lang, Record<UIKey, string>> = { sk, en };
