(() => {
  'use strict';

  const STORAGE_KEY = 'l38-lang';
  const DEFAULT_LANG = 'uk';

  const translations = {
    uk: {
      // Common & Layout
      page_title_index: 'Ліцей №38 імені Івана Павловського — Полтава',
      brand_name: 'Ліцей №38',
      brand_sub: 'імені Івана Павловського',
      brand_city: 'м. Полтава',
      brand_badge: 'Ліцей №38 Полтава',
      nav_home: 'Головна',
      nav_about: 'Про ліцей',
      nav_education: 'Освітній процес',
      nav_projects: 'Проєктна діяльність',
      nav_students: 'Учням',
      nav_admissions: 'Батькам',
      nav_admissions_full: 'Вступ та батькам',
      nav_news: 'Новини',
      nav_public_info: 'Публічна інформація',
      nav_contacts: 'Контакти',
      sidebar_quote: 'Освіта — це свобода вибору і можливість змінити світ.',
      search_placeholder: 'Пошук...',
      top_bells: 'Розклад',
      a11y_btn: 'Доступність',
      a11y_title: 'Версія для людей з порушенням зору',
      a11y_aria: 'Збільшити шрифт і контраст',
      skip_to_content: 'Перейти до змісту',
      footer_motto: 'Ліцей №38 — разом до успіху!',
      footer_addr: 'вул. Юліана Матвійчука, 74, Полтава',
      footer_copy: 'Ліцей №38 м. Полтава',

      // Hero
      hero_eyebrow: 'Вас вітає',
      hero_title_html: '<span class="hero__mask hero__title-main"><span class="hero__reveal" style="--delay:.14s">Ліцей №38</span></span><span class="hero__mask hero__title-sub"><span class="hero__reveal" style="--delay:.23s">імені Івана</span></span><span class="hero__mask hero__title-sub"><span class="hero__reveal" style="--delay:.32s">Павловського</span></span>',
      hero_vision_label: 'Наша візія',
      hero_lead: 'Ліцей успішних щасливих учнів, умотивованих кваліфікованих педагогів та відкритих до співпраці батьків.',
      hero_btn_about: 'Публічна інформація',
      hero_btn_admit: 'Вступ 2027',
      hero_mission_label: 'Місія ліцею',
      hero_mission_text: '«Успішна дитина — щаслива родина.»',

      // Features
      feat_1_title: 'Якісна освіта',
      feat_1_desc: 'Сучасні методики та досвідчені вчителі',
      feat_2_title: 'Розвиток талантів',
      feat_2_desc: 'Наукові, творчі, спортивні можливості',
      feat_3_title: 'Дружня спільнота',
      feat_3_desc: 'Підтримка, повага, командна робота',
      feat_4_title: 'Патріотичне виховання',
      feat_4_desc: 'Любов до України та рідного міста',
      feat_5_title: 'Сучасна інфраструктура',
      feat_5_desc: 'Комфортні умови для навчання',
      feat_6_title: 'Особистісний розвиток',
      feat_6_desc: 'Кожен учень важливий',

      // News & Facebook Section
      news_title: 'Новини ліцею',
      news_subtitle: 'Офіційні події, досягнення учнів та щоденне життя ліцейної родини',
      news_fb_link: 'Facebook-сторінка',
      fb_widget_title: 'Офіційна стрічка Facebook',
      fb_widget_sub: 'Прямий ефір подій Полтавського ліцею №38',
      fb_fallback_title: 'Стрічка ліцею у Facebook',
      fb_fallback_desc: 'Фото, анонси та оголошення ліцейної спільноти публікуються на нашій офіційній сторінці у Facebook.',
      fb_fallback_btn: 'Відкрити у Facebook',
      community_badge: 'Медіа-простір',
      community_title: 'Приєднуйтесь до нашої спільноти',
      community_desc: 'Стежте за шкільним життям, дивіться відеозвіти заходів та отримуйте оперативні оголошення у зручних соцмережах.',
      comm_fb_sub: 'Офіційна сторінка',
      comm_yt_sub: 'Відеоархів & концерти',
      comm_tg_sub: 'Цифровий центр ліцею',
      pinned_heading: 'Важливі події та анонси',
      pinned_tag1: 'Подія',
      pinned_date1: '02 жовтня 2026',
      pinned_title1: 'День працівників освіти',
      pinned_desc1: 'Святковий концерт, теплі привітання від учнівського самоврядування та творчі виставки.',
      pinned_tag2: 'Олімпіади',
      pinned_date2: '28 вересня 2026',
      pinned_title2: 'Призові місця на міських олімпіадах',
      pinned_desc2: 'Ліцеїсти продемонстрували найвищий рівень знань з математики та фізики в міських змаганнях.',

      // Space Gallery Section
      space_title: 'Простір ліцею',
      space_more: 'Галерея',
      space_card1: 'Сучасні класи',
      space_card2: 'Нове обладнання',
      space_card3: 'Зони відпочинку',
      space_card4: 'Спортивний зал',
      admit_script: 'Тут<br>народжуються<br>мрії',
      admit_title: 'Вступ 2026',
      admit_desc: 'Дізнайтесь про умови вступу, перелік документів та важливі дати.',
      admit_btn: 'Детальніше',

      // Bells Schedule Section
      bells_title: 'Розклад дзвінків',
      bells_tab2a: '2–4 · І зміна',
      bells_tab2b: '2–4 · ІІ зміна',
      bells_tab3: '5–11 класи',
      bells_ruler_hint: 'Наведіть на шкалу, щоб перевірити будь-який час дня',
      live_state_init: 'Розклад дзвінків',
      live_sub_init: '1-й урок о 08:00',

      // Pages: About
      page_title_about: 'Про ліцей — Ліцей №38 імені Івана Павловського м. Полтава',
      about_badge: 'Візитна картка закладу',
      about_title: 'Про Ліцей №38',
      about_stat1_num: '1990',
      about_stat1_lbl: 'Рік заснування',
      about_stat2_num: '35+',
      about_stat2_lbl: 'Років традицій',
      about_stat3_num: '1711',
      about_stat3_lbl: 'Учнів ліцею',
      about_stat4_num: '97',
      about_stat4_lbl: 'Кваліфікованих вчителів',
      about_phil_title: 'Наша філософія',
      about_vision_h3: 'Наша візія',
      about_vision_p: 'Ліцей успішних щасливих учнів, умотивованих кваліфікованих педагогів та відкритих до плідної співпраці батьків.',
      about_mission_h3: 'Наша місія та девіз',
      about_mission_p_html: '<strong>«Успішна дитина — щаслива родина»</strong>. Ми створюємо умови, за яких кожен учень відчуває підтримку, розкриває свої таланти й вірить у власні сили.',
      about_patron_title: 'Іван Францович Павловський — почесне ім\'я ліцею',
      about_patron_p1: 'Іван Францович Павловський (1851–1922) — видатний український історик, архіваріус, дослідник минулого Полтавщини, педагог і громадський діяч.',
      about_patron_p2: 'Присвоєння імені вченого ліцею у 2024 році стало символом зв’язку академічних традицій Полтави з інноваційною шкільною освітою.',
      about_admin_title: 'Керівництво ліцею',
      about_req_title: 'Офіційні реквізити та благодійність',
      about_staff_title: 'Педагогічний колектив',
      about_staff_count: '9 методичних об\'єднань',
      about_staff_lead: 'У нашому ліцеї працюють 97 педагогічних працівників (зокрема 4 сумісники): кваліфікаційну категорію «спеціаліст вищої категорії» мають 51 учитель, «спеціаліст першої категорії» — 21, «спеціаліст другої категорії» — 18, «спеціаліст» — 6; педагогічне звання «вчитель-методист» — 21, «старший вчитель» — 9. Навчальний процес координується 9 фаховими кафедрами:',
      about_mo_lead: '<p>У нашому ліцеї працюють <strong>97</strong> педагогічних працівників (зокрема 4 сумісники): кваліфікаційну категорію «спеціаліст вищої категорії» мають <strong>51</strong> учитель, «спеціаліст першої категорії» — <strong>21</strong>, «спеціаліст другої категорії» — <strong>18</strong>, «спеціаліст» — <strong>6</strong>; педагогічне звання «вчитель-методист» — <strong>21</strong>, «старший вчитель» — <strong>9</strong>.</p><p>Навчальний процес координується <strong>9</strong> фаховими кафедрами:</p>',
      mo_photo_badge: 'Фото колективу',
      mo_view_stage: 'Інтерактивна вітрина',
      mo_view_grid: 'Усі 9 кафедр',
      mo_1_title: 'МО української мови та літератури',
      mo_1_desc: 'Плекаємо культуру рідного слова, літературну творчість і готуємо переможців мовних конкурсів імені П. Яцика та Т. Шевченка.',
      mo_2_title: 'МО іноземних мов',
      mo_2_desc: 'Формуємо вільне володіння європейськими мовами, комунікативну впевненість та участь у міжнародних освітніх проєктах.',
      mo_3_title: 'МО математики',
      mo_3_desc: 'Розвиваємо логічне й аналітичне мислення, забезпечуємо ґрунтовну профільну підготовку до НМТ, олімпіад та конкурсів МАН.',
      mo_4_title: 'МО інформатики',
      mo_4_desc: 'Навчаємо сучасного програмування, алгоритміки, кібербезпеки, робототехніки та роботи з цифровими технологіями в DLC.',
      mo_5_title: 'МО суспільно-гуманітарних наук',
      mo_5_desc: 'Досліджуємо історію України та рідної Полтавщини, виховуємо громадянську свідомість, правову культуру й критичне мислення.',
      mo_6_title: 'МО природничих дисциплін',
      mo_6_desc: 'Поєднуємо фундаментальну науку з лабораторними експериментами з фізики, хімії, біології, географії та екології.',
      mo_7_title: 'МО мистецтва та зарубіжної літератури',
      mo_7_desc: 'Відкриваємо скарби світової літератури, образотворчого та музичного мистецтва, розвиваючи естетичний смак і креативність.',
      mo_8_title: 'МО початкових класів та ГПД',
      mo_8_desc: 'Створюємо тепле, безпечне й натхненне середовище Нової української школи для молодших ліцеїстів початкової ланки.',
      mo_9_title: 'МО фізичної культури та захисту',
      mo_9_desc: 'Гартуємо здоров’я, командний дух, спортивну майстерність, навички домедичної допомоги та оборонної підготовки.',

      // Pages: Projects
      page_title_projects: 'Проєктна діяльність — Ліцей №38 м. Полтава',
      projects_badge: 'Профільна освіта в дії',
      projects_title: 'Проєктна та дослідницька діяльність',
      projects_desc: 'Ключова складова профільної освіти Ліцею №38: учнівські наукові дослідження МАН, інженерні та STEM-розробки, освітні ініціативи цифрового центру DLC та суспільні проєкти.',
      projects_hero_title: 'Від навчальної ідеї до реального проєкту й наукового захисту',
      projects_hero_lead: 'У Ліцеї №38 імені Івана Павловського проєктне навчання об’єднує знання з профільних дисциплін із практичною роботою в команді. Учні 5–11 класів готують власні дослідження під керівництвом викладачів кафедр, презентують інженерні й ІТ-рішення на базі центру DLC та захищають наукові праці у всеукраїнських конкурсах.',

      // Pages: Education
      page_title_education: 'Освітній процес — Ліцей №38 м. Полтава',
      edu_badge: 'Організація навчання',
      edu_title: 'Освітній процес',
      edu_desc: 'Розклад дзвінків, форми здобуття освіти, критерії оцінювання, STEM-освіта, атестація та підготовка до випробувань.',
      edu_shifts_title: 'Режим роботи та розклад дзвінків',
      edu_mode_tag: 'Змішана форма навчання',
      edu_shift_schedule: 'Змінність занять:',
      edu_shift_1: '5–11 класи: I зміна (ранкова)',
      edu_shift_2: '2–4 класи: I та II зміни за розкладом',
      edu_gpd_title: 'Група продовженого дня:',
      edu_gpd_hours: 'Робота ГПД: 12:00 – 18:00',
      edu_gpd_desc: 'Харчування, прогулянки, розвиваючі заняття',
      edu_lib_title: 'Бібліотека ліцею:',
      edu_lib_hours: 'Графік роботи: 08:00 – 17:00',
      edu_lib_desc: 'Читальна зала та медіатека',
      edu_lesson_schedule: 'Графік уроків:',
      edu_forms_h2: 'Доступні форми навчання',
      edu_form1_title: 'Очна та змішана форма',
      edu_form1_desc: 'Поєднання очних занять у спеціально обладнаних кабінетах із безпечним укриттям та синхронного онлайн-навчання.',
      edu_form2_title: 'Дистанційна форма',
      edu_form2_desc: 'Організація навчального процесу на базі хмарних платформ Google Workspace for Education для учнів, які перебувають за межами міста.',
      edu_form3_title: 'Сімейна (домашня) та екстернат',
      edu_form3_desc: 'Індивідуальна освітня траєкторія з проходженням обов’язкового семестрового та річного оцінювання вчителями ліцею.',
      edu_criteria_h2: 'Критерії оцінювання навчальних досягнень',
      edu_criteria_desc: 'Оцінювання навчальних досягнень учнів здійснюється за 12-бальною шкалою та рівневим підходом відповідно до рекомендацій Міністерства освіти і науки України (зокрема наказу МОН України від 02.08.2024 № 1093 для Нової української школи та чинних критеріїв для старшої профільної школи):',
      edu_dlc_h2: 'Цифровий освітній центр (DLC) та STEM',
      edu_dlc_tag: 'Інноваційний простір',
      edu_dlc_p1: '<strong>DLC (Digital Learning Center)</strong> у Ліцеї №38 — це сучасний високотехнологічний хаб для школярів, обладнаний сучасною комп’ютерною технікою, робототехнічними наборами та інтерактивними панелями.',
      edu_dlc_p2: 'Тут учні мають змогу надолужувати освітні втрати, готувати проєкти, опановувати програмування та брати участь у тренінгах із медіаграмотності.',
      edu_dlc_btn: 'Телеграм-канал DLC центру',
      edu_atest_h2: 'Атестація педагогічних працівників',
      edu_atest_desc: 'Офіційні графіки засідань атестаційної комісії, списки педагогічних працівників, які підлягають черговій та позачерговій атестації, та матеріали підвищення кваліфікації:',
      edu_atest_link: 'Матеріали атестації та курсів підвищення кваліфікації',
      edu_atest_sub: 'Накази, графіки та протоколи атестаційної комісії (Google Drive)',

      // Pages: Public Info
      page_title_public: 'Публічна інформація — Ліцей №38 м. Полтава',
      pub_badge: 'Ст. 30 ЗУ «Про освіту»',
      pub_title: 'Прозорість та інформаційна відкритість',
      pub_desc: 'Повний перелік нормативних документів, фінансових звітів, статуту, освітніх програм та реєстр обґрунтувань публічних закупівель закладу.',
      pub_drive_title: 'Офіційні документи та звіти (Google Drive)',
      pub_doc1_title: 'Установчі документи',
      pub_doc1_meta: 'Статут ліцею, ліцензія, структура (Google Drive)',
      pub_doc2_title: 'Кошторис та фінанси',
      pub_doc2_meta: 'Фінансові звіти, надходження та використання коштів',
      pub_doc3_title: 'Річний звіт та моніторинг',
      pub_doc3_meta: 'Звіт директора, результати якості освіти',
      pub_doc4_title: 'Освітні програми',
      pub_doc4_meta: 'Навчальні плани та профільні програми',
      pub_doc5_title: 'Забезпечення підручниками',
      pub_doc5_meta: 'Перелік електронних та друкованих підручників',
      pub_doc6_title: 'Матеріально-технічна база',
      pub_doc6_meta: 'Презентація інфраструктури та кабінетів',
      pub_prozorro_title: 'Державні закупівлі — Реєстр обґрунтувань 2026',
      pub_prozorro_law: 'Відповідно до постанови КМУ №710',
      pub_prozorro_desc: 'Обґрунтування технічних та якісних характеристик предмета закупівлі, розміру бюджетного призначення та очікуваної вартості відповідно до п. 4¹ постанови КМУ від 11.10.2016 № 710:',
      pub_safe_title: 'Безпечне освітнє середовище та інклюзія',
      pub_safe_c1_title: 'Протидія булінгу (Стоп-булінг)',
      pub_safe_c1_desc: 'Порядок реагування на випадки цькування, план заходів щодо запобігання та протидії насильству в ліцеї.',
      pub_safe_c1_hotline: 'Гаряча лінія: 116 111 / 1545',
      pub_safe_c2_title: 'Умови доступності (Інклюзія)',
      pub_safe_c2_desc: 'Вхід до будівлі обладнано пандусом з нормативним ухилом, дверні отвори забезпечують безперешкодний рух осіб на кріслах колісних.',
      pub_safe_c2_badge: 'Заклад доступний для маломобільних груп',
      pub_safe_c3_title: 'Мова освітнього процесу',
      pub_safe_c3_desc: 'Відповідно до ст. 7 Закону України «Про освіту», мовою освітнього процесу в Комунальному закладі «Полтавський ліцей №38» є державна українська мова.',

      // Pages: Admissions
      page_title_admissions: 'Вступ та батькам — Ліцей №38 м. Полтава',
      admissions_badge: 'Приймальна кампанія',
      admissions_title: 'Вступ та інформація для батьків',
      admissions_desc: 'Профільний набір до 10-х класів, перелік необхідних документів, офіційні пам\'ятки для батьківської спільноти та безпекові умови в ліцеї.',
      admit_promo_tag: 'Профільна освіта · 2027/2028 н.р.',
      admit_promo_title: 'Вступна кампанія до 10-х профільних класів',
      admit_promo_desc: 'Комунальний заклад «Полтавський ліцей №38 імені Івана Павловського Полтавської міської ради» здійснює набір випускників 9-х класів до 10-х академічних профільних класів, а також зарахування учнів за переведенням за наявності вільних місць. Освітній процес поєднує поглиблене вивчення профільних предметів, дослідницьку роботу в МАН та підготовку до НМТ.',
      admit_promo_btn10: 'Профілі 10-х класів',
      admit_g10_title: 'Профільні напрями старшої школи (10–11 класи)',
      admit_g10_desc: 'У старшій школі Ліцею №38 організовано профільне навчання за академічними спрямуваннями:',
      admit_g10_math_title: 'Математичний профіль',
      admit_g10_math_desc: 'Поглиблене вивчення алгебри, геометрії, інформатики, програмування та практичних STEM-проєктів на базі DLC.',
      admit_g10_phil_title: 'Філологічний профіль',
      admit_g10_phil_desc: 'Поглиблене вивчення української мови, літератури та англійської мови, академічне письмо й міжнародні проєкти.',
      admit_g10_sci_title: 'Історичний профіль',
      admit_g10_sci_desc: 'Поглиблене вивчення історії України, всесвітньої історії, громадянської освіти й правознавства, дослідницька робота в МАН та підготовка до НМТ.',
      admit_safe_title: 'Безпека: Укриття та електропостачання',
      admit_safe_tag: 'Пріоритет №1',
      admit_safe_c1_title: 'Облаштоване укриття',
      admit_safe_c1_desc: 'Ліцей має сертифіковане укриття з вентиляцією, двома евакуаційними виходами, санвузлами, запасом питної води та медикаментів.',
      admit_safe_c2_title: 'Аварійне живлення',
      admit_safe_c2_desc: 'Забезпечено портативними зарядними станціями та автономними лампами для стабільного освітлення коридорів, санвузлів та укриття.',

      // Pages: Students
      page_title_students: 'Учням — Ліцей №38 м. Полтава',
      students_badge: 'Шкільне життя',
      students_title: 'Простір учнівського життя',
      students_desc: 'Самоврядування, сучасний цифровий освітній центр DLC, творчі студії, олімпіади та психологічна підтримка ліцеїстів.',
      students_search_ph: 'Пошук гуртків, активностей, порад...',
      students_top_contact: 'Зв’язок',
      students_dlc_badge: 'Інноваційний хаб',
      students_dlc_title: 'DLC — Цифровий Освітній Центр Ліцею №38',
      students_dlc_desc: 'Сучасний простір для навчання, творчості, неформальної освіти та якісного відпочинку школярів. Центр оснащений сучасними лептопами, інтерактивними панелями та швидкісним інтернетом, де учні можуть виконувати проєкти, відвідувати майстер-класи та тренінги.',
      students_dlc_c1_title: 'Цифрова грамотність',
      students_dlc_c1_desc: 'Основи програмування, робота з ШІ-інструментами, хмарними сервісами та медіаграмотність.',
      students_dlc_c2_title: 'Клуби настільних ігор',
      students_dlc_c2_desc: 'Розвиток критичного мислення, командної взаємодії та інтелектуальні турніри після уроків.',
      students_dlc_c3_title: 'Психоемоційне розвантаження',
      students_dlc_c3_desc: 'Арт-терапевтичні заняття, тренінги зі стресостійкості та підтримка ментального здоров’я.',
      students_gov_title: 'Учнівське самоврядування',
      students_gov_badge: 'Голос учнів',
      students_gov_desc: 'Учнівський парламент Ліцею №38 — це команда лідерів, яка представляє інтереси учнівського колективу, бере участь у плануванні ліцейських подій, благодійних ярмарків, культурних та спортивних ініціатив.',
      students_gov_c1_title: 'Президентська рада',
      students_gov_c1_desc: 'Координація взаємодії з дирекцією ліцею та педагогічною радою, відстоювання прав учнів.',
      students_gov_c2_title: 'Волонтерський корпус',
      students_gov_c2_desc: 'Організація регулярних зборів на підтримку ЗСУ, допомога військовим шпиталям та тваринам.',
      students_gov_c3_title: 'Медіа-центр ліцею',
      students_gov_c3_desc: 'Висвітлення подій шкільного життя в соцмережах, фоторепортажі та інтерв’ю з переможцями конкурсів.',
      students_clubs_title: 'Творчі студії та позакласна діяльність',
      students_clubs_tag: 'Розвиток талантів',
      students_club1_title: 'Вокальна студія',
      students_club1_desc: 'Участь у міських та всеукраїнських пісенних фестивалях, розвиток слуху та сценічної майстерності.',
      students_club2_title: 'Спортивні секції',
      students_club2_desc: 'Волейбол, баскетбол, настільний теніс та шахи на базі фізкультурно-спортивної зали ліцею.',
      students_club3_title: 'Образотворче мистецтво',
      students_club3_desc: 'Живопис, графіка, декоративно-прикладне мистецтво та оформлення виставок до святкових дат.',
      students_club4_title: 'Робототехніка та STEM',
      students_club4_desc: 'Конструювання, схемотехніка, алгоритміка та підготовка до змагань на базі DLC.',
      students_man_title: 'Олімпіади та Мала академія наук (МАН)',
      students_man_badge: 'Інтелектуальні вершини',
      students_man_desc: 'Ліцей №38 щороку посідає високі сходинки в рейтингу результативності участі у Всеукраїнських учнівських олімпіадах та конкурсі-захисті науково-дослідницьких робіт МАН України.',
      students_man_card_title: 'Результати олімпіад та МАН за поточний рік',
      students_man_card_desc: 'Список переможців II (міського) та III (обласного) етапів олімпіад і конкурсів МАН.',
      students_man_btn: 'Переглянути протоколи',
      olympiads_results_btn: 'Результати',
      students_psy_title: 'Психологічна служба та безпечне середовище',
      students_psy_tag: 'Стоп Булінг',
      students_psy_c1_title: 'Протидія булінгу та насиллю',
      students_psy_c1_desc: 'Якщо ви стали свідком або жертвою цькування, ви не самотні! Повідомте класного керівника, шкільного психолога або дирекцію закладу конфіденційно.',
      students_psy_c1_link: 'Порядок подання та розгляду заяв про булінг →',
      students_psy_c2_title: 'Консультації психолога та соцпедагога',
      students_psy_c2_desc: 'Індивідуальні бесіди щодо адаптації до школи, подолання тривожності, профорієнтації випускників та взаєморозуміння з однолітками.',
      students_psy_c2_room: 'Кабінет психолога: 2 поверх (щодня 08:30 – 16:00)',

      // Pages: Contacts
      page_title_contacts: 'Контакти — Ліцей №38 м. Полтава',
      contacts_title: 'Контактна інформація',
      contacts_desc: 'Зв’язок з адміністрацією, канцелярією та педагогічним колективом Ліцею №38 імені Івана Павловського.',
      contacts_search_ph: 'Пошук контактів, графіка прийому...',
      contacts_c1_title: 'Адреса ліцею',
      contacts_c1_val: '36014, Україна, м. Полтава, вул. Юліана Матвійчука, 74',
      contacts_c1_old: '(колишня вул. Пушкіна)',
      contacts_c2_title: 'Телефони',
      contacts_c2_reception: 'Приймальня:',
      contacts_c2_duty: 'Черговий:',
      contacts_c2_hours: 'Пн–Пт: 08:00 – 17:00',
      contacts_c3_title: 'Електронна пошта',
      contacts_c3_desc: 'Офіційне листування та звернення громадян',
      contacts_hours_title: 'Графік прийому громадян',
      contacts_h_dir_role: 'Директор ліцею',
      contacts_h_dir_name: 'Веркалець Тетяна Ярославівна',
      contacts_h_dir_time: 'Понеділок: 14:00 – 17:00 | Четвер: 09:00 – 12:00',
      contacts_h_dep_role: 'Заступники директора ліцею',
      contacts_h_dep_name: 'ЗДНВР — Носуля Богдан Миколайович, Артюшенко В. В., Сич О. В. · ЗДВР — Корнієнко Жанна Анатоліївна · ЗДГЧ — Нестеренко Ольга Миколаївна',
      contacts_h_dep_name_html: 'ЗДНВР — Носуля Богдан Миколайович, Артюшенко В. В., Сич О. В.<br>ЗДВР — Корнієнко Жанна Анатоліївна · ЗДГЧ — Нестеренко Ольга Миколаївна',
      contacts_h_dep_time: 'Вівторок: 10:00 – 13:00 | П’ятниця: 14:00 – 16:30',
      contacts_h_sec_role: 'Канцелярія та видача довідок',
      contacts_h_sec_name: 'Секретар закладу',
      contacts_h_sec_time: 'Пн–Пт: 09:00 – 16:00 (перерва 12:30 – 13:00)',
      contacts_reception_note: 'Прийом громадян відбувається за попереднім записом / домовленістю.',
      contacts_form_title: 'Зворотний зв’язок',
      contacts_lbl_name: 'Ваше ім’я та прізвище *',
      contacts_lbl_phone: 'Телефон *',
      contacts_lbl_email: 'E-mail',
      contacts_lbl_topic: 'Тема звернення',
      contacts_opt_1: 'Вступ до 10-х профільних класів або переведення',
      contacts_opt_2: 'Отримання довідки з місця навчання',
      contacts_opt_3: 'Організація освітнього процесу та розклад',
      contacts_opt_4: 'Співпраця та благодійна допомога',
      contacts_opt_5: 'Інше питання',
      contacts_lbl_msg: 'Повідомлення *',
      contacts_msg_ph: 'Напишіть ваше повідомлення тут...',
      contacts_send_btn: 'Надіслати звернення',
      contacts_required_note: '* — обов\'язкові поля',
      contacts_form_success: 'Дякуємо! Ваше звернення надіслано. Ми зв’яжемося з вами найближчим часом.',
      contacts_map_title: 'Як до нас дістатися',
      contacts_map_tag: 'Зупинки громадського транспорту',
      contacts_routes_title: 'Маршрути транспорту',
      contacts_routes_trolley: 'Тролейбуси: №1, №4, №12 (зупинка «вул. Юліана Матвійчука» або «Парк Перемоги»).',
      contacts_routes_minibus: 'Маршрутні таксі: міські маршрути сполучення «Центр — Сади-1, 2», «Південний вокзал — Алмазний».',
      contacts_entrance_tip: 'Центральний вхід до ліцею розташований з боку <strong>вул. Капітана Володимира Кісельова</strong> та облаштований пандусом і кнопкою виклику чергового.',
      scroll_top_aria: 'Повернутися нагору'
    },

    en: {
      // Common & Layout
      page_title_index: 'Poltava Ivan Pavlovskyi Lyceum 38',
      brand_name: 'Poltava Ivan Pavlovskyi Lyceum 38',
      brand_sub: '',
      brand_city: '',
      brand_badge: 'Poltava Ivan Pavlovskyi Lyceum 38',
      nav_home: 'Home',
      nav_about: 'About Us',
      nav_education: 'Academics',
      nav_projects: 'Project Activity',
      nav_students: 'For Students',
      nav_admissions: 'Parents',
      nav_admissions_full: 'Admissions & Parents',
      nav_news: 'News',
      nav_public_info: 'Public Info',
      nav_contacts: 'Contacts',
      sidebar_quote: 'Education is the freedom of choice and the power to change the world.',
      search_placeholder: 'Search...',
      top_bells: 'Schedule',
      a11y_btn: 'Accessibility',
      a11y_title: 'High contrast and accessibility mode',
      a11y_aria: 'Increase font size and contrast',
      skip_to_content: 'Skip to content',
      footer_motto: 'Lyceum No. 38 — together towards success!',
      footer_addr: '74 Yuliana Matviychuka St., Poltava, Ukraine',
      footer_copy: 'Lyceum No. 38 Poltava',

      // Hero
      hero_eyebrow: 'Welcome to',
      hero_title_html: '<span class="hero__mask hero__title-main"><span class="hero__reveal" style="--delay:.14s">Lyceum №38</span></span><span class="hero__mask hero__title-sub"><span class="hero__reveal" style="--delay:.23s">named after Ivan</span></span><span class="hero__mask hero__title-sub"><span class="hero__reveal" style="--delay:.32s">Pavlovskyi</span></span>',
      hero_vision_label: 'Our Vision',
      hero_lead: 'A lyceum of successful and happy students, motivated qualified teachers, and parents open to fruitful cooperation.',
      hero_btn_about: 'Public Information',
      hero_btn_admit: 'Admissions 2027',
      hero_mission_label: 'Lyceum Mission',
      hero_mission_text: '«A successful child — a happy family.»',

      // Features
      feat_1_title: 'Quality Education',
      feat_1_desc: 'Modern methodology and highly experienced teachers',
      feat_2_title: 'Talent Growth',
      feat_2_desc: 'Academic, creative and athletic opportunities',
      feat_3_title: 'Friendly Community',
      feat_3_desc: 'Mutual support, respect and team spirit',
      feat_4_title: 'Patriotic Spirit',
      feat_4_desc: 'Dedication to Ukraine and our home city',
      feat_5_title: 'Modern Facilities',
      feat_5_desc: 'Comfortable environment for effective learning',
      feat_6_title: 'Personal Development',
      feat_6_desc: 'Every single student matters and thrives',

      // News & Facebook Section
      news_title: 'Lyceum News',
      news_subtitle: 'Official events, student accomplishments and daily life of our school family',
      news_fb_link: 'Facebook Page',
      fb_widget_title: 'Official Facebook Feed',
      fb_widget_sub: 'Live updates from Poltava Lyceum No. 38',
      fb_fallback_title: 'The lyceum on Facebook',
      fb_fallback_desc: 'Photos, announcements and news from our lyceum community are posted on our official Facebook page.',
      fb_fallback_btn: 'Open on Facebook',
      community_badge: 'Media Space',
      community_title: 'Join Our Community',
      community_desc: 'Stay tuned to school life, watch video reports and get instant announcements on our official channels.',
      comm_fb_sub: 'Official Facebook page',
      comm_yt_sub: 'Video archive & concerts',
      comm_tg_sub: 'Lyceum Digital Center',
      pinned_heading: 'Featured Events & Announcements',
      pinned_tag1: 'Event',
      pinned_date1: 'October 02, 2026',
      pinned_title1: "Teacher's Day Celebration",
      pinned_desc1: 'Festive concert, warm greetings from the student council and art exhibitions.',
      pinned_tag2: 'Olympiads',
      pinned_date2: 'September 28, 2026',
      pinned_title2: 'Top Ranks in City Science Olympiads',
      pinned_desc2: 'Lyceum students demonstrated top knowledge in mathematics and physics at city competitions.',

      // Space Gallery Section
      space_title: 'Lyceum Space',
      space_more: 'Gallery',
      space_card1: 'Modern Classrooms',
      space_card2: 'New Equipment',
      space_card3: 'Lounge Zones',
      space_card4: 'Gymnasium',
      admit_script: 'Where<br>dreams<br>are born',
      admit_title: 'Admissions 2026',
      admit_desc: 'Learn about admission conditions, required documents and key dates.',
      admit_btn: 'Details',

      // Bells Schedule Section
      bells_title: 'Bell Schedule',
      bells_tab2a: 'Grades 2–4 · Shift I',
      bells_tab2b: 'Grades 2–4 · Shift II',
      bells_tab3: 'Grades 5–11',
      bells_ruler_hint: 'Hover along the timeline to inspect any moment of the day',
      live_state_init: 'Bell Schedule',
      live_sub_init: 'Lesson 1 at 08:00',

      // Pages: About
      page_title_about: 'About Us — Ivan Pavlovsky Lyceum No. 38 Poltava',
      about_badge: 'School Profile',
      about_title: 'About Lyceum No. 38',
      about_desc: 'Municipal Institution "Poltava Lyceum No. 38 named after Ivan Pavlovsky of Poltava City Council" is a space for successful children, open educators, and happy families.',
      about_stat1_num: '1990',
      about_stat1_lbl: 'Year of Foundation',
      about_stat2_num: '35+',
      about_stat2_lbl: 'Years of Tradition',
      about_stat3_num: '1711',
      about_stat3_lbl: 'Enrolled Students',
      about_stat4_num: '97',
      about_stat4_lbl: 'Qualified Teachers',
      about_phil_title: 'Our Philosophy',
      about_vision_h3: 'Our Vision',
      about_vision_p: 'A lyceum of successful, happy students, motivated, qualified educators, and parents open to productive partnership.',
      about_mission_h3: 'Our Mission & Motto',
      about_mission_p_html: '<strong>«A successful child — a happy family»</strong>. We foster an environment where every student feels supported, develops their unique talents, and believes in their potential.',
      about_patron_title: 'Patron of the School — Ivan Frantsovych Pavlovsky',
      about_patron_p1: 'Ivan Frantsovych Pavlovsky (1851–1922) was an eminent Ukrainian historian, archivist, researcher of Poltava regional heritage, educator and public figure.',
      about_patron_p2: 'Naming the lyceum in his honor in 2024 represents the deep connection between Poltava academic traditions and modern innovative school education.',
      about_admin_title: 'School Administration',
      about_req_title: 'Official Requisites & Charitable Support',
      about_staff_title: 'Teaching Staff',
      about_staff_count: '9 Methodological Departments',
      about_staff_lead: 'Our lyceum employs 97 educators (including 4 part-time teachers): 51 hold the Highest Qualification Category, 21 — First Category, 18 — Second Category, and 6 — Specialist; 21 hold the title "Methodologist Teacher" and 9 — "Senior Teacher". The educational process is coordinated by 9 specialized departments:',
      about_mo_lead: '<p>Our lyceum employs <strong>97</strong> educators (including 4 part-time teachers): <strong>51</strong> hold the Highest Qualification Category, <strong>21</strong> — First Category, <strong>18</strong> — Second Category, and <strong>6</strong> — Specialist; <strong>21</strong> hold the title "Methodologist Teacher" and <strong>9</strong> — "Senior Teacher".</p><p>The educational process is coordinated by <strong>9</strong> specialized departments:</p>',
      mo_photo_badge: 'Department Photo',
      mo_view_stage: 'Interactive Showcase',
      mo_view_grid: 'All 9 Departments',
      mo_1_title: 'Dept. of Ukrainian Language & Literature',
      mo_1_desc: 'Cultivating native language excellence, literary creativity, and preparing winners of national language competitions.',
      mo_2_title: 'Dept. of Foreign Languages',
      mo_2_desc: 'Building fluency in European languages, communicative confidence, and international educational partnerships.',
      mo_3_title: 'Dept. of Mathematics',
      mo_3_desc: 'Developing logical and analytical thinking, providing in-depth preparation for NMT exams, Olympiads, and JAS research.',
      mo_4_title: 'Dept. of Computer Science',
      mo_4_desc: 'Teaching modern programming, algorithms, cybersecurity, robotics, and digital skills in our DLC hub.',
      mo_5_title: 'Dept. of Social Sciences & Humanities',
      mo_5_desc: 'Exploring the history of Ukraine and Poltava region, fostering civic awareness, legal culture, and critical thinking.',
      mo_6_title: 'Dept. of Natural Sciences',
      mo_6_desc: 'Combining fundamental science with hands-on laboratory experiments in physics, chemistry, biology, geography, and ecology.',
      mo_7_title: 'Dept. of Arts & World Literature',
      mo_7_desc: 'Discovering masterpieces of world literature, fine arts, and music while nurturing creativity and aesthetic appreciation.',
      mo_8_title: 'Dept. of Primary School & Aftercare',
      mo_8_desc: 'Creating a warm, safe, and inspiring New Ukrainian School environment for our primary school students.',
      mo_9_title: 'Dept. of Physical Education & Defense',
      mo_9_desc: 'Strengthening physical health, team spirit, athletic excellence, first-aid skills, and defense readiness.',

      // Pages: Projects
      page_title_projects: 'Project Activity — Lyceum No. 38 Poltava',
      projects_badge: 'Profile Education in Action',
      projects_title: 'Project & Research Activity',
      projects_desc: 'Core pillar of profile education at Lyceum No. 38: JAS student research, engineering & STEM prototypes, Digital Learning Center (DLC) initiatives, and civic projects.',
      projects_hero_title: 'From Academic Ideas to Real-World Prototypes & Research Defense',
      projects_hero_lead: 'At Ivan Pavlovsky Lyceum No. 38, project-based learning unites specialized subject mastery with hands-on teamwork. Students in Grades 5–11 conduct research mentored by department faculty, build engineering and IT solutions at the DLC hub, and defend papers in national competitions.',

      // Pages: Education
      page_title_education: 'Academics — Lyceum No. 38 Poltava',
      edu_badge: 'Academic Organization',
      edu_title: 'Academic Process',
      edu_desc: 'Bell schedule, forms of education, assessment criteria, STEM education, state certification and exam preparation.',
      edu_shifts_title: 'Working Hours & Bell Schedule',
      edu_mode_tag: 'Blended Learning Mode',
      edu_shift_schedule: 'Shift Schedule:',
      edu_shift_1: 'Grades 5–11: 1st shift (morning)',
      edu_shift_2: 'Grades 2–4: 1st & 2nd shifts',
      edu_gpd_title: 'Extended Day Group (Aftercare):',
      edu_gpd_hours: 'Hours: 12:00 – 18:00',
      edu_gpd_desc: 'Meals, outdoor walks, developmental activities',
      edu_lib_title: 'Lyceum Library:',
      edu_lib_hours: 'Working hours: 08:00 – 17:00',
      edu_lib_desc: 'Reading hall and media library',
      edu_lesson_schedule: 'Daily Lesson Schedule:',
      edu_forms_h2: 'Available Forms of Education',
      edu_form1_title: 'In-Person & Blended Learning',
      edu_form1_desc: 'A combination of in-person classes in certified classrooms with safety shelters and synchronous online lessons.',
      edu_form2_title: 'Distance Learning',
      edu_form2_desc: 'Organization of the educational process powered by Google Workspace for Education for remote students.',
      edu_form3_title: 'Homeschooling & External Studies',
      edu_form3_desc: 'Personalized educational track with mandatory semester and annual assessments by lyceum teachers.',
      edu_criteria_h2: 'Academic Achievement Assessment Criteria',
      edu_criteria_desc: 'Student academic achievement is assessed on a 12-point scale in accordance with the guidelines of the Ministry of Education and Science of Ukraine (including MES Order No. 1093 dated August 2, 2024 for the New Ukrainian School and profile high school criteria):',
      edu_dlc_h2: 'Digital Learning Center (DLC) & STEM',
      edu_dlc_tag: 'Innovation Space',
      edu_dlc_p1: '<strong>DLC (Digital Learning Center)</strong> at Lyceum No. 38 is a modern high-tech hub for students equipped with computers, robotics kits, and interactive displays.',
      edu_dlc_p2: 'Here students catch up on learning gaps, prepare projects, learn programming, and attend media literacy workshops.',
      edu_dlc_btn: 'DLC Center Telegram Channel',
      edu_atest_h2: 'Teacher Certification',
      edu_atest_desc: 'Official schedules of certification commission meetings, lists of teachers undergoing regular and extraordinary certification, and professional development materials:',
      edu_atest_link: 'Teacher Certification & Professional Development Materials',
      edu_atest_sub: 'Orders, schedules and protocols of the certification commission (Google Drive)',

      // Pages: Public Info
      page_title_public: 'Public Information — Lyceum No. 38 Poltava',
      pub_badge: 'Art. 30 Law of Ukraine On Education',
      pub_title: 'Transparency & Public Accountability',
      pub_desc: 'Complete collection of normative documents, financial statements, school charter, educational programs and public procurement justification registry.',
      pub_drive_title: 'Official Documents & Reports (Google Drive)',
      pub_doc1_title: 'Constituent Documents',
      pub_doc1_meta: 'School charter, license, structure (Google Drive)',
      pub_doc2_title: 'Budget & Finances',
      pub_doc2_meta: 'Financial statements, revenue and fund usage',
      pub_doc3_title: 'Annual Report & Monitoring',
      pub_doc3_meta: 'Principal’s report, educational quality results',
      pub_doc4_title: 'Educational Programs',
      pub_doc4_meta: 'Curricula and specialized tracks',
      pub_doc5_title: 'Textbook Provision',
      pub_doc5_meta: 'List of electronic and print textbooks',
      pub_doc6_title: 'Facilities & Equipment',
      pub_doc6_meta: 'Overview of infrastructure and classrooms',
      pub_prozorro_title: 'Public Procurement — Justification Registry 2026',
      pub_prozorro_law: 'Pursuant to Resolution No. 710 of the CMU',
      pub_prozorro_desc: 'Technical and quality specifications, budget allocations, and expected values pursuant to CMU Resolution No. 710:',
      pub_safe_title: 'Safe Educational Environment & Inclusion',
      pub_safe_c1_title: 'Anti-Bullying Prevention',
      pub_safe_c1_desc: 'Response procedure for bullying incidents, violence prevention and intervention action plan.',
      pub_safe_c1_hotline: 'Hotline: 116 111 / 1545',
      pub_safe_c2_title: 'Accessibility Conditions (Inclusion)',
      pub_safe_c2_desc: 'Entrance equipped with a ramp, wide doorways ensure unobstructed movement for wheelchair users.',
      pub_safe_c2_badge: 'Facility accessible for persons with reduced mobility',
      pub_safe_c3_title: 'Language of Instruction',
      pub_safe_c3_desc: 'According to Art. 7 of the Law of Ukraine On Education, the language of the educational process is the state Ukrainian language.',

      // Pages: Admissions
      page_title_admissions: 'Admissions & Parents — Lyceum No. 38 Poltava',
      admissions_badge: 'Admissions Campaign',
      admissions_title: 'Admissions & Information for Parents',
      admissions_desc: 'Profile enrollment for 10th grades, required documents, official guidelines for parents, and campus safety.',
      admit_promo_tag: 'Profile Education · 2027/2028',
      admit_promo_title: 'Admissions to 10th Profile Grades',
      admit_promo_desc: 'Poltava Ivan Pavlovskyi Lyceum No. 38 enrolls 9th-grade graduates into specialized 10th academic profile classes, as well as transfer students subject to available seats. Our program combines advanced coursework, JAS research, and NMT preparation.',
      admit_promo_btn10: '10th Grade Profiles',
      admit_g10_title: 'Upper Secondary Profile Tracks (Grades 10–11)',
      admit_g10_desc: 'In high school, specialized profile education is organized across academic fields:',
      admit_g10_math_title: 'Mathematics & IT Profile',
      admit_g10_math_desc: 'Advanced study of algebra, geometry, computer science, programming, and hands-on STEM projects at DLC.',
      admit_g10_phil_title: 'Philology & Languages Profile',
      admit_g10_phil_desc: 'Advanced Ukrainian language & literature, intensive English, academic writing, and international projects.',
      admit_g10_sci_title: 'History Profile',
      admit_g10_sci_desc: 'In-depth study of History of Ukraine, World History, civics, and law, with JAS research and NMT exam preparation.',
      admit_safe_title: 'Safety: Shelters & Power Supply',
      admit_safe_tag: 'Priority #1',
      admit_safe_c1_title: 'Certified Shelter',
      admit_safe_c1_desc: 'The lyceum has a certified civil defense shelter with ventilation, two exits, restrooms, water reserves, and first-aid kits.',
      admit_safe_c2_title: 'Backup Power',
      admit_safe_c2_desc: 'Equipped with portable power stations and autonomous lighting for corridors, restrooms, and shelters.',

      // Pages: Students
      page_title_students: 'For Students — Lyceum No. 38 Poltava',
      students_badge: 'School Life',
      students_title: 'Student Life Space',
      students_desc: 'Student government, modern Digital Learning Center (DLC), creative clubs, Olympiads and psychological counseling.',
      students_search_ph: 'Search clubs, activities, advice...',
      students_top_contact: 'Contact',
      students_dlc_badge: 'Innovation Hub',
      students_dlc_title: 'DLC — Digital Learning Center of Lyceum No. 38',
      students_dlc_desc: 'A modern space for learning, creativity, non-formal education, and quality recreation. Equipped with laptops, interactive displays, and high-speed internet.',
      students_dlc_c1_title: 'Digital Literacy',
      students_dlc_c1_desc: 'Coding fundamentals, AI tools, cloud services, and media literacy.',
      students_dlc_c2_title: 'Board Games Club',
      students_dlc_c2_desc: 'Developing critical thinking, teamwork, and after-school tournaments.',
      students_dlc_c3_title: 'Emotional Well-Being',
      students_dlc_c3_desc: 'Art therapy sessions, stress resilience workshops, and mental health support.',
      students_gov_title: 'Student Government',
      students_gov_badge: 'Student Voice',
      students_gov_desc: 'The Lyceum No. 38 Student Parliament represents student interests, co-organizing school events, charity fairs, cultural, and sports initiatives.',
      students_gov_c1_title: 'Presidential Council',
      students_gov_c1_desc: 'Liaison with school leadership and faculty council, advocating student rights.',
      students_gov_c2_title: 'Volunteer Corps',
      students_gov_c2_desc: 'Charity drives supporting Ukraine’s Armed Forces, military hospitals, and animal shelters.',
      students_gov_c3_title: 'Lyceum Media Center',
      students_gov_c3_desc: 'Coverage of school events in social media, photo reportages, and winner interviews.',
      students_clubs_title: 'Creative Studios & Extracurriculars',
      students_clubs_tag: 'Talent Development',
      students_club1_title: 'Vocal Studio',
      students_club1_desc: 'Performance in city and national song contests, developing vocal and stage skills.',
      students_club2_title: 'Sports Sections',
      students_club2_desc: 'Volleyball, basketball, table tennis, and chess in the school gymnasium.',
      students_club3_title: 'Fine Arts',
      students_club3_desc: 'Painting, graphic arts, crafts, and festive exhibition decorations.',
      students_club4_title: 'Robotics & STEM',
      students_club4_desc: 'Building, circuits, algorithmic thinking, and robotics competitions at DLC.',
      students_man_title: 'Olympiads & Junior Academy of Sciences (JAS)',
      students_man_badge: 'Academic Excellence',
      students_man_desc: 'Lyceum No. 38 consistently ranks high in national subject Olympiads and research defense competitions of JAS Ukraine.',
      students_man_card_title: 'Current Year Olympiads & JAS Results',
      students_man_card_desc: 'List of winners of city and regional stages of subject Olympiads and research contests.',
      students_man_btn: 'View Protocols',
      olympiads_results_btn: 'Results',
      students_psy_title: 'Psychological Service & Safe Space',
      students_psy_tag: 'Stop Bullying',
      students_psy_c1_title: 'Bullying & Violence Prevention',
      students_psy_c1_desc: 'If you witness or experience bullying, you are not alone! Report confidentially to a teacher, counselor, or principal.',
      students_psy_c1_link: 'Bullying reporting & review procedure →',
      students_psy_c2_title: 'Counselor & Social Worker Sessions',
      students_psy_c2_desc: 'One-on-one sessions for school adjustment, stress management, career guidance, and peer relations.',
      students_psy_c2_room: 'Psychologist’s office: 2nd floor (Mon-Fri 08:30 – 16:00)',

      // Pages: Contacts
      page_title_contacts: 'Contacts — Lyceum No. 38 Poltava',
      contacts_title: 'Contact Information',
      contacts_desc: 'Reach out to the administration, office reception and faculty of Ivan Pavlovsky Lyceum No. 38.',
      contacts_search_ph: 'Search contacts, reception hours...',
      contacts_c1_title: 'Lyceum Address',
      contacts_c1_val: '36014, Ukraine, Poltava, 74 Yuliana Matviychuka St.',
      contacts_c1_old: '(formerly Pushkina St.)',
      contacts_c2_title: 'Phone Numbers',
      contacts_c2_reception: 'Reception:',
      contacts_c2_duty: 'Duty officer:',
      contacts_c2_hours: 'Mon–Fri: 08:00 – 17:00',
      contacts_c3_title: 'E-mail',
      contacts_c3_desc: 'Official correspondence and citizen inquiries',
      contacts_hours_title: 'Citizen Reception Hours',
      contacts_h_dir_role: 'Lyceum Principal',
      contacts_h_dir_name: 'Tetiana Yaroslavivna Verkalets',
      contacts_h_dir_time: 'Monday: 14:00 – 17:00 | Thursday: 09:00 – 12:00',
      contacts_h_dep_role: 'Vice Principals of the Lyceum',
      contacts_h_dep_name: 'Academic Affairs — Bohdan Nosulia, V. Artiushenko, O. Sych · Educational Work — Zhanna Korniienko · Operations — Olha Nesterenko',
      contacts_h_dep_name_html: 'Academic Affairs — Bohdan Nosulia, V. Artiushenko, O. Sych<br>Educational Work — Zhanna Korniienko · Operations — Olha Nesterenko',
      contacts_h_dep_time: 'Tuesday: 10:00 – 13:00 | Friday: 14:00 – 16:30',
      contacts_h_sec_role: 'Chancellery & Certificate Issuance',
      contacts_h_sec_name: 'School Secretary',
      contacts_h_sec_time: 'Mon–Fri: 09:00 – 16:00 (break 12:30 – 13:00)',
      contacts_reception_note: 'Citizen reception is conducted by prior appointment / arrangement.',
      contacts_form_title: 'Feedback & Inquiries',
      contacts_lbl_name: 'Full Name *',
      contacts_lbl_phone: 'Phone Number *',
      contacts_lbl_email: 'E-mail',
      contacts_lbl_topic: 'Subject',
      contacts_opt_1: 'Admissions to 10th Profile Grades or Transfer',
      contacts_opt_2: 'Requesting an enrollment certificate',
      contacts_opt_3: 'Academic schedule & process',
      contacts_opt_4: 'Partnership & donations',
      contacts_opt_5: 'Other inquiry',
      contacts_lbl_msg: 'Message *',
      contacts_msg_ph: 'Write your message here...',
      contacts_send_btn: 'Send Inquiry',
      contacts_required_note: '* — required fields',
      contacts_form_success: 'Thank you! Your message has been sent. We will contact you shortly.',
      contacts_map_title: 'How to Reach Us',
      contacts_map_tag: 'Public Transit Stops',
      contacts_routes_title: 'Transit Routes',
      contacts_routes_trolley: 'Trolleybuses: No. 1, 4, 12 (Stop "Yuliana Matviychuka St." or "Peremohy Park").',
      contacts_routes_minibus: 'Minibuses: City routes connecting "Center — Sady-1, 2", "Pivdennyi Station — Almaznyi".',
      contacts_entrance_tip: 'The main entrance to the lyceum is located on <strong>Kapitana Volodymyra Kiselova St.</strong> and features an accessible ramp and an attendant call button.',
      scroll_top_aria: 'Back to top'
    }
  };

  const setLanguage = (lang) => {
    if (!translations[lang]) lang = DEFAULT_LANG;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}

    document.documentElement.lang = lang;

    // Update switcher active states
    document.querySelectorAll('[data-lang-switch]').forEach(el => {
      const isTarget = el.dataset.langSwitch === lang;
      el.classList.toggle('is-active', isTarget);
      el.classList.toggle('active', isTarget);
      if (el.tagName === 'A') {
        if (isTarget) el.setAttribute('aria-current', 'true');
        else el.removeAttribute('aria-current');
        el.removeAttribute('aria-pressed');
      } else {
        el.setAttribute('aria-pressed', isTarget ? 'true' : 'false');
      }
    });

    // Translate page title
    const pageTitleKey = document.documentElement.dataset.i18nTitleKey;
    if (pageTitleKey && translations[lang][pageTitleKey]) {
      document.title = translations[lang][pageTitleKey];
    }

    // Translate textContent
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (translations[lang] && translations[lang][key] !== undefined) {
        el.textContent = translations[lang][key];
      }
    });

    // Translate innerHTML
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (translations[lang] && translations[lang][key] !== undefined) {
        el.innerHTML = translations[lang][key];
      }
    });

    // Translate placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if (translations[lang] && translations[lang][key] !== undefined) {
        el.placeholder = translations[lang][key];
      }
    });

    // Translate aria-label
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.dataset.i18nAria;
      if (translations[lang] && translations[lang][key] !== undefined) {
        el.setAttribute('aria-label', translations[lang][key]);
      }
    });

    // Translate title
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.dataset.i18nTitle;
      if (translations[lang] && translations[lang][key] !== undefined) {
        el.setAttribute('title', translations[lang][key]);
      }
    });

    // Notify other components (like live bell schedule)
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  };

  // Determine starting language
  let currentLang = DEFAULT_LANG;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && translations[saved]) {
      currentLang = saved;
    } else if (document.documentElement.lang && translations[document.documentElement.lang]) {
      currentLang = document.documentElement.lang;
    }
  } catch (e) {}

  window.i18n = {
    setLanguage,
    getLanguage: () => currentLang,
    t: (key) => (translations[document.documentElement.lang] || translations[DEFAULT_LANG])[key] || key
  };

  const init = () => {
    document.querySelectorAll('[data-lang-switch]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetLang = btn.dataset.langSwitch;
        currentLang = targetLang;
        setLanguage(targetLang);
      });
    });
    setLanguage(currentLang);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();