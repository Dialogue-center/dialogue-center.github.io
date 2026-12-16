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

  "team.portraitAlt": "Portrét: {name}",
  "team.readMore": "Čítať viac",
  "team.readLess": "Čítať menej",
  "team.section.director": "Riaditeľka",
  "team.section.board": "Členovia správnej rady",
  "team.section.expert": "Expertná podpora",
  "team.section.admin": "Admin podpora",
  "team.section.partners": "Partneri",
  "team.bio.barbora":
    "Poslaním Barbory Mandzi ako riaditeľky Dialogue Centra je vytvárať s tímom odborne a ľudskou tvárou stredový priestor, v ktorom sa dá viesť dialóg, pracovať s dilemami a hľadať riešenia aj tam, kde neexistujú jednoduché odpovede. Barborinou úlohou je tiež vytvárať priestor pre pôsobenie DC v Spojenom kráľovstve, kde v súčasnosti pôsobí aj ona sama. Je skúsená pedagogička, ktorá dlhodobo vyučuje slovenský jazyk, kultúru, literatúru a tradície v slovenských školách v Londýne a má zásluhu v udržiavaní slovenských koreňov v zahraničí. Stavia na práci „zdola“ a na kritickom myslení, ktoré je potrebné rozvíjať už u tých najmenších.",
  "team.bio.sona":
    "Zakladateľka Dialogue Centra, n. o., je idealistka a vizionárka. Už desať rokov sa venuje dizajnu a facilitácii dialógu a participatívnych procesov, z toho päť rokov v miestnej samospráve. Skúsenosť s polarizáciou a hierarchiou vo verejnej správe ju priviedla k depolarizácii a procesom demokratickej inovácie, ktorým sa dnes tiež odborne venuje. V Dialogue Centre vedie tímové rozhovory o strategickom smerovaní organizácie, tvorí projekty, rozvíja zručnosti tímu. V Londýne vyštudovala biznis psychológiu a v roku 2015 založila UK CEE Dialogue Centre, z ktorého v r. 2018 vzniklo Dialogue Centre na Slovensku. Pôsobila na Úrade splnomocnenca vlády SR pre rozvoj občianskej spoločnosti, na Mestskom úrade v Banskej Bystrici vedie Referát pre participáciu a inováciu v otvorenom spravovaní, kde sa v rámci iniciatívy OGP Local venuje demokratickým inováciám v meste.",
  "team.bio.antonia":
    "Tonka Jurečková s vášňou hľadá priestor na dialóg a možnosti spolupráce aj tam, kde sa názory rozchádzajú. Do organizácie prináša bohaté skúsenosti z medzinárodného prostredia a s nadväzovaním kontaktov. Na naše dialógové stretnutia vnáša ľudskosť, srdce a cit pre to, čo ľudí spája. Na Univerzite Mateja Bela v Banskej Bystrici vyštudovala prekladateľstvo a tlmočníctvo v kombinácii angličtina a nemčina a získala titul PhD. vo všeobecnej jazykovede. Počas štúdia absolvovala stáže vo Viedni, Bruseli a Mníchove. Pracovala ako koordinátorka akademických mobilít v organizácii SAIA, n. o., a ako vedúca Oddelenia medzinárodných vzťahov a zahraničného obchodu na Mestskom úrade v Banskej Bystrici. S nadšením prepája ľudí a inštitúcie naprieč hranicami, hľadá príležitosti na spoluprácu a premieňa prvé kontakty na dlhodobé partnerstvá. Verí, že technológie nám pomáhajú komunikovať rýchlejšie a že dôvera a pevné vzťahy rastú vďaka vytrvalosti, otvorenej osobnej komunikácii a snahe porozumieť partnerom aj kultúrnemu prostrediu, v ktorom pôsobia.",
  "team.bio.gabriel":
    "Ako vážený člen správnej rady a „elder“ odovzdáva tímu DC svoje skúsenosti, poskytuje mu rady a prispieva analytickým a strategickým pohľadom. Vyštudoval filozofiu na Filozofickej fakulte Univerzity Komenského v Bratislave a čoskoro sa profesijne preorientoval na programovanie a analytiku. Po roku 1989 založil softvérovú firmu, ktorú viedol približne 25 rokov až do odchodu do dôchodku. Projekty firmy formoval jeho záujem o výskum a spoločenské vedy. Venuje sa samozrejme tiež rodine, ski-alpinizmu, literatúre, filozofii a tai-chi.",
  "team.bio.michaelaSladkayova":
    "Michaela prináša do organizácie vedecký pohľad a dáta, o ktoré sa tím môže pri svojej práci oprieť. Pochádza z Nitrianskych Sučian a počas vysokoškolského štúdia sa usadila v Banskej Bystrici. Od mladosti sa zapájala do komunitného života, čo ju priviedlo k štúdiu andragogiky na Pedagogickej fakulte Univerzity Mateja Bela, kde absolvovala všetky tri stupne štúdia. Popri štúdiu sa venovala dobrovoľníctvu a pôsobila v Univerzitnom pastoračnom centre. V súčasnosti pôsobí ako odborná asistentka v oblasti andragogiky. Vo výučbe sa zameriava na občianske a záujmové vzdelávanie dospelých.",
  "team.bio.michaelaHulukova":
    "V Dialogue Centre sa venuje expertnej podpore v oblasti depolarizácie. Pochádza z Banskej Bystrice, titul magister práv získala na Univerzite Komenského v Bratislave. Po ukončení magisterského štúdia absolvovala 9-mesačnú stáž v Českej Ženskej Lobby v Prahe, kde pôsobila ako asistentka projektovej manažérky projektu Hájíme práva žen v ČR, ktorá započala jej prácu v neziskovom sektore.",
  "team.bio.tomas":
    "Junior koordinátor podujatí a workshopov. Dbá na to, aby každé podujatie bolo v súlade s hodnotami organizácie. Vyštudovaný psychológ, zameriava sa najmä na spoločenské a ľudskoprávne témy.",
  "team.bio.lucia":
    "Pochádza z Košíc, no svoje technologické vzdelanie získala najprv v Brne a až neskôr aj v Košiciach. Najprv vyštudovala bioinformatiku na Masarykovej univerzite, neskôr pokračovala magisterským štúdiom umelej inteligencie a strojového učenia na Technickej univerzite v Košiciach, kde získala titul Ing. V našom tíme zastrešuje obsah a sociálne siete, no zároveň je našou technickou oporou. Neustále vylepšuje náš web, pridáva nové funkcie a promptne rieši všetky technické výzvy.",
  "team.bio.bart":
    "Bart Brandsma je holandský filozof, lektor a konzultant, ktorý sa venuje dynamike polarizácie. Je autorom (de)polarizačného konceptu, ktorý prvýkrát predstavil v roku 2016 v knihe Polarisation: Understanding the Dynamics of Us Versus Them (Polarizácia: Ako porozumieť dynamike „my verzus oni“). Tím Dialogue Centra absolvuje školenia a mentoring priamo pod jeho vedením. Ako partnerský lektorský tím prináša Brandsmov prístup k práci s polarizáciou do strednej a východnej Európy.",
  "team.link.bartWork": "Viac o jeho práci na stránke Inside Polarisation",
  "team.link.bartDc": "Viac o spolupráci Barta s tímom Dialogue Centra",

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
  "team.section.director": "Director",
  "team.section.board": "Board members",
  "team.section.expert": "Expert support",
  "team.section.admin": "Admin support",
  "team.section.partners": "Partners",
  "team.bio.barbora":
    "As director of Dialogue Centre, Barbora Mandzi's mission is to work with the team to create a middle ground – professional and with a human face – where dialogue can take place, dilemmas can be worked through and solutions can be sought even where there are no simple answers. Barbora is also responsible for building Dialogue Centre's presence in the United Kingdom, where she herself is currently based. She is an experienced educator who has long taught Slovak language, culture, literature and traditions at Slovak schools in London, helping to keep Slovak roots alive abroad. She believes in grassroots work and in critical thinking, which needs to be nurtured from the very youngest age.",
  "team.bio.sona":
    "The founder of Dialogue Centre is an idealist and a visionary. For ten years she has been designing and facilitating dialogue and participatory processes, five of them in local government. Her experience of polarisation and hierarchy in public administration led her to depolarisation and democratic innovation, which she now also works on professionally. At Dialogue Centre she leads the team's conversations about the organisation's strategic direction, develops projects and builds the team's skills. She studied business psychology in London and in 2015 founded the UK CEE Dialogue Centre, which gave rise to Dialogue Centre in Slovakia in 2018. She worked at the Office of the Plenipotentiary of the Slovak Government for the Development of Civil Society, and at the Banská Bystrica City Office she heads the Unit for Participation and Innovation in Open Governance, where she works on democratic innovation in the city as part of the OGP Local initiative.",
  "team.bio.antonia":
    "Tonka Jurečková is passionate about finding room for dialogue and opportunities for cooperation, even where opinions differ. She brings to the organisation extensive international experience and a talent for building contacts, and to our dialogue meetings she brings humanity, heart and a feel for what connects people. At Matej Bel University in Banská Bystrica she studied translation and interpreting in English and German and earned a PhD in general linguistics. During her studies she completed internships in Vienna, Brussels and Munich. She worked as an academic mobility coordinator at SAIA, n. o., and as head of the Department of International Relations and Foreign Trade at the Banská Bystrica City Office. She enjoys connecting people and institutions across borders, seeking out opportunities for cooperation and turning first contacts into long-term partnerships. She believes that technology helps us communicate faster, and that trust and strong relationships grow through perseverance, open personal communication and an effort to understand partners and the cultural environment they work in.",
  "team.bio.gabriel":
    "As a valued board member and “elder”, he passes his experience on to the DC team, offers advice and contributes an analytical and strategic perspective. He studied philosophy at the Faculty of Arts of Comenius University in Bratislava and soon changed careers to programming and analytics. After 1989 he founded a software company, which he ran for about 25 years until his retirement. The company's projects were shaped by his interest in research and the social sciences. Naturally, he also devotes his time to his family, ski touring, literature, philosophy and tai chi.",
  "team.bio.michaelaSladkayova":
    "Michaela brings a scientific perspective and data to the organisation, which the team can rely on in its work. She comes from Nitrianske Sučany and settled in Banská Bystrica during her university studies. From a young age she was involved in community life, which led her to study andragogy at the Faculty of Education of Matej Bel University, where she completed all three levels of study. Alongside her studies she volunteered and worked at the University Pastoral Centre. She currently works as an assistant professor of andragogy, and her teaching focuses on civic and leisure education for adults.",
  "team.bio.michaelaHulukova":
    "At Dialogue Centre she provides expert support in depolarisation. She comes from Banská Bystrica and earned her law degree at Comenius University in Bratislava. After her master's studies she completed a 9-month internship at the Czech Women's Lobby in Prague, working as an assistant project manager on the project “Defending Women's Rights in the Czech Republic”, which started her career in the non-profit sector.",
  "team.bio.tomas":
    "Junior coordinator of events and workshops. He makes sure every event is in line with the organisation's values. A psychologist by training, he focuses mainly on social and human-rights topics.",
  "team.bio.lucia":
    "She comes from Košice and gained her technical education first in Brno and later in Košice. She studied bioinformatics at Masaryk University and then completed a master's degree in artificial intelligence and machine learning at the Technical University of Košice. In our team she looks after content and social media and is also our technical backbone – she keeps improving our website, adds new features and promptly solves every technical challenge.",
  "team.bio.bart":
    "Bart Brandsma is a Dutch philosopher, trainer and consultant who works on the dynamics of polarisation. He is the author of the (de)polarisation model, which he first presented in 2016 in his book Polarisation: Understanding the Dynamics of Us Versus Them. The Dialogue Centre team receives training and mentoring directly under his guidance and, as a partner training team, brings Brandsma's approach to working with polarisation to Central and Eastern Europe.",
  "team.link.bartWork": "More about his work on the Inside Polarisation website",
  "team.link.bartDc": "More about Bart's work with the Dialogue Centre team",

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
