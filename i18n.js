// Translations. Ukrainian text lives in index.html; keys missing from `uk`
// fall back to that original markup. PL and EN must cover every key.
window.I18N = (() => {
  const TG = '<a href="https://www.instagram.com/denis.neprokin/" target="_blank" rel="noopener">';

  const dict = {
    uk: {
      'xmas.heroCta': 'Чекаємо 27 грудня о 17:00', 'xmas.cdLabel': 'До Різдвяного вечора',
      'meta.title': 'New Hope Church Bielsko-Biała — Християнська церква «Нова Надія»',
      'meta.desc': 'Українська християнська церква New Hope у Бельсько-Бялій. Недільне служіння щонеділі о 10:00, молитва в середу о 17:00, домашні групи в п’ятницю о 18:00. ul. Michała Grażyńskiego 20.',
      'ui.toLight': 'Світла тема', 'ui.toDark': 'Темна тема',
      'lb.open': 'Відкрити галерею', 'cafe.title': "Кав'ярня", 'cafe.loading': 'Відкриваємо оплату…', 'cafe.err': 'Не вдалося відкрити оплату. Спробуйте ще раз або оплатіть на місці.',
      'cap.kidsFest': 'Дитяче свято в церкві', 'cap.allFamily': "Уся церковна сім'я разом",
      'cap.youthTrip': 'Молодь у поїздці', 'cap.youthNight': 'Молодіжний вечір', 'cap.youthNature': 'Молодь на природі',
      'cap.youthXmas': 'Різдвяна зустріч', 'cap.table': 'Спілкування за столом',
      'cap.wCross': 'Поклоніння біля хреста', 'cap.wTeam': 'Команда прославлення', 'cap.wNight': 'Вечір поклоніння',
      'cap.musicians': 'Музиканти', 'cap.praise': 'Прославлення', 'cap.hall': 'Зал церкви', 'cap.media': 'Медіа-команда за пультом',
      'cap.churchFamily': "Церковна сім'я", 'cap.celebrate': 'Святкування разом', 'cap.service': 'Недільне служіння',
      'cap.joy': 'Радість зустрічі', 'cap.word': 'Слово на служінні',
      'cap.coffee': 'Кава після служіння',
      'cap.homeGroup': 'Домашня група за спільною вечерею',
      'give.copied': 'Скопійовано',
    },

    pl: {
      'meta.title': 'New Hope Church Bielsko-Biała — ukraiński kościół chrześcijański',
      'meta.desc': 'Ukraiński kościół chrześcijański New Hope w Bielsku-Białej. Nabożeństwo w każdą niedzielę o 10:00, ul. Michała Grażyńskiego 20. Uwielbienie, młodzież, szkółka niedzielna, wieczory rodzinne.',
      'ui.toLight': 'Jasny motyw', 'ui.toDark': 'Ciemny motyw',
      'nav.home': 'New Hope Church — na górę', 'nav.menu': 'Menu',
      'nav.about': 'Kim jesteśmy', 'nav.sunday': 'Niedziela', 'nav.ministries': 'Służby', 'nav.cafe': 'Kawiarnia',
      'nav.life': 'Życie kościoła', 'nav.give': 'Wesprzyj', 'nav.donate': 'Darowizna', 'nav.cta': 'Przyjdź w niedzielę',
      'hero.kicker': 'Kościół chrześcijański · Bielsko-Biała',
      'hero.l1': 'Nowa', 'hero.l2': 'nadzieja', 'hero.l3': 'dla każdego',
      'hero.lead': 'Jesteśmy tak różni, ale Bóg nas połączył. Różne charaktery, historie i talenty — jedno serce.',
      'hero.cta': 'Czekamy w niedzielę o 10:00', 'hero.tg': 'Grupa na Telegramie',
      'cd.label': 'Do niedzielnego nabożeństwa', 'cd.d': 'dni', 'cd.h': 'godz', 'cd.m': 'min', 'cd.s': 'sek',
      'cd.live': '● Nabożeństwo trwa — wejdź!',
      'strip.label': 'Zdjęcia z życia kościoła',
      'about.kicker': '01 — Kim jesteśmy',
      'about.quote': 'Kościół to nie tylko miejsce, do którego przychodzi się w niedzielę. <em>To rodzina. To dom.</em> Miejsce, gdzie razem szukamy Boga i oddajemy Mu chwałę.',
      'about.p1': 'New Hope to ukraiński kościół chrześcijański w sercu Bielska-Białej. Przychodzą tu ci, którzy od dawna są z Bogiem, i ci, którzy stawiają pierwszy krok. Bez dress code’u i bez ceremonii — z żywym uwielbieniem i szczerym słowem.',
      'about.p2': `Pastorem kościoła jest ${TG}Denys Neprokin</a>. Wierzymy, że w Bożej rodzinie jest miejsce dla każdego: dla dzieci i rodziców, dla młodzieży i starszych, dla tych, którzy dopiero przyjechali do Polski i szukają swoich.`,
      'sunday.kicker': '02 — Niedziela', 'sunday.h2': 'Co czeka na ciebie <em>w niedzielę</em>',
      'step1.h': 'Powitanie', 'step1.p': 'Przywitamy cię przy wejściu i pomożemy się odnaleźć.',
      'step2.h': 'Uwielbienie', 'step2.p': 'Muzyka na żywo i wspólny śpiew — współczesne pieśni, szczere serce.',
      'step3.h': 'Słowo', 'step3.p': 'Kazanie z Biblii — zrozumiale, o prawdziwym życiu.',
      'step4.h': 'Wspólnota', 'step4.p': 'Po nabożeństwie jest czas na rozmowy. Łatwo tu znaleźć przyjaciół.',
      'min.kicker': '03 — Służby', 'min.h2': 'Miejsce <em>dla każdego</em>',
      'kids.h': 'Szkółka niedzielna', 'kids.p': 'Gdy dorośli są na nabożeństwie, dzieci poznają Biblię przez historie, zabawy i twórczość.',
      'youth.h': 'Youth', 'youth.p': 'Spotkania młodzieżowe, wyjazdy i obozy. Wiara, przyjaźń i przygoda.',
      'worship.h': 'Worship', 'worship.p': 'Zespół uwielbienia, który prowadzi kościół w uwielbieniu. Śpiewasz albo grasz? Dołącz.',
      'family.h': 'Wieczory rodzinne', 'family.p': 'Ciepłe spotkania dla małżeństw i rodzin: rozmowy, modlitwa, wsparcie.',
      'week.title': 'W ciągu tygodnia', 'week.sun': 'Niedziela', 'week.sunE': 'Nabożeństwo niedzielne', 'week.wed': 'Środa', 'week.wedE': 'Modlitwa', 'week.fri': 'Piątek', 'week.friE': 'Grupy domowe',
      // Christmas 2026 banner
      'xmas.kicker': 'Boże Narodzenie', 'xmas.h2': 'Wieczór <em>bożonarodzeniowy</em>',
      'xmas.when': 'grudnia<small>niedziela, 17:00</small>',
      'xmas.lead': 'Zapraszamy na wieczór bożonarodzeniowy. Przyjdź z rodziną i przyjaciółmi. <b>Rejestracja obowiązkowa, liczba miejsc ograniczona.</b>',
      'xmas.verse': '«Narodził się wam Zbawiciel, którym jest Chrystus Pan»<small>Łukasza 2:11</small>',
      'xmas.note': '<b>27 grudnia</b> nie będzie porannego nabożeństwa. Czekamy na ciebie o <b>17:00</b> na <a href="rizdvo/">wieczorze bożonarodzeniowym</a>.',
      'xmas.heroCta': 'Czekamy 27 grudnia o 17:00', 'xmas.cdLabel': 'Do wieczoru bożonarodzeniowego',
      'xmas.cta': 'Zarejestruj się', 'xmas.regT': 'Wieczór bożonarodzeniowy', 'xmas.regD': '27 grudnia o 17:00', 'xmas.way': 'Jak do nas trafić',
      // children's party 09.01.2027 (the organisers call it "Gwiazdkowa niespodzianka" in Polish); the form itself is only in Ukrainian
      'xkids.kick': 'Dla dzieci w wieku 3–12 lat', 'xkids.h2': 'Gwiazdkowa <em>niespodzianka</em>', 'xkids.month': 'stycznia', 'xkids.day': 'sobota',
      'xkids.lead': 'Nowi przyjaciele, radosna zabawa i prawdziwy dar Bożego Narodzenia. A dla rodziców — spotkanie grupowe z psychologiem i coachem rodzinnym.',
      'xkids.must': 'Rejestracja obowiązkowa: prezent otrzyma tylko zarejestrowane dziecko. Formularz jest po ukraińsku.',
      'xkids.cta': 'Zarejestruj dziecko', 'xkids.way': 'Jak do nas trafić', 'xkids.alt': 'Dzieci przy szopce układają ze śnieżek kod QR do rejestracji',
      'xkids.regT': 'Gwiazdkowa niespodzianka', 'xkids.regD': '9 stycznia, 15:00', 'xkids.regGo': 'Zarejestruj',
      'give.kicker': '07 — Darowizna', 'give.h2': 'Wesprzyj <em>kościół</em>',
      'give.p': 'Jeśli chcesz wesprzeć służbę New Hope, darowiznę możesz przekazać online — kartą, Apple Pay lub Google Pay, jednorazowo lub co miesiąc — a także przelewem bankowym. Dziękujemy za każdą wpłatę — pomaga kościołowi służyć ludziom w Bielsku-Białej i nie tylko.',
      'give.verse': '«Radosnego dawcę miłuje Bóg»<small>2 Koryntian 9:7</small>',
      'give.recipient': 'Odbiorca', 'give.account': 'Numer konta (Polska)', 'give.iban': 'IBAN', 'give.swift': 'SWIFT / BIC',
      'give.blik': 'BLIK na numer telefonu', 'give.title': 'Tytuł przelewu', 'give.copy': 'Kopiuj', 'give.copyBtn': 'Kopiuj', 'give.copied': 'Skopiowano',
      'give.online': 'Wesprzyj online',
      'give.note': 'Przelew z zagranicy — przez IBAN i SWIFT. BLIK — z polskiej aplikacji bankowej.',
      'partners.kicker': '05 — Partnerstwo', 'partners.h2': 'Razem <em>modlimy się za Europę</em>',
      'partners.lead': 'Kościół New Hope jest zarejestrowany przy Kościele Bożym w Polsce i współpracuje z międzynarodowymi inicjatywami chrześcijańskimi, które jednoczą Ukrainę i Europę w modlitwie.',
      'partners.kb.tag': 'Wspólnota zborów · Polska',
      'partners.ndop.tag': 'Ruch modlitewny · Europa',
      'partners.eupb.tag': 'Bruksela · Parlament Europejski',
      'footer.partners': 'Partnerzy:', 'footer.terms': 'Zasady darowizn i polityka prywatności',
      'home.h': 'Grupy domowe', 'home.p': 'W każdy piątek o 18:00 spotykamy się w domach w małych grupach: wspólna kolacja, Biblia, modlitwa i szczere rozmowy.',
      'bapt.h': 'Chrzest', 'bapt.p': 'Chcesz przyjąć chrzest w wodzie? Napisz do nas — powiemy, jak się przygotować.',
      'cafe.kicker': '04 — Kawiarnia', 'cafe.h2': 'Kawa, która <em>błogosławi</em>', 'cafe.title': 'Kawiarnia',
      'cafe.p': 'Po nabożeństwie nie spieszymy się do domu. Kościelna kawiarnia to nie biznes, tylko miejsce spotkań: dobra kawa, kawa mrożona latem i czas na rozmowę. Kawa jest naszym prezentem, a Twoja darowizna staje się błogosławieństwem dla kościoła.',
      'cafe.menu': 'Menu', 'cafe.menuSub': 'sugerowana darowizna',
      'cafe.hint': 'Wybierz napój i od razu zapłać Apple Pay, Google Pay lub kartą. Można też gotówką na miejscu.',
      'cafe.loading': 'Otwieramy płatność…', 'cafe.err': 'Nie udało się otworzyć płatności. Spróbuj ponownie albo zapłać na miejscu.',
      'cafe.note': 'W każdą niedzielę po nabożeństwie · ul. Michała Grażyńskiego 20',
      'life.kicker': '06 — Życie kościoła', 'life.h2': 'Chwile, <em>które cenimy</em>', 'life.btn': 'Więcej na Instagramie ↗',
      'tg.kicker': 'Społeczność na Telegramie', 'tg.title': 'Dołącz do <em>naszej grupy</em>',
      'tg.sub': 'Aktualności, ogłoszenia i plan spotkań — wszystko w jednym miejscu. Już ponad 150 osób.', 'tg.btn': 'Dołącz ↗',
      'visit.kicker': '08 — Jak do nas trafić', 'visit.h2': 'Niedziela. 10:00.<br><em>Przyjdź taki, jaki jesteś.</em>',
      'visit.addr': 'Adres', 'visit.phone': 'Telefon',
      'visit.route': 'Wyznacz trasę ↗', 'visit.call': 'Zadzwoń',
      'visit.map': 'Mapa: New Hope Church, ul. Michała Grażyńskiego 20',
      'visit.video': 'Wideo: jak do nas trafić', 'visit.play': 'Odtwórz wideo: jak do nas trafić',
      'visit.cap': 'Pokażemy ci, jak dojść z Galerii Sfera: 4&nbsp;minuty pieszo i&nbsp;jesteś na miejscu.',
      'footer.verse': '«A nadzieja zawieść nie może»<br><small>Rzymian 5:5</small>',
      'lb.label': 'Galeria', 'lb.close': 'Zamknij', 'lb.prev': 'Poprzednie zdjęcie', 'lb.next': 'Następne zdjęcie', 'lb.open': 'Otwórz galerię',
      'cap.kidsFest': 'Święto dziecięce w kościele', 'cap.allFamily': 'Cała kościelna rodzina razem',
      'cap.youthTrip': 'Młodzież na wyjeździe', 'cap.youthNight': 'Wieczór młodzieżowy', 'cap.youthNature': 'Młodzież na świeżym powietrzu',
      'cap.youthXmas': 'Spotkanie bożonarodzeniowe', 'cap.table': 'Rozmowy przy stole',
      'cap.wCross': 'Uwielbienie przy krzyżu', 'cap.wTeam': 'Zespół uwielbienia', 'cap.wNight': 'Wieczór uwielbienia',
      'cap.musicians': 'Muzycy', 'cap.praise': 'Uwielbienie', 'cap.hall': 'Sala kościoła', 'cap.media': 'Zespół mediów przy konsoli',
      'cap.churchFamily': 'Kościelna rodzina', 'cap.celebrate': 'Wspólne świętowanie', 'cap.service': 'Niedzielne nabożeństwo',
      'cap.joy': 'Radość spotkania', 'cap.word': 'Słowo na nabożeństwie',
      'cap.coffee': 'Kawa po nabożeństwie',
      'cap.homeGroup': 'Grupa domowa przy wspólnej kolacji',
    },

    en: {
      'meta.title': 'New Hope Church Bielsko-Biała — Ukrainian Christian church',
      'meta.desc': 'New Hope is a Ukrainian Christian church in Bielsko-Biała, Poland. Sunday service every week at 10:00, ul. Michała Grażyńskiego 20. Worship, youth, Sunday school, family evenings.',
      'ui.toLight': 'Light theme', 'ui.toDark': 'Dark theme',
      'nav.home': 'New Hope Church — back to top', 'nav.menu': 'Menu',
      'nav.about': 'About', 'nav.sunday': 'Sunday', 'nav.ministries': 'Ministries', 'nav.cafe': 'Café',
      'nav.life': 'Church life', 'nav.give': 'Give', 'nav.donate': 'Donate', 'nav.cta': 'Visit on Sunday',
      'hero.kicker': 'Christian church · Bielsko-Biała',
      'hero.l1': 'New', 'hero.l2': 'hope', 'hero.l3': 'for everyone',
      'hero.lead': 'We are so different, yet God has brought us together. Different characters, stories and gifts — one heart.',
      'hero.cta': 'See you Sunday at 10:00', 'hero.tg': 'Telegram group',
      'cd.label': 'Until Sunday service', 'cd.d': 'days', 'cd.h': 'hrs', 'cd.m': 'min', 'cd.s': 'sec',
      'cd.live': '● The service is on now — come in!',
      'strip.label': 'Photos from church life',
      'about.kicker': '01 — About us',
      'about.quote': 'Church is not just a place you go to on Sundays. <em>It’s a family. It’s home.</em> A place where together we seek God and worship Him.',
      'about.p1': 'New Hope is a Ukrainian Christian church in the heart of Bielsko-Biała. People come here who have walked with God for years, and people taking their very first step. No dress code, no ceremony — just living worship and an honest word.',
      'about.p2': `Our pastor is ${TG}Denys Neprokin</a>. We believe there is a place for everyone in God’s family: children and parents, young and old, and those who have just moved to Poland and are looking for their people.`,
      'sunday.kicker': '02 — Sunday', 'sunday.h2': 'What to expect <em>on Sunday</em>',
      'step1.h': 'Welcome', 'step1.p': 'We’ll greet you at the door and help you find your way.',
      'step2.h': 'Worship', 'step2.p': 'Live music and singing together — modern songs, sincere hearts.',
      'step3.h': 'The Word', 'step3.p': 'A message from the Bible — clear and about real life.',
      'step4.h': 'Fellowship', 'step4.p': 'After the service there’s time to talk. It’s easy to make friends here.',
      'min.kicker': '03 — Ministries', 'min.h2': 'A place <em>for everyone</em>',
      'kids.h': 'Sunday school', 'kids.p': 'While adults are in the service, kids discover the Bible through stories, games and crafts.',
      'youth.h': 'Youth', 'youth.p': 'Youth meetings, trips and camps. Faith, friendship and adventure.',
      'worship.h': 'Worship', 'worship.p': 'The worship team that leads the church in worship. Do you sing or play? Join us.',
      'family.h': 'Family evenings', 'family.p': 'Warm gatherings for couples and families: fellowship, prayer and support.',
      'week.title': 'During the week', 'week.sun': 'Sunday', 'week.sunE': 'Sunday service', 'week.wed': 'Wednesday', 'week.wedE': 'Prayer meeting', 'week.fri': 'Friday', 'week.friE': 'Home groups',
      // Christmas 2026 banner
      'xmas.kicker': 'Christmas', 'xmas.h2': 'Christmas <em>evening</em>',
      'xmas.when': 'December<small>Sunday, 17:00</small>',
      'xmas.lead': 'Join us for our Christmas evening. Bring your family and friends. <b>Registration is required, places are limited.</b>',
      'xmas.verse': '«Unto you is born this day a Saviour, which is Christ the Lord»<small>Luke 2:11</small>',
      'xmas.note': 'There is no morning service on <b>27 December</b>. Join us at <b>17:00</b> for the <a href="rizdvo/">Christmas evening</a>.',
      'xmas.heroCta': 'See you on 27 December at 17:00', 'xmas.cdLabel': 'Until the Christmas evening',
      'xmas.cta': 'Register', 'xmas.regT': 'Christmas evening', 'xmas.regD': '27 December at 17:00', 'xmas.way': 'How to find us',
      'xkids.kick': 'For children aged 3–12', 'xkids.h2': 'Children’s <em>Christmas party</em>', 'xkids.month': 'January', 'xkids.day': 'Saturday',
      'xkids.lead': 'New friends, lots of fun and the true gift of Christmas. And for parents: a group session with a psychologist and family coach.',
      'xkids.must': 'Registration is required: only registered children receive a gift. The form is in Ukrainian.',
      'xkids.cta': 'Register your child', 'xkids.way': 'How to find us', 'xkids.alt': 'Children by the Nativity scene build a registration QR code out of snowballs',
      'xkids.regT': 'Children’s Christmas party', 'xkids.regD': '9 January, 15:00', 'xkids.regGo': 'Register',
      'give.kicker': '07 — Give', 'give.h2': 'Support <em>the church</em>',
      'give.p': 'If you would like to support the ministry of New Hope, you can give online — by card, Apple Pay or Google Pay, once or monthly — or by bank transfer. Thank you for every gift — it helps the church serve people in Bielsko-Biała and beyond.',
      'give.verse': '«God loves a cheerful giver»<small>2 Corinthians 9:7</small>',
      'give.recipient': 'Recipient', 'give.account': 'Account number (Poland)', 'give.iban': 'IBAN', 'give.swift': 'SWIFT / BIC',
      'give.blik': 'BLIK to phone number', 'give.title': 'Payment reference', 'give.copy': 'Copy', 'give.copyBtn': 'Copy', 'give.copied': 'Copied',
      'give.online': 'Give online',
      'give.note': 'Transfers from abroad — use IBAN and SWIFT. BLIK works from Polish banking apps.',
      'partners.kicker': '05 — Partnership', 'partners.h2': 'Praying <em>together for Europe</em>',
      'partners.lead': 'New Hope Church is registered with the Church of God in Poland (Kościół Boży w Polsce) and works together with international Christian initiatives that unite Ukraine and Europe in prayer.',
      'partners.kb.tag': 'Union of churches · Poland',
      'partners.ndop.tag': 'Prayer movement · Europe',
      'partners.eupb.tag': 'Brussels · European Parliament',
      'footer.partners': 'Partners:', 'footer.terms': 'Giving terms and privacy policy',
      'home.h': 'Home groups', 'home.p': 'Every Friday at 18:00 we meet in homes in small groups: a shared dinner, the Bible, prayer and honest conversation.',
      'bapt.h': 'Baptism', 'bapt.p': 'Want to be baptised in water? Get in touch — we’ll tell you how to prepare.',
      'cafe.kicker': '04 — Café', 'cafe.h2': 'Coffee that <em>blesses</em>', 'cafe.title': 'Café',
      'cafe.p': 'After the service we are in no hurry to go home. The church café is not a business but a place to meet: good coffee, iced drinks in summer and time to talk. The coffee is our gift, and your donation becomes a blessing for the church.',
      'cafe.menu': 'Menu', 'cafe.menuSub': 'suggested donation',
      'cafe.hint': 'Tap a drink and pay right away with Apple Pay, Google Pay or card. Cash on the spot works too.',
      'cafe.loading': 'Opening payment…', 'cafe.err': 'Could not open the payment. Please try again or pay on the spot.',
      'cafe.note': 'Every Sunday after the service · ul. Michała Grażyńskiego 20',
      'life.kicker': '06 — Church life', 'life.h2': 'Moments <em>we treasure</em>', 'life.btn': 'More on Instagram ↗',
      'tg.kicker': 'Community on Telegram', 'tg.title': 'Join <em>our group</em>',
      'tg.sub': 'News, announcements and meeting times — all in one place. Over 150 members already.', 'tg.btn': 'Join ↗',
      'visit.kicker': '08 — Find us', 'visit.h2': 'Sunday. 10:00.<br><em>Come as you are.</em>',
      'visit.addr': 'Address', 'visit.phone': 'Phone',
      'visit.route': 'Get directions ↗', 'visit.call': 'Call us',
      'visit.map': 'Map: New Hope Church, ul. Michała Grażyńskiego 20',
      'visit.video': 'Video: how to find us', 'visit.play': 'Play video: how to find us',
      'visit.cap': 'We’ll show you the way from Galeria Sfera: a&nbsp;4-minute walk and you’re here.',
      'footer.verse': '«And hope does not put us to shame»<br><small>Romans 5:5</small>',
      'lb.label': 'Gallery', 'lb.close': 'Close', 'lb.prev': 'Previous photo', 'lb.next': 'Next photo', 'lb.open': 'Open gallery',
      'cap.kidsFest': 'Children’s party at church', 'cap.allFamily': 'The whole church family together',
      'cap.youthTrip': 'Youth on a trip', 'cap.youthNight': 'Youth night', 'cap.youthNature': 'Youth outdoors',
      'cap.youthXmas': 'Christmas gathering', 'cap.table': 'Fellowship at the table',
      'cap.wCross': 'Worship by the cross', 'cap.wTeam': 'Worship team', 'cap.wNight': 'Worship night',
      'cap.musicians': 'Musicians', 'cap.praise': 'Praise', 'cap.hall': 'Church hall', 'cap.media': 'Media team at the desk',
      'cap.churchFamily': 'Church family', 'cap.celebrate': 'Celebrating together', 'cap.service': 'Sunday service',
      'cap.joy': 'The joy of meeting', 'cap.word': 'Preaching at the service',
      'cap.coffee': 'Coffee after the service',
      'cap.homeGroup': 'Home group over a shared dinner',
    },
  };

  // "N photos" with the right plural form per language
  const photos = (n, lang) => {
    if (lang === 'en') return `${n} ${n === 1 ? 'photo' : 'photos'}`;
    if (lang === 'pl') {
      const few = n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14);
      return `${n} ${n === 1 ? 'zdjęcie' : few ? 'zdjęcia' : 'zdjęć'}`;
    }
    return `${n} фото`;
  };

  const LANGS = ['uk', 'pl', 'en'];
  const orig = {};      // Ukrainian markup captured from the page
  const origAttr = {};  // key -> original attribute value
  let lang = 'uk';

  // capture originals once, before anything is translated
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (!(k in orig)) orig[k] = el.innerHTML;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    el.dataset.i18nAttr.split(';').forEach(pair => {
      const [attr, k] = pair.split(':');
      if (!(k in origAttr)) origAttr[k] = el.getAttribute(attr);
    });
  });

  const t = key => (dict[lang] && dict[lang][key]) ?? (lang === 'uk' ? (orig[key] ?? origAttr[key] ?? dict.uk[key]) : dict.uk[key] ?? orig[key] ?? origAttr[key]) ?? key;

  const listeners = [];
  const apply = next => {
    lang = LANGS.includes(next) ? next : 'uk';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(';').forEach(pair => {
        const [attr, k] = pair.split(':');
        el.setAttribute(attr, t(k));
      });
    });
    document.title = t('meta.title');
    document.querySelector('meta[name="description"]').setAttribute('content', t('meta.desc'));
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('nh-lang3', lang); } catch (e) {}
    listeners.forEach(fn => fn(lang));
  };

  return { t, apply, photos, onChange: fn => listeners.push(fn), get lang() { return lang; } };
})();
