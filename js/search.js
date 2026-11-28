(() => {
  'use strict';

  const NAV_HINT_KEY = 'l38-search-nav';
  const STYLE_ID = 'l38-search-styles';
  const MAX_RESULTS = 8;

  const UI_COPY = {
    uk: {
      listboxLabel: 'Результати пошуку по сайту',
      quickLabel: 'Швидкий перехід',
      resultsCount: (n) => `Знайдено результатів: ${n}`,
      noResults: 'За вашим запитом нічого не знайдено',
      hint: 'Почніть вводити слово: розклад, вступ, контакти...',
      keysNav: 'вибір',
      keysOpen: 'відкрити',
      keysClose: 'закрити'
    },
    en: {
      listboxLabel: 'Site search results',
      quickLabel: 'Quick links',
      resultsCount: (n) => `${n} ${n === 1 ? 'result' : 'results'} found`,
      noResults: 'No matching results found',
      hint: 'Try: schedule, admissions, contacts...',
      keysNav: 'navigate',
      keysOpen: 'open',
      keysClose: 'close'
    }
  };

  /**
   * Bilingual search index covering all 7 pages and verified sections/anchors.
   */
  const SEARCH_INDEX = [
    {
      id: 'home',
      url: 'index.html',
      icon: 'bi-house-door',
      quick: true,
      uk: {
        title: 'Головна сторінка — Ліцей №38',
        category: 'Головна',
        summary: 'Візія та місія ліцею «Успішна дитина — щаслива родина», актуальні новини та швидкий доступ до розділів.',
        keywords: 'головна ліцей 38 іван павловський полтава візія місія емблема'
      },
      en: {
        title: 'Home — Lyceum No. 38 Poltava',
        category: 'Home',
        summary: 'Lyceum vision, mission "A successful child — a happy family", news and quick navigation.',
        keywords: 'home main page lyceum 38 ivan pavlovskyi poltava vision mission emblem'
      }
    },
    {
      id: 'news',
      url: 'index.html#news',
      icon: 'bi-newspaper',
      uk: {
        title: 'Новини ліцею та офіційна стрічка Facebook',
        category: 'Головна',
        summary: 'Події, досягнення учнів, оголошення, Facebook-сторінка, YouTube та Telegram DLC.',
        keywords: 'новини події оголошення фейсбук facebook youtube telegram спільнота медіа-простір'
      },
      en: {
        title: 'Lyceum News & Official Facebook Feed',
        category: 'Home',
        summary: 'School events, student achievements, announcements, Facebook page, YouTube and Telegram DLC.',
        keywords: 'news events announcements facebook youtube telegram community media space'
      }
    },
    {
      id: 'space',
      url: 'index.html#space',
      icon: 'bi-images',
      uk: {
        title: 'Простір ліцею — фотогалерея закладу',
        category: 'Головна',
        summary: 'Сучасні класи, нове обладнання, зони відпочинку та спортивний зал ліцею.',
        keywords: 'простір ліцею галерея фото класи обладнання зони відпочинку спортивний зал інфраструктура'
      },
      en: {
        title: 'Lyceum Space — Campus Photo Gallery',
        category: 'Home',
        summary: 'Modern classrooms, new equipment, lounge zones and school gymnasium.',
        keywords: 'lyceum space gallery photos classrooms equipment lounge gymnasium facilities'
      }
    },
    {
      id: 'bells',
      url: 'index.html#bells',
      icon: 'fi-rr-bell',
      quick: true,
      uk: {
        title: 'Розклад дзвінків (5–11 та 2–4 класи)',
        category: 'Розклад',
        summary: 'Живий таймер уроків та перерв: 5–11 класи (45 хв) та 2–4 класи (І і ІІ зміна).',
        keywords: 'розклад дзвінків уроки перерви час зміни годинник початкова старша школа'
      },
      en: {
        title: 'Bell Schedule (Grades 5–11 & 2–4)',
        category: 'Schedule',
        summary: 'Live lesson and break timer for Grades 5–11 and Grades 2–4 (1st & 2nd shifts).',
        keywords: 'bell schedule timetable lessons breaks time shifts live clock'
      }
    },
    {
      id: 'bells-2',
      url: 'index.html#bells',
      icon: 'fi-rr-clock',
      tabTarget: 'tl-2a',
      uk: {
        title: 'Розклад дзвінків — 2–4 класи (І і ІІ зміна)',
        category: 'Розклад',
        summary: 'І зміна: 08:00–12:30. ІІ зміна: 0-й урок о 12:10, основні уроки 1–5 з 13:15 до 17:20.',
        keywords: 'розклад 2-4 класи 2 3 4 клас 1 зміна 2 зміна нульовий урок 12:10 13:15 17:20'
      },
      en: {
        title: 'Bell Schedule — Grades 2–4 (1st & 2nd Shift)',
        category: 'Schedule',
        summary: '1st shift: 08:00–12:30. 2nd shift: zero lesson at 12:10, lessons 1–5 from 13:15 to 17:20.',
        keywords: 'bell schedule grades 2 3 4 1st shift 2nd shift zero lesson 12:10 13:15 17:20'
      }
    },
    {
      id: 'bells-3',
      url: 'index.html#bells',
      icon: 'fi-rr-clock',
      tabTarget: 'tl-3',
      uk: {
        title: 'Розклад дзвінків — 5–11 класи',
        category: 'Розклад',
        summary: 'Основна та старша школа: уроки 1–8 по 45 хвилин з 08:00 до 15:50.',
        keywords: 'розклад 5-11 класи середня старша школа 45 хвилин 08:00 15:50'
      },
      en: {
        title: 'Bell Schedule — Grades 5–11',
        category: 'Schedule',
        summary: 'Middle & high school: lessons 1–8 (45 min each) from 08:00 to 15:50.',
        keywords: 'bell schedule grades 5-11 middle high school 08:00 15:50'
      }
    },
    {
      id: 'useful-links',
      url: 'index.html#usefulLinks',
      icon: 'fi-rr-link-alt',
      uk: {
        title: 'Корисні посилання та ІСУО Полтавської області',
        category: 'Головна',
        summary: 'Офіційні портали: ІСУО Полтавської області (pl.isuo.org), МОН України, УЦОЯО, МАН, STEAM-центр та Департамент освіти.',
        keywords: 'корисні посилання ісуо полтавська область isuo мон уцояо ман steam департамент освіти портали'
      },
      en: {
        title: 'Useful Links & ISUO Poltava Region',
        category: 'Home',
        summary: 'Official portals: ISUO Poltava Region (pl.isuo.org), Ministry of Education, UCEQA, JAS, and STEAM Center.',
        keywords: 'useful links isuo poltava region mes uceqa jas steam education portals'
      }
    },
    {
      id: 'projects-main',
      url: 'pages/projects.html',
      icon: 'fi-rr-bulb',
      quick: true,
      uk: {
        title: 'Проєктна та дослідницька діяльність',
        category: 'Проєктна діяльність',
        summary: 'Профільні учнівські проєкти, наукові праці МАН, інженерні та STEM-розробки на базі DLC і соціальні ініціативи.',
        keywords: 'проєктна діяльність проєкти дослідження ман stem робототехніка dlc профільна освіта ліцей'
      },
      en: {
        title: 'Project & Research Activity',
        category: 'Project Activity',
        summary: 'Profile student projects, JAS research papers, STEM & robotics prototypes at DLC, and civic initiatives.',
        keywords: 'project activity research jas stem robotics dlc profile education lyceum'
      }
    },
    {
      id: 'projects-directions',
      url: 'pages/projects.html#directions',
      icon: 'fi-rr-apps',
      uk: {
        title: 'Пріоритетні напрями проєктної діяльності',
        category: 'Проєктна діяльність',
        summary: 'STEM, ІТ та робототехніка, науково-дослідницькі проєкти МАН, мовно-комунікаційні та соціальні волонтерські ініціативи.',
        keywords: 'напрями проєктів stem it робототехніка ман історичний філологічний математичний профіль волонтерство'
      },
      en: {
        title: 'Priority Project Directions',
        category: 'Project Activity',
        summary: 'STEM, IT & robotics, JAS research projects, language & international initiatives, and social volunteer projects.',
        keywords: 'project directions stem it robotics jas history philology math profile volunteering'
      }
    },
    {
      id: 'projects-stages',
      url: 'pages/projects.html#stages',
      icon: 'fi-rr-route',
      uk: {
        title: 'Етапи роботи над учнівським проєктом',
        category: 'Проєктна діяльність',
        summary: 'Вибір теми та ментора, дослідження і прототип у DLC, публічна презентація та участь у конкурсах МАН.',
        keywords: 'етапи проєкту ментор прототип презентація захист конкурси ман дослідження'
      },
      en: {
        title: 'Stages of Student Project Work',
        category: 'Project Activity',
        summary: 'Topic & mentor selection, research & prototype at DLC, public presentation, and JAS competitions.',
        keywords: 'project stages mentor prototype presentation defense jas competitions research'
      }
    },
    {
      id: 'projects-dlc-hub',
      url: 'pages/projects.html#dlc-hub',
      icon: 'fi-rr-laptop',
      uk: {
        title: 'DLC — Цифровий освітній центр як простір проєктів',
        category: 'Проєктна діяльність',
        summary: 'Відкрита технологічна лабораторія та командний коворкінг: цифрові навички, ШІ, хакатони, воркшопи й освітні події.',
        keywords: 'dlc цифровий освітній центр коворкінг ші програмування воркшопи хакатони лабораторія'
      },
      en: {
        title: 'DLC — Digital Learning Center Project Hub',
        category: 'Project Activity',
        summary: 'Open tech lab and team coworking: digital skills, AI, hackathons, workshops and educational events.',
        keywords: 'dlc digital learning center coworking ai programming workshops hackathons lab'
      }
    },
    {
      id: 'projects-man',
      url: 'pages/projects.html#partners',
      icon: 'fi-rr-diploma',
      uk: {
        title: 'Мала академія наук України (МАН)',
        category: 'Проєктна діяльність',
        summary: 'Вимоги до науково-дослідницьких робіт, секції та всеукраїнські конкурси МАН України.',
        keywords: 'ман мала академія наук науково-дослідницькі роботи секції конкурси захист наукові праці'
      },
      en: {
        title: 'Junior Academy of Sciences of Ukraine (JAS)',
        category: 'Project Activity',
        summary: 'Research paper requirements, academic sections, and national JAS competitions.',
        keywords: 'jas junior academy of sciences research papers sections competitions man'
      }
    },
    {
      id: 'projects-steam',
      url: 'pages/projects.html#partners',
      icon: 'fi-rr-microchip',
      uk: {
        title: 'STEAM-центр',
        category: 'Проєктна діяльність',
        summary: 'Освітні ресурси, міжпредметні проєкти та інженерні ініціативи міського STEAM-центру.',
        keywords: 'steam центр інженерні ініціативи міжпредметні проєкти stem робототехніка'
      },
      en: {
        title: 'STEAM Center',
        category: 'Project Activity',
        summary: 'Educational resources, interdisciplinary projects, and engineering initiatives.',
        keywords: 'steam center engineering initiatives interdisciplinary projects stem robotics'
      }
    },
    {
      id: 'projects-dlc-tg',
      url: 'pages/projects.html#partners',
      icon: 'fi-brands-telegram',
      uk: {
        title: 'Telegram-канал DLC Ліцею №38',
        category: 'Проєктна діяльність',
        summary: 'Анонси проєктних занять, клубів та подій цифрового освітнього центру DLC.',
        keywords: 'dlc цифровий освітній центр telegram телеграм анонси клуби події канал'
      },
      en: {
        title: 'Lyceum No. 38 DLC Telegram Channel',
        category: 'Project Activity',
        summary: 'Announcements of project sessions, clubs, and events at the Digital Learning Center.',
        keywords: 'dlc digital learning center telegram announcements clubs events channel'
      }
    },
    {
      id: 'projects-olympiads-materials',
      url: 'pages/projects.html#partners',
      icon: 'fi-rr-folder-open',
      uk: {
        title: 'Матеріали конкурсів, олімпіад та академічної доброчесності',
        category: 'Проєктна діяльність',
        summary: 'Завдання та матеріали олімпіад (Полтавська МАН), підготовка до конкурсів та академічна доброчесність.',
        keywords: 'олімпіади підготовка до олімпіад завдання полтавська ман конкурси академічна доброчесність матеріали'
      },
      en: {
        title: 'Olympiad, Competition & Academic Integrity Materials',
        category: 'Project Activity',
        summary: 'Olympiad tasks and preparation materials (Poltava JAS), contests, and academic integrity.',
        keywords: 'olympiads preparation tasks poltava jas competitions academic integrity materials'
      }
    },
    {
      id: 'about-main',
      url: 'pages/about.html',
      icon: 'bi-bank',
      uk: {
        title: 'Про ліцей — Візія, місія та візитна картка',
        category: 'Про ліцей',
        summary: 'Заснований у 1990 році, 1711 учнів, 97 учителів. Філософія, візія та девіз закладу.',
        keywords: 'про ліцей візія місія філософія девіз 1990 традиції учні вчителі'
      },
      en: {
        title: 'About Lyceum No. 38 — Vision, Mission & Profile',
        category: 'About Us',
        summary: 'Founded in 1990, 1711 students, 97 teachers. School philosophy, vision and motto.',
        keywords: 'about lyceum vision mission philosophy motto 1990 students teachers'
      }
    },
    {
      id: 'about-history',
      url: 'pages/about.html#history',
      icon: 'bi-compass',
      sectionText: { uk: 'Почесне ім\'я ліцею', en: 'Patron of the School' },
      uk: {
        title: 'Історія, символіка та почесне ім\'я Івана Павловського',
        category: 'Про ліцей',
        summary: 'Присвоєння у 2024 році почесного імені історика Полтавщини І. Ф. Павловського (1851–1922), меморіальна дошка та символіка.',
        keywords: 'історія патрон іван павловський символіка емблема герб меморіальна дошка полтавщина 2024'
      },
      en: {
        title: 'History, Symbols & Patron Ivan Pavlovsky',
        category: 'About Us',
        summary: '2024 naming in honor of historian Ivan Frantsovych Pavlovsky (1851–1922), memorial plaque and school emblem.',
        keywords: 'history patron ivan pavlovsky symbols emblem plaque poltava heritage 2024'
      }
    },
    {
      id: 'about-mo',
      url: 'pages/about.html#moSection',
      icon: 'bi-images',
      uk: {
        title: 'Педагогічний колектив і 9 методичних об’єднань (Галерея)',
        category: 'Про ліцей',
        summary: '97 педагогів (вища кат. — 51, І — 21, ІІ — 18, спеціаліст — 6; вчитель-методист — 21, старший вчитель — 9) та фотогалерея 9 кафедр.',
        keywords: 'методичні обєднання мо кафедри вчителі колектив 97 вища категорія вчитель-методист старший вчитель галерея фото українська іноземні математика інформатика початкові класи'
      },
      en: {
        title: 'Teaching Staff & 9 Methodological Departments (Gallery)',
        category: 'About Us',
        summary: '97 educators (51 Highest Category, 21 Methodologist Teachers, 9 Senior Teachers) and photo gallery of 9 academic departments.',
        keywords: 'departments faculty teachers collective 97 qualification categories gallery photos ukrainian foreign math computer science primary sport'
      }
    },
    {
      id: 'about-admin',
      url: 'pages/about.html',
      icon: 'bi-building',
      sectionText: { uk: 'Офіційні реквізити', en: 'Official Requisites' },
      uk: {
        title: 'Адміністрація, реквізити та благодійний рахунок',
        category: 'Про ліцей',
        summary: 'Юридичні реквізити закладу (ЄДРПОУ 22539573), керівництво та благодійний IBAN-рахунок.',
        keywords: 'адміністрація керівництво реквізити єдрпоу 22539573 iban благодійний рахунок допомога банк'
      },
      en: {
        title: 'Administration, Legal Requisites & Charity Account',
        category: 'About Us',
        summary: 'Official school legal ID (EDRPOU 22539573), leadership and charity bank account details.',
        keywords: 'administration leadership legal requisites edrpou iban charity account bank'
      }
    },
    {
      id: 'edu-main',
      url: 'pages/education.html',
      icon: 'fi-rr-book-open-cover',
      uk: {
        title: 'Освітній процес, навчальні плани і бібліотека',
        category: 'Освітній процес',
        summary: 'Рівні освіти та навчальні плани (1–4, 5–11 класи), ГПД 12:00–18:00, бібліотека (фонд 33 159 прим., підручники).',
        keywords: 'освітній процес навчальні плани освітні програми режим роботи змішана форма гпд група продовженого дня бібліотека 33159 підручники'
      },
      en: {
        title: 'Academic Process, Curricula & Library',
        category: 'Academics',
        summary: 'Education levels & curricula (Grades 1–4, 5–11), aftercare 12:00–18:00, library (33,159 volumes & textbooks).',
        keywords: 'academic process curricula programs working hours shifts aftercare gpd library textbooks schedule'
      }
    },
    {
      id: 'edu-forms',
      url: 'pages/education.html#forms',
      icon: 'bi-mortarboard',
      sectionText: { uk: 'Доступні форми', en: 'Available Forms of Education' },
      uk: {
        title: 'Форми навчання: очна, змішана, дистанційна, сімейна',
        category: 'Освітній процес',
        summary: 'Очне, змішане та дистанційне навчання на базі Google Workspace for Education, сімейна форма та екстернат.',
        keywords: 'форми навчання дистанційне навчання онлайн очна змішана сімейна домашня екстернат google workspace'
      },
      en: {
        title: 'Forms of Education: In-Person, Blended & Distance Learning',
        category: 'Academics',
        summary: 'In-person, blended and distance learning via Google Workspace for Education, homeschooling and external studies.',
        keywords: 'forms of education distance learning online blended in-person homeschooling external google workspace'
      }
    },
    {
      id: 'edu-criteria',
      url: 'pages/education.html#criteria',
      icon: 'bi-file-earmark-text',
      sectionText: { uk: 'Критерії оцінювання', en: 'Assessment Criteria' },
      uk: {
        title: 'Критерії оцінювання навчальних досягнень (Наказ МОН №1093)',
        category: 'Освітній процес',
        summary: 'Наказ МОН №1093 від 02.08.2024, 12-бальна шкала та предметні критерії оцінювання з 15 дисциплін.',
        keywords: 'критерії оцінювання бали 12-бальна шкала наказ мон 1093 нуш математика українська англійська фізика інформатика біологія хімія історія'
      },
      en: {
        title: 'Academic Assessment Criteria (MES Order No. 1093)',
        category: 'Academics',
        summary: 'MES Order No. 1093 (02.08.2024), 12-point scale and subject grading guidelines across 15 disciplines.',
        keywords: 'assessment criteria grading scale order 1093 nus math ukrainian english physics it biology chemistry history'
      }
    },
    {
      id: 'edu-nmt-dpa',
      url: 'pages/education.html#nmt-dpa',
      icon: 'fi-rr-list-check',
      uk: {
        title: 'Підготовка до НМТ та ДПА',
        category: 'Освітній процес',
        summary: 'Системна підготовка учнів 10–11 класів до НМТ, супровід ДПА, офіційні ресурси УЦОЯО та МОН України.',
        keywords: 'нмт дпа уцояо мон підготовка тестування іспити екзамени випускники'
      },
      en: {
        title: 'NMT & DPA Exam Preparation',
        category: 'Academics',
        summary: 'Preparation for the National Multi-Subject Test (NMT), DPA guidance, and official UCEQA & MES resources.',
        keywords: 'nmt dpa exams test preparation uceqa mes graduation'
      }
    },
    {
      id: 'edu-cert',
      url: 'pages/education.html#certification',
      icon: 'bi-award',
      sectionText: { uk: 'Атестація педагогічних працівників', en: 'Teacher Certification' },
      uk: {
        title: 'Атестація педагогічних працівників та підвищення кваліфікації',
        category: 'Освітній процес',
        summary: 'Графіки засідань атестаційної комісії, накази, протоколи атестації та курси підвищення кваліфікації вчителів.',
        keywords: 'атестація педагогічних працівників педагогів вчителі підвищення кваліфікації курси протоколи накази'
      },
      en: {
        title: 'Teacher Certification & Professional Development',
        category: 'Academics',
        summary: 'Certification commission schedules, orders, protocols and teacher professional development courses.',
        keywords: 'teacher certification professional development courses protocols orders'
      }
    },
    {
      id: 'students-main',
      url: 'pages/students.html',
      icon: 'bi-mortarboard',
      uk: {
        title: 'Учням — Простір учнівського життя',
        category: 'Учням',
        summary: 'Шкільне життя, гуртки, самоврядування, інтелектуальні змагання та психологічна підтримка ліцеїстів.',
        keywords: 'учням шкільне життя активності дозвілля простір учнів'
      },
      en: {
        title: 'For Students — Student Life Space',
        category: 'For Students',
        summary: 'School life, clubs, student parliament, competitions and student counseling.',
        keywords: 'for students student life school activities clubs'
      }
    },
    {
      id: 'students-dlc',
      url: 'pages/students.html',
      icon: 'bi-cpu',
      sectionText: { uk: 'DLC', en: 'DLC' },
      uk: {
        title: 'Цифровий освітній центр DLC та STEM',
        category: 'Учням',
        summary: 'Сучасний ІТ-хаб: програмування, робота з ШІ, робототехніка, клуби настільних ігор, психоемоційне розвантаження.',
        keywords: 'dlc цифровий центр освітній програмування ші робототехніка stem настільні ігри telegram хаб'
      },
      en: {
        title: 'Digital Learning Center (DLC) & STEM Hub',
        category: 'For Students',
        summary: 'High-tech student hub: coding, AI tools, robotics, board games club and emotional well-being workshops.',
        keywords: 'dlc digital learning center coding ai robotics stem board games telegram hub'
      }
    },
    {
      id: 'students-gov',
      url: 'pages/students.html',
      icon: 'bi-people',
      sectionText: { uk: 'Учнівське самоврядування', en: 'Student Government' },
      uk: {
        title: 'Учнівське самоврядування та парламент ліцею',
        category: 'Учням',
        summary: 'Президентська рада, Волонтерський корпус (допомога ЗСУ), Медіа-центр ліцею та шкільні ініціативи.',
        keywords: 'учнівське самоврядування парламент президентська рада волонтери медіа-центр зсу'
      },
      en: {
        title: 'Student Government & School Parliament',
        category: 'For Students',
        summary: 'Presidential Council, Volunteer Corps supporting Ukraine, and Lyceum Media Center.',
        keywords: 'student government parliament council volunteer media center'
      }
    },
    {
      id: 'students-clubs',
      url: 'pages/students.html',
      icon: 'bi-trophy',
      sectionText: { uk: 'Творчі студії', en: 'Creative Studios' },
      uk: {
        title: 'Творчі студії, гуртки та спортивні секції',
        category: 'Учням',
        summary: 'Вокальна студія, волейбол, баскетбол, настільний теніс, шахи, образотворче мистецтво та робототехніка.',
        keywords: 'творчі студії гуртки секції вокал спорт волейбол баскетбол теніс шахи малювання робототехніка'
      },
      en: {
        title: 'Creative Studios, Clubs & Sports Sections',
        category: 'For Students',
        summary: 'Vocal studio, volleyball, basketball, table tennis, chess, fine arts and robotics.',
        keywords: 'creative studios clubs sports vocal volleyball basketball tennis chess art robotics'
      }
    },
    {
      id: 'students-man',
      url: 'pages/students.html',
      icon: 'bi-award',
      sectionText: { uk: 'Олімпіади та Мала академія наук', en: 'Olympiads & Junior Academy' },
      uk: {
        title: 'Результати олімпіад та Мала академія наук (МАН)',
        category: 'Учням',
        summary: 'Результати Всеукраїнських учнівських олімпіад, протоколи переможців II (міського) та III (обласного) етапів і конкурсів МАН.',
        keywords: 'результати олімпіади переможці всеукраїнські олімпіади протоколи ман мала академія наук наукові роботи конкурси'
      },
      en: {
        title: 'Olympiad Results & Junior Academy of Sciences (JAS)',
        category: 'For Students',
        summary: 'All-Ukrainian student Olympiad results, protocols of city and regional winners, and JAS research competitions.',
        keywords: 'results olympiads winners all-ukrainian olympiads protocols jas junior academy of sciences research competitions'
      }
    },
    {
      id: 'students-psy',
      url: 'pages/students.html',
      icon: 'bi-heart-pulse',
      sectionText: { uk: 'Психологічна служба', en: 'Psychological Service' },
      uk: {
        title: 'Психологічна служба, протидія булінгу та кібербезпека',
        category: 'Учням',
        summary: 'Психолог Ілик І. П., соцпедагог Нестеренко О. Ю., ЗДВР Корнієнко Ж. А., Положення про протидію насильству та кібербезпека.',
        keywords: 'психологічна служба психолог ілик соцпедагог нестеренко корнієнко стоп булінг насильство кібербезпека ла страда консультація'
      },
      en: {
        title: 'Psychological Service, Anti-Bullying & Cybersecurity',
        category: 'For Students',
        summary: 'Psychologist Ivanna Ilyk, social worker Oksana Nesterenko, violence prevention policy, and online safety guides.',
        keywords: 'psychological service counselor ilyk nesterenko korniienko stop bullying cybersecurity safe space consultation'
      }
    },
    {
      id: 'admissions-main',
      url: 'pages/admissions.html',
      icon: 'fi-rr-users-alt',
      quick: true,
      uk: {
        title: 'Батькам / Вступ 2027 — Профільна школа',
        category: 'Вступ та батькам',
        summary: 'Набір до 10-х профільних класів, порядок переведення, рішення ПМР щодо 1-х класів та безпекові умови ліцею.',
        keywords: 'вступ 2027 батькам батьківська спільнота приймальна кампанія набір 10 клас 1 клас переведення'
      },
      en: {
        title: 'Parents & Profile Admissions 2027',
        category: 'Admissions',
        summary: 'Enrollment details for 10th profile grades, transfer rules, documents and campus safety conditions.',
        keywords: 'admissions 2027 parents community enrollment campaign 10th grade 1st grade transfer'
      }
    },
    {
      id: 'admissions-g10',
      url: 'pages/admissions.html#tenth-grade',
      icon: 'fi-rr-diploma',
      uk: {
        title: 'Вступ до 10 класу — профільне навчання',
        category: 'Вступ та батькам',
        summary: 'Математичний (IT), філологічний (українська та англійська) та історичний (історія України, всесвітня історія, правознавство) профілі.',
        keywords: 'вступ 10 клас профільні класи математичний філологічний історичний історія старша школа it документи'
      },
      en: {
        title: 'Admission to 10th Profile Grades',
        category: 'Admissions',
        summary: 'High school tracks: Mathematics & IT, Philology & Languages, and History Profile.',
        keywords: 'admission 10th grade profile high school mathematics philology history'
      }
    },
    {
      id: 'admissions-docs',
      url: 'pages/admissions.html#documents',
      icon: 'fi-rr-folder-open',
      uk: {
        title: 'Порядок зарахування, документи та 1-ші класи',
        category: 'Вступ та батькам',
        summary: 'Документи для вступу до 10-го класу, переведення, рішення 79-ї сесії ПМР щодо призупинення набору до 1-х класів та територія обслуговування.',
        keywords: 'документи зарахування заява 086/о свідоцтво переведення 1 клас рішення сесії територія обслуговування правила доступу канцелярія'
      },
      en: {
        title: 'Enrollment Procedure, Documents & 1st Grade Notice',
        category: 'Admissions',
        summary: 'Documents for 10th-grade admission, student transfers, City Council resolution on 1st-grade intake, and service territory.',
        keywords: 'documents enrollment application medical certificate transfer 1st grade service territory access rules'
      }
    },
    {
      id: 'admissions-safety',
      url: 'pages/admissions.html#safety',
      icon: 'bi-shield-check',
      sectionText: { uk: 'Безпека: укриття', en: 'Safety: Shelters' },
      uk: {
        title: 'Безпека, укриття, їдальня та медичний кабінет',
        category: 'Вступ та батькам',
        summary: 'Сертифіковане укриття (вхід з вул. УПА), резервне живлення, офіцер СОБ, гаряче харчування (їдальня на 170 місць) та медкабінет.',
        keywords: 'безпека укриття сховище вул упа тривога аварійне живлення зарядні станції їдальня харчування медичний кабінет офіцер соб'
      },
      en: {
        title: 'Safety, Shelter, Cafeteria & Medical Office',
        category: 'Admissions',
        summary: 'Certified shelter (UPA St. access), backup power, school safety officer, 170-seat cafeteria, and medical office.',
        keywords: 'safety shelter air raid backup power cafeteria meals medical office security officer'
      }
    },
    {
      id: 'pub-main',
      url: 'pages/public-info.html',
      icon: 'bi-file-earmark-text',
      quick: true,
      uk: {
        title: 'Публічна інформація — Прозорість та відкритість',
        category: 'Публічна інформація',
        summary: 'Документи за ст. 30 ЗУ «Про освіту»: ліцензований обсяг (1296), мережа (1711 учнів), кадровий склад (Додаток 44), вакансії, правила поведінки.',
        keywords: 'публічна інформація прозорість стаття 30 закон про освіту кадри вакансії 1296 1711 додаток 44 правила поведінки підручники освітні програми матеріальна база'
      },
      en: {
        title: 'Public Information & Transparency (Art. 30)',
        category: 'Public Info',
        summary: 'Statutory disclosures: licensed capacity (1296), enrollment (1711), staffing (Annex 44), vacancies, and student conduct rules.',
        keywords: 'public information transparency article 30 law education staffing vacancies 1296 1711 conduct rules textbooks programs facilities'
      }
    },
    {
      id: 'pub-charter',
      url: 'pages/public-info.html',
      icon: 'bi-file-earmark-text',
      sectionText: { uk: 'Офіційні документи', en: 'Official Documents' },
      uk: {
        title: 'Статут ліцею, ліцензії та установчі документи',
        category: 'Публічна інформація',
        summary: 'Установчі документи закладу на Google Drive: статут, ліцензії на освітню діяльність, структура.',
        keywords: 'статут ліцензія ліцензії установчі документи структура google drive'
      },
      en: {
        title: 'School Charter, Licenses & Constituent Documents',
        category: 'Public Info',
        summary: 'Official constituent files on Google Drive: school charter, educational licenses and structure.',
        keywords: 'charter license licenses constituent documents structure google drive'
      }
    },
    {
      id: 'pub-finance',
      url: 'pages/public-info.html',
      icon: 'bi-file-earmark-text',
      sectionText: { uk: 'Офіційні документи', en: 'Official Documents' },
      uk: {
        title: 'Фінансова звітність, кошторис та моніторинг якості освіти',
        category: 'Публічна інформація',
        summary: 'Кошторис, звіт фінансово-господарської діяльності, річний звіт директора та результати моніторингу якості.',
        keywords: 'фінансова звітність кошторис фінанси бюджет моніторинг якості освіти річний звіт директора'
      },
      en: {
        title: 'Financial Statements, Budget & Quality Monitoring',
        category: 'Public Info',
        summary: 'School budget, financial activity reports, principal annual report and educational quality monitoring.',
        keywords: 'financial statements budget finance monitoring quality annual report'
      }
    },
    {
      id: 'pub-prozorro',
      url: 'pages/public-info.html#prozorro',
      icon: 'fi-rr-shopping-cart-check',
      sectionText: { uk: 'Державні закупівлі', en: 'Public Procurement' },
      uk: {
        title: 'Публічні закупівлі Prozorro 2026 — Реєстр обґрунтувань',
        category: 'Публічна інформація',
        summary: 'Обґрунтування закупівель 2026 за постановою КМУ №710: ремонт вентиляції укриття, санвузлів, кабінетів 60–62, ноутбуки, інвертори, меблі, зарядна станція.',
        keywords: 'закупівлі державні публічні prozorro прозорро 710 постанова обґрунтування тендери ремонти меблі інвертори ноутбуки ua-2026'
      },
      en: {
        title: 'Public Procurement (Prozorro 2026) — Justification Registry',
        category: 'Public Info',
        summary: '2026 procurement justifications pursuant to CMU Resolution No. 710: shelter ventilation, classrooms 60–62, laptops, inverters, furniture, power station.',
        keywords: 'public procurement prozorro resolution 710 tenders repairs computers inverters furniture ua-2026'
      }
    },
    {
      id: 'pub-safe',
      url: 'pages/public-info.html',
      icon: 'bi-shield-check',
      sectionText: { uk: 'Безпечне освітнє середовище', en: 'Safe Educational Environment' },
      uk: {
        title: 'Інклюзія, безбар’єрність, стоп-булінг та мова навчання',
        category: 'Публічна інформація',
        summary: 'Картка безбар’єрності, пандус, підйомник Vimec V64, Положення про протидію насильству, гарячі лінії (102, 15-47, 116 111) та українська мова.',
        keywords: 'інклюзія доступність безбарєрність пандус підйомник vimec маломобільні булінг гаряча лінія 102 1547 116111 1545 мова українська'
      },
      en: {
        title: 'Inclusion, Accessibility, Anti-Bullying & Language',
        category: 'Public Info',
        summary: 'Accessibility card, ramp, Vimec V64 stairlift, violence prevention policy, hotlines (102, 15-47, 116 111), and Ukrainian language.',
        keywords: 'inclusion accessibility ramp vimec stairlift wheelchair bullying hotline 102 1547 116111 1545 ukrainian language'
      }
    },
    {
      id: 'contacts-main',
      url: 'pages/contacts.html',
      icon: 'bi-geo-alt',
      quick: true,
      uk: {
        title: 'Контакти — Адреса, телефон та E-mail',
        category: 'Контакти',
        summary: 'вул. Юліана Матвійчука, 74, м. Полтава, 36014. Тел.: (0532) 56-22-71, poltava.school38@gmail.com.',
        keywords: 'контакти адреса юліана матвійчука 74 пушкіна телефон 56-22-71 email пошта приймальня форма зворотний звязок'
      },
      en: {
        title: 'Contacts — Address, Phone & E-mail',
        category: 'Contacts',
        summary: '74 Yuliana Matviychuka St., Poltava 36014. Tel: (0532) 56-22-71, poltava.school38@gmail.com.',
        keywords: 'contacts address yuliana matviychuka 74 pushkina phone 56-22-71 email reception inquiry form'
      }
    },
    {
      id: 'contacts-hours',
      url: 'pages/contacts.html',
      icon: 'bi-clock',
      sectionText: { uk: 'Графік прийому', en: 'Citizen Reception Hours' },
      uk: {
        title: 'Графік прийому громадян та адміністрація',
        category: 'Контакти',
        summary: 'Директор Веркалець Т. Я.; ЗДНВР Носуля Б. М., Артюшенко В. В., Сич О. В.; ЗДВР Корнієнко Ж. А.; ЗДГЧ Нестеренко О. М. (за попереднім записом).',
        keywords: 'графік прийому громадян директор веркалець носуля артюшенко сич корнієнко нестеренко заступники канцелярія секретар довідки попередній запис'
      },
      en: {
        title: 'Citizen Reception Hours & Administration',
        category: 'Contacts',
        summary: 'Principal Tetiana Verkalets, Vice Principals Bohdan Nosulia, V. Artiushenko, O. Sych, Zhanna Korniienko, Olha Nesterenko (by prior appointment).',
        keywords: 'reception office hours principal verkalets nosulia artiushenko sych korniienko nesterenko vice principal chancellery appointment'
      }
    },
    {
      id: 'contacts-map',
      url: 'pages/contacts.html',
      icon: 'bi-chat-dots',
      sectionText: { uk: 'Як до нас дістатися', en: 'How to Reach Us' },
      uk: {
        title: 'Як дістатися — Карта, вхід та громадський транспорт',
        category: 'Контакти',
        summary: 'Тролейбуси №1, №4, №12 (зуп. «вул. Юліана Матвійчука» / «Парк Перемоги»), центральний вхід з боку вул. Капітана Володимира Кісельова.',
        keywords: 'як дістатися карта транспорт тролейбуси 1 4 12 маршрутки зупинка парк перемоги центральний вхід капітана володимира кісельова пандус'
      },
      en: {
        title: 'How to Reach Us — Map, Entrance & Transit Routes',
        category: 'Contacts',
        summary: 'Trolleybuses No. 1, 4, 12 (Yuliana Matviychuka St. / Peremohy Park), main entrance on Kapitana Volodymyra Kiselova St.',
        keywords: 'how to reach map directions public transit trolleybus bus stops peremohy park main entrance kiselova ramp'
      }
    }
  ];

  const getLang = () => {
    const docLang = document.documentElement.lang;
    if (docLang === 'en' || docLang === 'uk') return docLang;
    try {
      if (localStorage.getItem('l38-lang') === 'en') return 'en';
    } catch (e) {}
    return 'uk';
  };

  const getText = (key, fallbackLang) => {
    const lang = getLang();
    if (window.i18n && typeof window.i18n.t === 'function') {
      const translated = window.i18n.t(key, lang);
      if (translated && translated !== key) return translated;
    }
    const copy = UI_COPY[lang] || UI_COPY.uk;
    if (key === 'search_no_results') return copy.noResults;
    if (key === 'search_hint') return copy.hint;
    return (UI_COPY[fallbackLang] && UI_COPY[fallbackLang][key]) || '';
  };

  const detectBasePath = () => {
    const aboutLink = document.querySelector('.side__nav a[href$="about.html"], a[href$="about.html"]');
    if (aboutLink) {
      const href = aboutLink.getAttribute('href') || '';
      if (href === 'about.html' || href === './about.html') return '../';
      if (href.startsWith('pages/')) return '';
    }
    const ownScript = document.querySelector('script[src*="search.js"]');
    if (ownScript) {
      const src = ownScript.getAttribute('src') || '';
      if (src.startsWith('../')) return '../';
      if (src.startsWith('js/')) return '';
    }
    if (/[/\\]pages[/\\]/i.test(window.location.pathname)) return '../';
    return '';
  };

  const normalizeForSearch = (str) => (str || '')
    .toLowerCase()
    .replace(/['’ʼ`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

  const scoreItem = (item, rawQuery, lang) => {
    const q = normalizeForSearch(rawQuery);
    if (!q) return 0;
    const tokens = q.split(' ').filter(Boolean);
    if (!tokens.length) return 0;

    const otherLang = lang === 'en' ? 'uk' : 'en';
    const primary = item[lang] || item.uk;
    const secondary = item[otherLang] || item.en;

    const pTitle = normalizeForSearch(primary.title);
    const pCat = normalizeForSearch(primary.category);
    const pSum = normalizeForSearch(primary.summary);
    const pKw = normalizeForSearch(primary.keywords);

    const sTitle = normalizeForSearch(secondary.title);
    const sCat = normalizeForSearch(secondary.category);
    const sSum = normalizeForSearch(secondary.summary);
    const sKw = normalizeForSearch(secondary.keywords);

    const combined = `${pTitle} ${pCat} ${pSum} ${pKw} ${sTitle} ${sCat} ${sSum} ${sKw}`;
    for (let i = 0; i < tokens.length; i++) {
      if (!combined.includes(tokens[i])) return 0;
    }

    let score = 1;
    if (pTitle.startsWith(q)) score += 140;
    else if (pTitle.includes(q)) score += 95;
    if (pCat.includes(q)) score += 45;
    if (pSum.includes(q)) score += 40;
    if (pKw.includes(q)) score += 35;

    if (sTitle.startsWith(q)) score += 60;
    else if (sTitle.includes(q)) score += 42;
    if (sSum.includes(q) || sKw.includes(q) || sCat.includes(q)) score += 18;

    for (let i = 0; i < tokens.length; i++) {
      const tk = tokens[i];
      if (pTitle.includes(tk)) score += 22;
      if (pCat.includes(tk)) score += 12;
      if (pSum.includes(tk)) score += 10;
      if (pKw.includes(tk)) score += 8;
      if (sTitle.includes(tk)) score += 10;
      if (sSum.includes(tk) || sKw.includes(tk)) score += 4;
    }

    if (item.quick) score += 3;
    return score;
  };

  /**
   * Appends text with matched query/tokens wrapped in <mark> using safe TextNodes only.
   */
  const appendHighlighted = (parent, text, rawQuery) => {
    const q = normalizeForSearch(rawQuery);
    if (!q || !text) {
      parent.appendChild(document.createTextNode(text || ''));
      return;
    }

    const normText = text.toLowerCase().replace(/['’ʼ`]/g, "'");
    const terms = [];
    if (q.length >= 2) terms.push(q);
    q.split(' ').forEach((tk) => {
      if (tk && (tk.length >= 2 || q.length === 1) && !terms.includes(tk)) {
        terms.push(tk);
      }
    });

    const ranges = [];
    for (let t = 0; t < terms.length; t++) {
      const term = terms[t];
      let from = 0;
      while (from < normText.length) {
        const idx = normText.indexOf(term, from);
        if (idx === -1) break;
        ranges.push([idx, idx + term.length]);
        from = idx + term.length;
      }
    }

    if (!ranges.length) {
      parent.appendChild(document.createTextNode(text));
      return;
    }

    ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
    const merged = [ranges[0]];
    for (let i = 1; i < ranges.length; i++) {
      const prev = merged[merged.length - 1];
      const cur = ranges[i];
      if (cur[0] <= prev[1]) {
        prev[1] = Math.max(prev[1], cur[1]);
      } else {
        merged.push(cur);
      }
    }

    let cursor = 0;
    for (let i = 0; i < merged.length; i++) {
      const [start, end] = merged[i];
      if (start > cursor) {
        parent.appendChild(document.createTextNode(text.slice(cursor, start)));
      }
      const mark = document.createElement('mark');
      mark.className = 'l38-search-mark';
      mark.textContent = text.slice(start, end);
      parent.appendChild(mark);
      cursor = end;
    }
    if (cursor < text.length) {
      parent.appendChild(document.createTextNode(text.slice(cursor)));
    }
  };

  const injectStyles = () => {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .top__search, .topbar-search { position: relative; }
      .top__search.is-search-open, .topbar-search.is-search-open { z-index: 60; }
      .portal-topbar.is-search-open { position: relative; z-index: 60; }

      .l38-sr-only {
        position: absolute !important;
        width: 1px !important;
        height: 1px !important;
        padding: 0 !important;
        margin: -1px !important;
        overflow: hidden !important;
        clip-path: inset(50%) !important;
        white-space: nowrap !important;
        border: 0 !important;
      }

      .l38-search-dropdown {
        position: absolute;
        top: calc(100% + 10px);
        right: 0;
        left: auto;
        width: min(380px, 92vw);
        max-width: calc(100vw - 24px);
        background: #ffffff;
        border: 1px solid #e3eaf3;
        border-radius: 18px;
        padding: 6px;
        box-shadow: 0 2px 6px rgba(20, 45, 90, 0.04), 0 18px 40px -18px rgba(20, 45, 90, 0.22);
        z-index: 120;
        overflow: hidden;
        font-family: var(--f-body, "e-Ukraine", system-ui, -apple-system, sans-serif);
        color: #14264a;
        text-align: left;
      }
      .l38-search-dropdown[hidden] { display: none; }

      .l38-search-list {
        max-height: min(380px, 62vh);
        overflow-y: auto;
        scrollbar-width: thin;
      }
      .l38-search-list[hidden] { display: none; }

      .l38-search-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 9px 12px;
        border-radius: 12px;
        text-decoration: none;
        color: #14264a;
        transition: background-color 0.16s ease, color 0.16s ease;
        cursor: pointer;
      }

      .l38-search-item__icon {
        position: static !important;
        transform: none !important;
        pointer-events: none;
        flex: 0 0 18px;
        width: 18px;
        text-align: center;
        color: #1f5fbf !important;
        font-size: 16px;
        line-height: 1;
      }

      .l38-search-item__body {
        flex: 1 1 auto;
        min-width: 0;
      }

      .l38-search-item__title {
        font-family: var(--f-head, "e-Ukraine Head", system-ui, sans-serif);
        font-size: 14px;
        font-weight: 700;
        line-height: 1.3;
        color: #14264a;
        overflow-wrap: anywhere;
      }

      .l38-search-item__summary {
        margin-top: 2px;
        font-size: 12px;
        line-height: 1.35;
        color: #475569;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .l38-search-item__enter {
        position: static !important;
        transform: none !important;
        flex: 0 0 auto;
        font-size: 12px;
        color: #9aa8bd;
        transition: transform 0.2s ease, color 0.16s ease;
      }

      .l38-search-item:hover,
      .l38-search-item.is-active {
        background: #e8f1fc;
      }

      .l38-search-item:hover .l38-search-item__title,
      .l38-search-item.is-active .l38-search-item__title {
        color: #174a99;
      }

      .l38-search-item:hover .l38-search-item__enter,
      .l38-search-item.is-active .l38-search-item__enter {
        color: #1f5fbf;
        transform: translateX(2px) !important;
      }

      .l38-search-mark {
        background: rgba(244, 185, 40, 0.36);
        color: #14264a;
        padding: 0 2px;
        border-radius: 4px;
        font-weight: 800;
      }

      .l38-search-empty {
        padding: 16px 12px;
        text-align: center;
      }
      .l38-search-empty[hidden] { display: none; }

      .l38-search-empty__title {
        margin: 0;
        font-family: var(--f-head, "e-Ukraine Head", system-ui, sans-serif);
        font-size: 13.5px;
        font-weight: 700;
        color: #475569;
      }

      .l38-search-pulse {
        outline: 3px solid #1f5fbf;
        outline-offset: 4px;
        border-radius: 16px;
        transition: outline-color 0.4s ease;
      }

      /* High-contrast accessibility mode */
      html.a11y .l38-search-dropdown {
        border: 2px solid #030b18;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
        color: #030b18;
      }
      html.a11y .l38-search-item,
      html.a11y .l38-search-item__title,
      html.a11y .l38-search-empty__title {
        color: #030b18;
      }
      html.a11y .l38-search-item__summary {
        color: #050e1f;
      }
      html.a11y .l38-search-item:hover,
      html.a11y .l38-search-item.is-active {
        background: #e8f1fc;
        outline: 2px solid #030b18;
        outline-offset: -2px;
      }
      html.a11y .l38-search-mark {
        background: #fde047;
        color: #030b18;
      }

      @media (prefers-reduced-motion: reduce) {
        .l38-search-item,
        .l38-search-item__enter,
        .l38-search-pulse {
          transition: none;
        }
      }
    `;
    document.head.appendChild(style);
  };

  const clampDropdownPosition = (container, dropdown) => {
    dropdown.style.left = '';
    dropdown.style.right = '0';
    const rect = dropdown.getBoundingClientRect();
    const pad = 12;
    const vw = document.documentElement.clientWidth || window.innerWidth;
    if (rect.left < pad) {
      const containerRect = container.getBoundingClientRect();
      const targetLeft = Math.max(pad, vw - rect.width - pad);
      dropdown.style.right = 'auto';
      dropdown.style.left = `${Math.round(targetLeft - containerRect.left)}px`;
    } else if (rect.right > vw - pad) {
      const containerRect = container.getBoundingClientRect();
      const targetLeft = Math.max(pad, vw - rect.width - pad);
      dropdown.style.right = 'auto';
      dropdown.style.left = `${Math.round(targetLeft - containerRect.left)}px`;
    }
  };

  const scrollToSectionHint = (hint) => {
    if (!hint) return;
    if (hint.tabTarget) {
      const tabBtn = document.querySelector(`.bells__tab[data-target="${hint.tabTarget}"]`);
      if (tabBtn) tabBtn.click();
    }
    if (hint.sectionText) {
      const needles = [hint.sectionText.uk, hint.sectionText.en].filter(Boolean).map(s => s.toLowerCase());
      const headings = document.querySelectorAll('h1, h2, h3, h4, .card-main-title');
      for (let i = 0; i < headings.length; i++) {
        const text = (headings[i].textContent || '').toLowerCase();
        if (needles.some(n => text.includes(n))) {
          const target = headings[i].closest('section, .portal-section-card, .bells, .pinned-news') || headings[i];
          const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
          target.scrollIntoView({ behavior, block: 'start' });
          target.classList.add('l38-search-pulse');
          setTimeout(() => target.classList.remove('l38-search-pulse'), 1800);
          return;
        }
      }
    }
  };

  const applyPendingNavHint = () => {
    try {
      const raw = sessionStorage.getItem(NAV_HINT_KEY);
      if (!raw) return;
      sessionStorage.removeItem(NAV_HINT_KEY);
      const hint = JSON.parse(raw);
      requestAnimationFrame(() => scrollToSectionHint(hint));
    } catch (e) {}
  };

  const setupSearchInput = (input, instanceIdx, basePath) => {
    if (!input || input.dataset.l38SearchBound === '1') return;
    input.dataset.l38SearchBound = '1';
    const container = input.closest('.top__search, .topbar-search') || input.parentElement;
    const form = input.closest('form');
    const topbar = input.closest('.portal-topbar');
    if (!container) return;

    const listId = `l38-search-list-${instanceIdx}`;
    const statusId = `l38-search-status-${instanceIdx}`;

    input.setAttribute('autocomplete', 'off');
    input.setAttribute('spellcheck', 'false');
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-controls', listId);

    const statusEl = document.createElement('div');
    statusEl.id = statusId;
    statusEl.className = 'l38-sr-only';
    statusEl.setAttribute('role', 'status');
    statusEl.setAttribute('aria-live', 'polite');
    statusEl.setAttribute('aria-atomic', 'true');

    const dropdown = document.createElement('div');
    dropdown.className = 'l38-search-dropdown';
    dropdown.hidden = true;

    const listEl = document.createElement('div');
    listEl.id = listId;
    listEl.className = 'l38-search-list';
    listEl.setAttribute('role', 'listbox');

    const emptyEl = document.createElement('div');
    emptyEl.className = 'l38-search-empty';
    emptyEl.hidden = true;

    const emptyTitle = document.createElement('p');
    emptyTitle.className = 'l38-search-empty__title';
    emptyEl.appendChild(emptyTitle);

    dropdown.append(listEl, emptyEl);
    container.append(statusEl, dropdown);

    let activeIndex = -1;
    let renderedItems = [];
    let isOpen = false;

    const setActiveIndex = (idx) => {
      const options = listEl.querySelectorAll('[role="option"]');
      if (!options.length) {
        activeIndex = -1;
        input.removeAttribute('aria-activedescendant');
        return;
      }
      activeIndex = idx;
      options.forEach((opt, i) => {
        const selected = i === activeIndex;
        opt.classList.toggle('is-active', selected);
        opt.setAttribute('aria-selected', selected ? 'true' : 'false');
        if (selected) {
          input.setAttribute('aria-activedescendant', opt.id);
          opt.scrollIntoView({ block: 'nearest' });
        }
      });
      if (activeIndex < 0) {
        input.removeAttribute('aria-activedescendant');
      }
    };

    const openDropdown = () => {
      if (!isOpen) {
        isOpen = true;
        dropdown.hidden = false;
        input.setAttribute('aria-expanded', 'true');
        container.classList.add('is-search-open');
        if (topbar) topbar.classList.add('is-search-open');
      }
      clampDropdownPosition(container, dropdown);
    };

    const closeDropdown = () => {
      if (!isOpen && dropdown.hidden) return;
      isOpen = false;
      dropdown.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      container.classList.remove('is-search-open');
      if (topbar) topbar.classList.remove('is-search-open');
      activeIndex = -1;
    };

    const navigateToItem = (item) => {
      if (!item) return;
      const targetHref = basePath + item.url;
      closeDropdown();

      let samePage = false;
      let targetUrl = null;
      try {
        targetUrl = new URL(targetHref, window.location.href);
        samePage = targetUrl.protocol === window.location.protocol &&
          targetUrl.pathname.toLowerCase() === window.location.pathname.toLowerCase();
      } catch (e) {}

      if (samePage && targetUrl) {
        const hash = targetUrl.hash;
        if (hash) {
          const anchor = document.getElementById(hash.slice(1));
          if (window.location.hash !== hash) {
            try { history.pushState(null, '', hash); } catch (e) { window.location.hash = hash; }
          }
          if (anchor) {
            const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
            anchor.scrollIntoView({ behavior, block: 'start' });
          }
          if (item.tabTarget) {
            scrollToSectionHint({ tabTarget: item.tabTarget });
          }
        } else if (item.sectionText || item.tabTarget) {
          scrollToSectionHint({ tabTarget: item.tabTarget, sectionText: item.sectionText });
        } else {
          const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
          window.scrollTo({ top: 0, behavior });
        }
        return;
      }

      if (item.tabTarget || item.sectionText) {
        try {
          sessionStorage.setItem(NAV_HINT_KEY, JSON.stringify({
            tabTarget: item.tabTarget || null,
            sectionText: item.sectionText || null
          }));
        } catch (e) {}
      }
      window.location.href = targetHref;
    };

    const queryItems = (rawQuery, lang) => {
      const q = (rawQuery || '').trim();
      if (!q) {
        return SEARCH_INDEX.filter(it => it.quick);
      }
      return SEARCH_INDEX
        .map(it => ({ item: it, score: scoreItem(it, q, lang) }))
        .filter(entry => entry.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_RESULTS)
        .map(entry => entry.item);
    };

    const render = (rawQuery, shouldOpen = true) => {
      const lang = getLang();
      const copy = UI_COPY[lang] || UI_COPY.uk;
      const trimmed = (rawQuery || '').trim();
      const results = queryItems(trimmed, lang);

      renderedItems = results;
      listEl.setAttribute('aria-label', copy.listboxLabel);
      listEl.replaceChildren();

      if (!trimmed) {
        emptyEl.hidden = true;
        listEl.hidden = false;
        statusEl.textContent = getText('search_hint', lang);
      } else if (!results.length) {
        const noResText = getText('search_no_results', lang);
        listEl.hidden = true;
        emptyEl.hidden = false;
        emptyTitle.textContent = noResText;
        statusEl.textContent = noResText;
        if (shouldOpen) openDropdown();
        setActiveIndex(-1);
        return;
      } else {
        emptyEl.hidden = true;
        listEl.hidden = false;
        statusEl.textContent = copy.resultsCount(results.length);
      }

      results.forEach((item, idx) => {
        const data = item[lang] || item.uk;
        const link = document.createElement('a');
        link.id = `l38-search-opt-${instanceIdx}-${idx}`;
        link.className = 'l38-search-item';
        link.href = basePath + item.url;
        link.setAttribute('role', 'option');
        link.setAttribute('aria-selected', 'false');
        link.setAttribute('tabindex', '-1');

        const fiClass = item.icon && item.icon.startsWith('fi-') ? item.icon : 'fi-rr-search-alt';
        const iconSpan = document.createElement('span');
        iconSpan.className = `l38-search-item__icon fi ${fiClass}`;
        iconSpan.setAttribute('aria-hidden', 'true');

        const body = document.createElement('div');
        body.className = 'l38-search-item__body';

        const titleEl = document.createElement('div');
        titleEl.className = 'l38-search-item__title';
        appendHighlighted(titleEl, data.title, trimmed);

        const summaryEl = document.createElement('div');
        summaryEl.className = 'l38-search-item__summary';
        appendHighlighted(summaryEl, data.summary, trimmed);

        body.append(titleEl, summaryEl);

        const enterIcon = document.createElement('span');
        enterIcon.className = 'l38-search-item__enter fi fi-rr-angle-small-right';
        enterIcon.setAttribute('aria-hidden', 'true');

        link.append(iconSpan, body, enterIcon);

        link.addEventListener('mousedown', (e) => {
          e.preventDefault();
        });
        link.addEventListener('click', (e) => {
          e.preventDefault();
          navigateToItem(item);
        });
        link.addEventListener('mouseenter', () => {
          setActiveIndex(idx);
        });

        listEl.appendChild(link);
      });

      if (shouldOpen) openDropdown();
      setActiveIndex(trimmed && results.length ? 0 : -1);
    };

    const submitFirstOrActive = () => {
      const lang = getLang();
      const trimmed = input.value.trim();
      const currentList = renderedItems.length ? renderedItems : queryItems(trimmed, lang);
      if (!trimmed) {
        render('', true);
        return;
      }
      if (currentList.length) {
        const pick = currentList[activeIndex >= 0 && activeIndex < currentList.length ? activeIndex : 0];
        navigateToItem(pick);
      } else {
        render(input.value, true);
      }
    };

    input.addEventListener('focus', () => {
      render(input.value, true);
    });

    input.addEventListener('input', () => {
      render(input.value, true);
    });

    input.addEventListener('search', () => {
      render(input.value, document.activeElement === input);
    });

    input.addEventListener('keydown', (e) => {
      const options = listEl.querySelectorAll('[role="option"]');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!isOpen) render(input.value, true);
        const refreshed = listEl.querySelectorAll('[role="option"]');
        if (!refreshed.length) return;
        const next = activeIndex < 0 ? 0 : (activeIndex + 1) % refreshed.length;
        setActiveIndex(next);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!isOpen) render(input.value, true);
        const refreshed = listEl.querySelectorAll('[role="option"]');
        if (!refreshed.length) return;
        const prev = activeIndex <= 0 ? refreshed.length - 1 : activeIndex - 1;
        setActiveIndex(prev);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        submitFirstOrActive();
      } else if (e.key === 'Escape') {
        if (isOpen) {
          e.preventDefault();
          e.stopPropagation();
          closeDropdown();
        } else if (input.value) {
          input.value = '';
          statusEl.textContent = '';
        }
      } else if (e.key === 'Tab') {
        closeDropdown();
      } else if (e.key === 'Home' && isOpen && options.length) {
        e.preventDefault();
        setActiveIndex(0);
      } else if (e.key === 'End' && isOpen && options.length) {
        e.preventDefault();
        setActiveIndex(options.length - 1);
      }
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitFirstOrActive();
      });
    }

    container.addEventListener('focusout', (e) => {
      if (e.relatedTarget && container.contains(e.relatedTarget)) return;
      setTimeout(() => {
        if (!container.contains(document.activeElement)) {
          closeDropdown();
        }
      }, 120);
    });

    document.addEventListener('pointerdown', (e) => {
      if (!container.contains(e.target)) {
        closeDropdown();
      }
    });

    window.addEventListener('resize', () => {
      if (isOpen) clampDropdownPosition(container, dropdown);
    }, { passive: true });

    window.addEventListener('langchange', () => {
      if (isOpen || input.value.trim()) {
        render(input.value, isOpen);
      }
    });
  };

  const init = () => {
    injectStyles();
    const basePath = detectBasePath();
    const inputs = document.querySelectorAll('.top__search input[type="search"], .topbar-search input[type="search"]');
    inputs.forEach((input, idx) => setupSearchInput(input, idx, basePath));
    applyPendingNavHint();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
