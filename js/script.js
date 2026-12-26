'use strict';

/* Traductions */
const translations = {
  fr: {
    'form.required': 'Ce champ est obligatoire.',
    'form.invalidEmail': 'Saisissez une adresse e-mail valide.',
    'form.ready': 'Votre messagerie va s’ouvrir avec le message prêt à envoyer. Sinon, écrivez à berghazifatimazohrae@gmail.com.',
  },
  en: {
    'meta.title': 'Fatima Zohrae Berghazi — Portfolio',
    'meta.description': 'Portfolio of Fatima Zohrae Berghazi — AI, Data & Digital Engineering.',

    'a11y.skip': 'Skip to content',
    'a11y.nav': 'Main navigation',
    'a11y.darkTheme': 'Dark theme',
    'a11y.menu': 'Menu',

    'nav.education': 'Education',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',

    'hero.role': 'AI, Data & Digital Engineering',
    'hero.introStart': 'I study digital engineering and artificial intelligence at',
    'hero.introEnd': '(Mohammedia). I am interested in AI applications, data analysis and digital solutions to real-world problems, in healthcare and other sectors.',
    'hero.contact': 'Contact me',
    'hero.projects': 'Explore my projects',
    'hero.cvFr': 'Download my CV (FR)',
    'hero.cvEn': 'Download my CV (EN)',
    'hero.portraitAlt': 'Professional portrait of Fatima Zohrae Berghazi',
    'hero.location': 'Mohammedia · Morocco',

    'internship.title': 'Looking for a PFA internship',
    'internship.details': 'Two-month internship · Available June to September 2027',
    'internship.cta': 'Get in touch',

    'education.kicker': '01 / Education',
    'education.title': 'My academic journey',
    'education.lead': 'A scientific and technological path built around mathematics, digital engineering and AI.',
    'education.engineering.period': '2025 — Present',
    'education.engineering.title': 'Engineering cycle · Digital Engineering and AI in Healthcare',
    'education.engineering.school': 'SUPTECH-SANTÉ · Université Internationale Bleue, Mohammedia. Second year of the engineering cycle (2026–2027).',
    'education.engineering.year1Label': 'First year:',
    'education.engineering.year1': 'databases, signal processing, medical imaging and physiology.',
    'education.engineering.year2Label': 'Second year:',
    'education.engineering.year2': 'medical Machine Learning and Data Mining, medical image processing and advanced databases.',
    'education.prep.title': 'Integrated preparatory classes',
    'education.prep.text': 'SUPTECH-SANTÉ · Mohammedia. Mathematics, physics and engineering fundamentals.',
    'education.bac.title': 'Baccalaureate · Mathematical Sciences A',
    'education.bac.text': 'Morocco.',

    'experience.kicker': '02 / Field',
    'experience.lead': 'Experiences that introduced me to professional environments and biomedical practice.',
    'experience.biomedical.period': 'August–September 2026',
    'experience.biomedical.place': '1 month · Agdital',
    'experience.biomedical.title': 'Observation internship – Biomedical department',
    'experience.biomedical.text': 'Discovered the biomedical department and observed equipment tracking, preventive and corrective maintenance and fault reporting.',
    'experience.sponsoring.period': '2026 — present',
    'experience.sponsoring.title': 'Sponsorship & Partnerships Lead – Beyond Society',
    'experience.sponsoring.text': 'Contributing to partner sourcing and partnership follow-up.',
    'experience.race.period': '2023 & 2024',
    'experience.race.title': 'Organising team member – Casablanca International Race',
    'experience.race.text': 'On-site logistics, volunteer team management and communication with participants.',
    'experience.gitex.period': '2024 & 2025',
    'experience.gitex.title': 'Participant – GITEX Africa, Marrakech',
    'experience.gitex.text': 'Explored AI and digital health trends and met professionals and startups.',

    'projects.kicker': '03 / Work',
    'projects.title': 'Selected projects',
    'projects.lead': 'Academic projects in data analysis, AI, image processing and embedded systems.',
    'projects.speckle.title': 'Speckle reduction in ultrasound images',
    'projects.speckle.text': 'Comparing spatial filters to reduce speckle noise in BUSI ultrasound images while preserving anatomical details and edges.',
    'projects.flight.title': 'Flight Prediction Model · East Carmen Airlines',
    'projects.flight.text': 'A prototype predicting arrival times of successive flights by the same aircraft: exploratory analysis, data preparation, modelling and error interpretation.',
    'projects.ecocollecte.title': 'EcoCollecte · Decision-support expert system',
    'projects.ecocollecte.text': 'A prototype using simulated IoT data and 40 business rules to recommend and justify container collection priorities. Built with Google Sheets and a Make inference scenario.',
    'projects.gmao.title': 'CMMS · Biomedical maintenance management',
    'projects.gmao.text': 'Design of a web application to track medical equipment, faults, interventions and maintenance.',
    'projects.glove.title': 'Sign language translation glove',
    'projects.glove.text': 'Smart glove prototype using flex sensors to detect finger movements and turn some gestures into text.',
    'projects.status.ongoing': 'Academic project · Ongoing',
    'projects.status.academic': 'Academic project',
    'projects.status.embedded': 'Academic project · Embedded system',
    'projects.label': 'PROJECT',

    'tags.leeFilter': 'Lee filter',
    'tags.expertSystem': 'Expert system',
    'tags.webDevelopment': 'Web development',
    'tags.database': 'Database',
    'tags.cmms': 'CMMS',
    'tags.flexSensors': 'Flex sensors',
    'tags.sensors': 'Sensors',
    'tags.githubBeginner': 'GitHub (beginner)',

    'skills.kicker': '04 / Expertise',
    'skills.lead': 'Tools and technologies used in my studies and academic projects.',
    'skills.ai': 'AI and data',
    'skills.development': 'Development',
    'skills.databases': 'Databases',
    'skills.imaging': 'Signal and imaging',
    'skills.embedded': 'Embedded and design',
    'skills.tools': 'Tools',
    'skills.huawei': 'Digital Power · AI Basic · AI in Healthcare',

    'languages.title': 'Languages',
    'languages.arabic': 'Arabic',
    'languages.native': 'Native',
    'languages.french': 'French',
    'languages.fluent': 'Fluent',
    'languages.english': 'English',

    'contact.kicker': '05 / Contact',
    'contact.title': 'Let’s build something together.',
    'contact.lead': 'I am open to internships, collaborative projects and conversations about AI, data and digital technology.',
    'contact.question': 'An opportunity or an idea to share?',
    'contact.text': 'Contact me to discuss a PFA internship, a project or a collaboration.',
    'contact.send': 'Send me an email',
    'contact.locationLabel': 'Location',
    'contact.linkedin': 'View my profile',
    'contact.github': 'View my projects',
    'contact.email': 'Email',
    'contact.location': 'Mohammedia, Morocco',

    'footer.top': 'Back to top',

    'filter.label': 'Filter projects',
    'filter.all': 'All',
    'filter.ai': 'AI and data',
    'filter.imaging': 'Imaging',
    'filter.web': 'Web',
    'filter.embedded': 'Embedded',

    'form.title': 'Write a message',
    'form.name': 'Name',
    'form.email': 'Email',
    'form.subject': 'Subject',
    'form.message': 'Message',
    'form.submit': 'Prepare the email',
    'form.required': 'This field is required.',
    'form.invalidEmail': 'Enter a valid email address.',
    'form.ready': 'Your email app will open with the message ready to send. If not, write to berghazifatimazohrae@gmail.com.',

    'qr.alt': 'Portfolio QR code',
    'qr.caption': 'Scan this code to open my portfolio.',
  },
  ar: {
    'meta.title': 'Fatima Zohrae Berghazi — ملف الأعمال',
    'meta.description': 'ملف أعمال Fatima Zohrae Berghazi — الذكاء الاصطناعي والبيانات والهندسة الرقمية.',

    'a11y.skip': 'انتقل إلى المحتوى',
    'a11y.nav': 'التنقل الرئيسي',
    'a11y.darkTheme': 'المظهر الداكن',
    'a11y.menu': 'القائمة',

    'nav.education': 'المسار',
    'nav.experience': 'الخبرات',
    'nav.projects': 'المشاريع',
    'nav.skills': 'المهارات',
    'nav.contact': 'اتصل بي',

    'hero.role': 'الذكاء الاصطناعي والبيانات والهندسة الرقمية',
    'hero.introStart': 'أدرس الهندسة الرقمية والذكاء الاصطناعي في',
    'hero.introEnd': '(المحمدية). أهتم بتطبيقات الذكاء الاصطناعي وتحليل البيانات وتصميم حلول رقمية لمشكلات واقعية في الصحة وغيرها.',
    'hero.contact': 'تواصل معي',
    'hero.projects': 'اكتشف مشاريعي',
    'hero.cvFr': 'تحميل السيرة الذاتية (FR)',
    'hero.cvEn': 'تحميل السيرة الذاتية (EN)',
    'hero.portraitAlt': 'صورة مهنية لـ Fatima Zohrae Berghazi',
    'hero.location': 'المحمدية · المغرب',

    'internship.title': 'أبحث عن تدريب PFA',
    'internship.details': 'تدريب لمدة شهرين · متاحة من يونيو إلى شتنبر 2027',
    'internship.cta': 'تواصل معي',

    'education.kicker': '01 / الدراسة',
    'education.title': 'مساري الأكاديمي',
    'education.lead': 'مسار علمي وتقني يرتكز على الرياضيات والهندسة الرقمية والذكاء الاصطناعي.',
    'education.engineering.period': '2025 — الآن',
    'education.engineering.title': 'سلك المهندسين · الهندسة الرقمية والذكاء الاصطناعي في الصحة',
    'education.engineering.school': 'SUPTECH-SANTÉ · الجامعة الدولية الزرقاء، المحمدية. السنة الثانية من سلك المهندسين (2026–2027).',
    'education.engineering.year1Label': 'السنة الأولى:',
    'education.engineering.year1': 'قواعد البيانات ومعالجة الإشارة والتصوير الطبي والفيزيولوجيا.',
    'education.engineering.year2Label': 'السنة الثانية:',
    'education.engineering.year2': 'التعلم الآلي والتنقيب في البيانات الطبية ومعالجة الصور الطبية وقواعد البيانات المتقدمة.',
    'education.prep.title': 'الأقسام التحضيرية المدمجة',
    'education.prep.text': 'SUPTECH-SANTÉ · المحمدية. الرياضيات والفيزياء وأساسيات الهندسة.',
    'education.bac.title': 'البكالوريا · العلوم الرياضية أ',
    'education.bac.text': 'المغرب.',

    'experience.kicker': '02 / الميدان',
    'experience.lead': 'تجارب عرفتني على بيئات العمل وواقع المجال الطبي الحيوي.',
    'experience.biomedical.period': 'غشت–شتنبر 2026',
    'experience.biomedical.place': 'شهر واحد · أكديطال',
    'experience.biomedical.title': 'تدريب ملاحظة – المصلحة الطبية الحيوية',
    'experience.biomedical.text': 'اكتشاف المصلحة الطبية الحيوية وملاحظة تتبع المعدات والصيانة الوقائية والتصحيحية والإبلاغ عن الأعطال.',
    'experience.sponsoring.period': '2026 — الآن',
    'experience.sponsoring.title': 'مسؤولة الرعاية والشراكات – Beyond Society',
    'experience.sponsoring.text': 'المساهمة في البحث عن الشركاء وتتبع الشراكات.',
    'experience.race.period': '2023 و2024',
    'experience.race.title': 'عضوة منظمة – السباق الدولي للدار البيضاء',
    'experience.race.text': 'التنسيق اللوجستي الميداني وتدبير فرق المتطوعين والتواصل مع المشاركين.',
    'experience.gitex.period': '2024 و2025',
    'experience.gitex.title': 'مشاركة – جيتكس أفريقيا، مراكش',
    'experience.gitex.text': 'استكشاف اتجاهات الذكاء الاصطناعي والصحة الرقمية والتواصل مع المهنيين والشركات الناشئة.',

    'projects.kicker': '03 / الإنجازات',
    'projects.title': 'مشاريع مختارة',
    'projects.lead': 'مشاريع أكاديمية في تحليل البيانات والذكاء الاصطناعي ومعالجة الصور والأنظمة المدمجة.',
    'projects.speckle.title': 'تقليل ضجيج السبيكل في صور الموجات فوق الصوتية',
    'projects.speckle.text': 'مقارنة مرشحات مكانية لتقليل ضجيج السبيكل في صور قاعدة BUSI مع الحفاظ على التفاصيل والحواف.',
    'projects.flight.title': 'نموذج التنبؤ بالرحلات · East Carmen Airlines',
    'projects.flight.text': 'نموذج أولي للتنبؤ بمواعيد وصول الرحلات المتتالية للطائرة نفسها: تحليل وإعداد البيانات والنمذجة وتفسير الأخطاء.',
    'projects.ecocollecte.title': 'EcoCollecte · نظام خبير لدعم القرار',
    'projects.ecocollecte.text': 'نموذج يستعمل بيانات IoT محاكاة و40 قاعدة لاقتراح وتبرير أولويات جمع الحاويات، باستعمال Google Sheets وMake.',
    'projects.gmao.title': 'تدبير الصيانة الطبية الحيوية (GMAO)',
    'projects.gmao.text': 'تصميم تطبيق ويب لتتبع المعدات الطبية والأعطال والتدخلات وعمليات الصيانة.',
    'projects.glove.title': 'قفاز لترجمة لغة الإشارة',
    'projects.glove.text': 'قفاز ذكي يستعمل مستشعرات الانثناء لرصد حركة الأصابع وتحويل بعض الإشارات إلى نص.',
    'projects.status.ongoing': 'مشروع أكاديمي · قيد الإنجاز',
    'projects.status.academic': 'مشروع أكاديمي',
    'projects.status.embedded': 'مشروع أكاديمي · نظام مدمج',
    'projects.label': 'المشروع',

    'tags.leeFilter': 'مرشح Lee',
    'tags.expertSystem': 'نظام خبير',
    'tags.webDevelopment': 'تطوير الويب',
    'tags.database': 'قاعدة بيانات',
    'tags.cmms': 'GMAO',
    'tags.flexSensors': 'مستشعرات الانثناء',
    'tags.sensors': 'مستشعرات',
    'tags.githubBeginner': 'GitHub (مبتدئة)',

    'skills.kicker': '04 / الكفاءات',
    'skills.lead': 'أدوات وتقنيات استعملتها في دراستي ومشاريعي.',
    'skills.ai': 'الذكاء الاصطناعي والبيانات',
    'skills.development': 'البرمجة',
    'skills.databases': 'قواعد البيانات',
    'skills.imaging': 'الإشارة والتصوير',
    'skills.embedded': 'الأنظمة المدمجة والتصميم',
    'skills.tools': 'الأدوات',
    'skills.huawei': 'Digital Power · AI Basic · الذكاء الاصطناعي في الصحة',

    'languages.title': 'اللغات',
    'languages.arabic': 'العربية',
    'languages.native': 'اللغة الأم',
    'languages.french': 'الفرنسية',
    'languages.fluent': 'بطلاقة',
    'languages.english': 'الإنجليزية',

    'contact.kicker': '05 / اتصل بي',
    'contact.title': 'لنبنِ شيئا معا.',
    'contact.lead': 'أرحب بفرص التدريب والمشاريع التعاونية والنقاش حول الذكاء الاصطناعي والبيانات والتقنيات الرقمية.',
    'contact.question': 'هل لديك فرصة أو فكرة؟',
    'contact.text': 'تواصل معي لمناقشة تدريب أو مشروع أو تعاون.',
    'contact.send': 'أرسل لي بريدا',
    'contact.locationLabel': 'الموقع',
    'contact.linkedin': 'عرض ملفي',
    'contact.github': 'عرض مشاريعي',
    'contact.email': 'البريد الإلكتروني',
    'contact.location': 'المحمدية، المغرب',

    'footer.top': 'العودة إلى الأعلى',

    'filter.label': 'تصفية المشاريع',
    'filter.all': 'الكل',
    'filter.ai': 'الذكاء الاصطناعي والبيانات',
    'filter.imaging': 'التصوير',
    'filter.web': 'الويب',
    'filter.embedded': 'الأنظمة المدمجة',

    'form.title': 'اكتب رسالة',
    'form.name': 'الاسم',
    'form.email': 'البريد الإلكتروني',
    'form.subject': 'الموضوع',
    'form.message': 'الرسالة',
    'form.submit': 'تحضير الرسالة',
    'form.required': 'هذا الحقل إلزامي.',
    'form.invalidEmail': 'أدخل بريدا إلكترونيا صالحا.',
    'form.ready': 'سيفتح تطبيق البريد والرسالة جاهزة للإرسال. وإلا راسلني على berghazifatimazohrae@gmail.com.',

    'qr.alt': 'رمز QR لملف الأعمال',
    'qr.caption': 'امسح الرمز لفتح ملف أعمالي.',
  },
};

/* Utilitaires */
const DEFAULT_LANG = 'fr';
const RTL_LANGS = ['ar'];
const STORAGE_KEYS = { lang: 'lang', theme: 'theme' };

const root = document.documentElement;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const translate = (key) => translations[root.lang][key];

const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
    }
  },
};

/* Langue */
function initLanguage() {
  const buttons = $$('[data-lang]');
  const supported = buttons.map((button) => button.dataset.lang);

  const targets = [
    ...$$('[data-i18n]').map((el) => ({
      key: el.dataset.i18n,
      french: el.textContent,
      write: (text) => { el.textContent = text; },
    })),
    ...$$('[data-i18n-attr]').map((el) => {
      const [attribute, key] = el.dataset.i18nAttr.split(':');
      return {
        key,
        french: el.getAttribute(attribute),
        write: (text) => el.setAttribute(attribute, text),
      };
    }),
  ];

  function setLanguage(lang) {
    const dictionary = translations[lang] ?? {};

    root.lang = lang;
    root.dir = RTL_LANGS.includes(lang) ? 'rtl' : 'ltr';
    targets.forEach(({ key, french, write }) => write(dictionary[key] ?? french));
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });
    document.dispatchEvent(new Event('langchange'));
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      setLanguage(button.dataset.lang);
      storage.set(STORAGE_KEYS.lang, button.dataset.lang);
    });
  });

  const saved = storage.get(STORAGE_KEYS.lang);
  if (saved !== DEFAULT_LANG && supported.includes(saved)) {
    setLanguage(saved);
  }
}

/* Thème clair / sombre */
function initTheme() {
  const button = $('#themeBtn');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');

  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches);

  function updateButton() {
    button.textContent = isDark() ? '☀' : '☾';
    button.setAttribute('aria-pressed', String(isDark()));
  }

  const saved = storage.get(STORAGE_KEYS.theme);
  if (saved === 'light' || saved === 'dark') {
    root.dataset.theme = saved;
  }

  button.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    storage.set(STORAGE_KEYS.theme, root.dataset.theme);
    updateButton();
  });
  systemDark.addEventListener('change', updateButton);

  updateButton();
}

/* Menu mobile */
function initMenu() {
  const button = $('#menuBtn');
  const nav = $('#navlinks');

  const isOpen = () => nav.classList.contains('is-open');

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
  }

  button.addEventListener('click', () => setOpen(!isOpen()));

  document.addEventListener('click', (event) => {
    const clickedLink = event.target.closest('#navlinks a');
    const clickedInside = event.target.closest('#navlinks, #menuBtn');
    if (clickedLink || !clickedInside) {
      setOpen(false);
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });
}

/* Lien actif pendant le défilement */
function initActiveLink() {
  const ACTIVATION_OFFSET = 150;
  const items = $$('#navlinks a').map((link) => ({ link, section: $(link.hash) }));
  let updatePending = false;

  function update() {
    updatePending = false;

    const atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 2;
    const current = atBottom
      ? items.at(-1)
      : items.findLast(({ section }) => section.getBoundingClientRect().top <= ACTIVATION_OFFSET);

    items.forEach((item) => {
      if (item === current) {
        item.link.setAttribute('aria-current', 'true');
      } else {
        item.link.removeAttribute('aria-current');
      }
    });
  }

  function requestUpdate() {
    if (!updatePending) {
      updatePending = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  update();
}

/* Filtre des projets */
function initProjectFilter() {
  const buttons = $$('[data-filter]');
  const projects = $$('.project');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const { filter } = button.dataset;

      projects.forEach((project) => {
        project.hidden = filter !== 'all' && project.dataset.category !== filter;
      });
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    });
  });
}

/* Formulaire de contact */
function initContactForm() {
  const RECIPIENT = 'berghazifatimazohrae@gmail.com';
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const form = $('#contactForm');
  const status = $('#formStatus');
  const fields = [...form.querySelectorAll('input, textarea')];

  function getErrorKey(field) {
    const value = field.value.trim();
    if (!value) return 'form.required';
    if (field.type === 'email' && !EMAIL_PATTERN.test(value)) return 'form.invalidEmail';
    return null;
  }

  function validate(field) {
    const errorKey = getErrorKey(field);
    field.setAttribute('aria-invalid', String(Boolean(errorKey)));
    $(`#${field.id}-error`).textContent = errorKey ? translate(errorKey) : '';
    return !errorKey;
  }

  fields.forEach((field) => {
    field.addEventListener('input', () => {
      status.textContent = '';
      if (field.hasAttribute('aria-invalid')) validate(field);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalidFields = fields.filter((field) => !validate(field));

    if (invalidFields.length) {
      status.textContent = '';
      invalidFields[0].focus();
      return;
    }

    const [name, email, subject, message] = fields.map((field) => field.value.trim());
    const body = `${message}\n\n${name}\n${email}`.replace(/\r?\n/g, '\r\n');

    status.textContent = translate('form.ready');
    // Le site n'a pas de serveur : l'envoi passe par la messagerie du visiteur.
    window.location.href = `mailto:${RECIPIENT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  document.addEventListener('langchange', () => {
    fields.filter((field) => field.hasAttribute('aria-invalid')).forEach(validate);
    if (status.textContent) status.textContent = translate('form.ready');
  });
}

/* Démarrage */
initTheme();
initLanguage();
initMenu();
initActiveLink();
initProjectFilter();
initContactForm();
