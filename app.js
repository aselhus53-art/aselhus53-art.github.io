(function () {
  "use strict";

  var STORAGE_KEY = "aseel-cv-lang";
  var translations = {
    en: {
      title: "Aseel Al-Rusabi — Software Developer, Project Manager & IT Specialist",
      description: "Personal career portfolio and CV of Aseel Al-Rusabi, software developer, project manager, and systems security and IT specialist in Gouda, Netherlands.",
      skip: "Skip to content",
      brandRole: "Career portfolio",
      langLabel: "Language",
      printCv: "Print / Save as PDF",
      navLabel: "Primary",
      navAbout: "About",
      navPillars: "Expertise",
      navExperience: "Experience",
      navEducation: "Education",
      navCerts: "Certifications",
      navProject: "Projects",
      navLanguages: "Languages",
      navContact: "Contact",
      heroEyebrow: "Personal CV · Gouda, Netherlands",
      headline: "Software Developer · Project Manager · Systems Security & IT Specialist (HBO Informatica)",
      summary: "IT specialist and software developer with a BSc in Computer Science, officially evaluated by IDW / Nuffic (Netherlands, Jan 2024) as equivalent to a Dutch HBO Bachelor in Computer Science (Informatica). Combines hands-on software engineering (Python, SQL, C#/.NET, Java/Android), structured project management (PMP / PMBOK fundamentals), and systems security & IT operations.",
      profileTitle: "Profile",
      factLocation: "Location",
      location: "Gouda, Netherlands",
      factEducation: "Education",
      factEducationValue: "BSc Computer Science · HBO Informatica equivalent",
      factCurrent: "Current role",
      factCurrentValue: "Information Technology Specialist",
      factLinks: "Public profiles",
      aboutEyebrow: "Introduction",
      aboutTitle: "About",
      aboutBody: "This portfolio presents a verified professional profile for employers and recruiters. The focus is software development, project management, and systems security with day-to-day IT operations in the Netherlands.",
      pillarsEyebrow: "Core strengths",
      pillarsTitle: "Three core pillars",
      pillar1Title: "Software Development",
      pillar1Body: "Hands-on engineering across application and data work, with version control through Git and GitHub.",
      pillar2Title: "Project Management",
      pillar2Body: "Structured planning, deliverables, and reporting, grounded in PMP / PMBOK 6th Edition fundamentals, including the 49 processes, and supported by 8 IBM SkillsBuild certificates (Dec 2026).",
      pillar3Title: "Systems Security & IT Operations",
      pillar3Body: "Cybersecurity practice combined with Windows, networking, IT support, troubleshooting, and system administration.",
      skillPlanning: "Project Planning",
      skillDeliverables: "Deliverables",
      skillReporting: "Reporting",
      skillCyber: "Cybersecurity",
      skillCloud: "Cloud Security",
      skillSecOps: "Security Operations & Management",
      skillIr: "Incident Response & Systems Forensics",
      skillSysNet: "System & Network Security",
      skillVuln: "Vulnerability Management",
      skillGrc: "GRC & Data Privacy",
      skillNetwork: "Networking",
      skillSupport: "IT Support",
      skillTrouble: "Troubleshooting",
      skillSysadmin: "System Administration",
      expEyebrow: "Career",
      expTitle: "Experience",
      job1Date: "Nov 2026 – Present · Gouda, Netherlands",
      job1Title: "Information Technology Specialist",
      job1Body: "Supporting users and systems in day-to-day IT operations, troubleshooting, and reliable system administration.",
      job2Date: "Aug 2019 – Jun 2021",
      job2Title: "IT Support Specialist",
      job2Body: "Technical IT support, system maintenance, and troubleshooting.",
      eduEyebrow: "Academic background",
      eduTitle: "Education",
      eduDegree: "BSc in Computer Science",
      eduEval: "Officially evaluated by IDW / Nuffic (Netherlands, Jan 2024) as equivalent to a Dutch HBO Bachelor in Computer Science (Informatica).",
      certEyebrow: "Credentials",
      certTitle: "Certifications",
      certLead: "IBM SkillsBuild credentials in cybersecurity and project management fundamentals. Cybersecurity badges link to Credly.",
      filterLabel: "Certification filters",
      filterAll: "All",
      filterCyber: "Cybersecurity",
      filterPm: "Project Management",
      certCyberTitle: "Cybersecurity · 8 IBM SkillsBuild credentials · Dec 2026",
      certPmTitle: "Project Management / PMP · 8 IBM SkillsBuild completion certificates · 19 Dec 2026",
      certPmNote: "These are IBM SkillsBuild completion certificates covering PMP and PMBOK fundamentals. They are listed with the issued certificate identifiers.",
      projectEyebrow: "Selected work",
      projectTitle: "Featured projects",
      projectBody: "Offline-first, privacy-friendly multilingual expense tracker (Dutch, English, and Arabic with RTL support). Built with Java 17 and an HTML/CSS/JS WebView bridge, featuring CSV export, native printing, and monthly budgets.",
      projectLink: "View repository on GitHub",
      cyberKicker: "Cybersecurity · Open source",
      cyberBody: "Free, open-source (MIT) local defensive-security toolkit in Arabic, English and Dutch. It analyses links, messages, headers and files entirely on the device — no uploads, no tracking — as an offline-capable installable web app (PWA) and a command-line tool on npm (cybershield-check). Its 'AI' is local, explainable rule-based analysis, not cloud AI.",
      cyberLink: "Open CyberShield AI",
      langEyebrow: "Communication",
      langTitle: "Languages",
      langArName: "Arabic",
      langArLevel: "Native",
      langNlName: "Dutch",
      langNlLevel: "Professional working proficiency",
      langEnName: "English",
      langEnLevel: "Working proficiency",
      contactEyebrow: "Professional contact",
      contactTitle: "Contact",
      contactLead: "For recruitment and professional enquiries, please use LinkedIn or GitHub. Location is listed at city and country level only.",
      footerNote: "Personal career portfolio"
    },
    nl: {
      title: "Aseel Al-Rusabi — Softwareontwikkelaar, projectmanager en IT-specialist",
      description: "Persoonlijk carrièreportfolio en cv van Aseel Al-Rusabi, softwareontwikkelaar, projectmanager en specialist in systeembeveiliging en IT in Gouda, Nederland.",
      skip: "Ga naar de inhoud",
      brandRole: "Carrièreportfolio",
      langLabel: "Taal",
      printCv: "Afdrukken / Opslaan als pdf",
      navLabel: "Hoofdnavigatie",
      navAbout: "Over mij",
      navPillars: "Expertise",
      navExperience: "Ervaring",
      navEducation: "Opleiding",
      navCerts: "Certificaten",
      navProject: "Projecten",
      navLanguages: "Talen",
      navContact: "Contact",
      heroEyebrow: "Persoonlijk cv · Gouda, Nederland",
      headline: "Softwareontwikkelaar · Projectmanager · Systeembeveiliging en IT-specialist (HBO Informatica)",
      summary: "IT-specialist en softwareontwikkelaar met een BSc in Computer Science, in januari 2024 officieel door IDW / Nuffic (Nederland) gewaardeerd als gelijkwaardig aan een Nederlandse HBO-bachelor Informatica. Combineert praktische software-engineering (Python, SQL, C#/.NET, Java/Android), gestructureerd projectmanagement (PMP-/PMBOK-fundamenten) en systeembeveiliging en IT-beheer.",
      profileTitle: "Profiel",
      factLocation: "Locatie",
      location: "Gouda, Nederland",
      factEducation: "Opleiding",
      factEducationValue: "BSc Computer Science · gelijkwaardig aan HBO Informatica",
      factCurrent: "Huidige functie",
      factCurrentValue: "Information Technology Specialist",
      factLinks: "Openbare profielen",
      aboutEyebrow: "Introductie",
      aboutTitle: "Over mij",
      aboutBody: "Dit portfolio toont een geverifieerd professioneel profiel voor werkgevers en recruiters. De nadruk ligt op softwareontwikkeling, projectmanagement en systeembeveiliging, samen met dagelijks IT-beheer in Nederland.",
      pillarsEyebrow: "Kernsterktes",
      pillarsTitle: "Drie kernpijlers",
      pillar1Title: "Softwareontwikkeling",
      pillar1Body: "Praktische engineering in applicatie- en datawerk, met versiebeheer via Git en GitHub.",
      pillar2Title: "Projectmanagement",
      pillar2Body: "Gestructureerde planning, deliverables en rapportage, gebaseerd op PMP-/PMBOK 6e editie-fundamenten, inclusief de 49 processen, en ondersteund door 8 IBM SkillsBuild-certificaten (dec 2026).",
      pillar3Title: "Systeembeveiliging en IT-beheer",
      pillar3Body: "Cybersecurity in de praktijk, gecombineerd met Windows, netwerken, IT-support, troubleshooting en systeembeheer.",
      skillPlanning: "Projectplanning",
      skillDeliverables: "Deliverables",
      skillReporting: "Rapportage",
      skillCyber: "Cybersecurity",
      skillCloud: "Cloudbeveiliging",
      skillSecOps: "Security Operations en Management",
      skillIr: "Incident Response en Systems Forensics",
      skillSysNet: "Systeem- en netwerkbeveiliging",
      skillVuln: "Vulnerability Management",
      skillGrc: "GRC en gegevensbescherming",
      skillNetwork: "Netwerken",
      skillSupport: "IT-support",
      skillTrouble: "Troubleshooting",
      skillSysadmin: "Systeembeheer",
      expEyebrow: "Loopbaan",
      expTitle: "Ervaring",
      job1Date: "nov 2026 – heden · Gouda, Nederland",
      job1Title: "Information Technology Specialist",
      job1Body: "Ondersteuning van gebruikers en systemen in het dagelijkse IT-beheer, troubleshooting en betrouwbaar systeembeheer.",
      job2Date: "aug 2019 – jun 2021",
      job2Title: "IT Support Specialist",
      job2Body: "Technische IT-support, systeemonderhoud en troubleshooting.",
      eduEyebrow: "Opleidingsachtergrond",
      eduTitle: "Opleiding",
      eduDegree: "BSc in Computer Science",
      eduEval: "Officieel gewaardeerd door IDW / Nuffic (Nederland, jan 2024) als gelijkwaardig aan een Nederlandse HBO-bachelor Informatica.",
      certEyebrow: "Kwalificaties",
      certTitle: "Certificaten",
      certLead: "IBM SkillsBuild-kwalificaties in cybersecurity en projectmanagementfundamenten. Cybersecurity-badges linken naar Credly.",
      filterLabel: "Certificaatfilters",
      filterAll: "Alles",
      filterCyber: "Cybersecurity",
      filterPm: "Projectmanagement",
      certCyberTitle: "Cybersecurity · 8 IBM SkillsBuild-kwalificaties · dec 2026",
      certPmTitle: "Projectmanagement / PMP · 8 IBM SkillsBuild-certificaten van voltooiing · 19 dec 2026",
      certPmNote: "Dit zijn IBM SkillsBuild-certificaten van voltooiing over PMP- en PMBOK-fundamenten. Ze staan vermeld met de uitgegeven certificaatnummers.",
      projectEyebrow: "Geselecteerd werk",
      projectTitle: "Uitgelichte projecten",
      projectBody: "Offline-first, privacyvriendelijke meertalige uitgavenapp (Nederlands, Engels en Arabisch met RTL-ondersteuning). Gebouwd met Java 17 en een HTML/CSS/JS WebView-brug, met CSV-export, native printen en maandbudgetten.",
      projectLink: "Bekijk de repository op GitHub",
      cyberKicker: "Cybersecurity · Open source",
      cyberBody: "Gratis, open-source (MIT) lokale toolkit voor defensieve beveiliging in het Arabisch, Engels en Nederlands. Analyseert links, berichten, headers en bestanden volledig op het apparaat — geen uploads, geen tracking — als offline installeerbare webapp (PWA) en als commandline-tool op npm (cybershield-check). De 'AI' is lokale, uitlegbare regelgebaseerde analyse, geen cloud-AI.",
      cyberLink: "Open CyberShield AI",
      langEyebrow: "Communicatie",
      langTitle: "Talen",
      langArName: "Arabisch",
      langArLevel: "Moedertaal",
      langNlName: "Nederlands",
      langNlLevel: "Professionele werkvaardigheid",
      langEnName: "Engels",
      langEnLevel: "Werkvaardigheid",
      contactEyebrow: "Professioneel contact",
      contactTitle: "Contact",
      contactLead: "Voor werving en professionele vragen kunt u LinkedIn of GitHub gebruiken. De locatie wordt alleen op stads- en landniveau vermeld.",
      footerNote: "Persoonlijk carrièreportfolio"
    },
    ar: {
      title: "Aseel Al-Rusabi — مطوّر برمجيات ومدير مشاريع وأخصائي تقنية معلومات",
      description: "ملف مهني وسيرة ذاتية لـ Aseel Al-Rusabi، مطوّر برمجيات ومدير مشاريع وأخصائي أمن الأنظمة وتقنية المعلومات في غاودا، هولندا.",
      skip: "تخطَّ إلى المحتوى",
      brandRole: "الملف المهني",
      langLabel: "اللغة",
      printCv: "طباعة / حفظ كملف PDF",
      navLabel: "التنقل الرئيسي",
      navAbout: "نبذة",
      navPillars: "مجالات الخبرة",
      navExperience: "الخبرات العملية",
      navEducation: "التعليم",
      navCerts: "الشهادات",
      navProject: "المشاريع",
      navLanguages: "اللغات",
      navContact: "التواصل",
      heroEyebrow: "سيرة ذاتية · غاودا، هولندا",
      headline: "مطوّر برمجيات · مدير مشاريع · أخصائي أمن الأنظمة وتقنية المعلومات (HBO Informatica)",
      summary: "أخصائي تقنية معلومات ومطوّر برمجيات حاصل على درجة البكالوريوس في علوم الحاسوب، وقد قيّمتها مؤسسة IDW / Nuffic في هولندا رسمياً في يناير 2024 على أنها معادلة لدرجة البكالوريوس الهولندية HBO في علوم الحاسوب (Informatica). يجمع بين هندسة البرمجيات العملية (Python وSQL وC#/.NET وJava/Android)، وإدارة المشاريع المنظمة وفق أساسيات PMP / PMBOK، وأمن الأنظمة وتشغيل تقنية المعلومات.",
      profileTitle: "الملف الشخصي",
      factLocation: "الموقع",
      location: "غاودا، هولندا",
      factEducation: "التعليم",
      factEducationValue: "بكالوريوس علوم الحاسوب · معادل لـ HBO Informatica",
      factCurrent: "الدور الحالي",
      factCurrentValue: "أخصائي تقنية المعلومات",
      factLinks: "الملفات العامة",
      aboutEyebrow: "تعريف",
      aboutTitle: "نبذة",
      aboutBody: "يعرض هذا الموقع ملفاً مهنياً موثّقاً موجّهاً إلى أصحاب العمل ومسؤولي التوظيف. يتركّز الاهتمام على تطوير البرمجيات وإدارة المشاريع وأمن الأنظمة، إلى جانب التشغيل اليومي لتقنية المعلومات في هولندا.",
      pillarsEyebrow: "نقاط القوة",
      pillarsTitle: "ثلاث ركائز أساسية",
      pillar1Title: "تطوير البرمجيات",
      pillar1Body: "عمل هندسي تطبيقي في بناء التطبيقات والتعامل مع البيانات، مع إدارة الإصدارات عبر Git وGitHub.",
      pillar2Title: "إدارة المشاريع",
      pillar2Body: "تخطيط منظّم للمخرجات والتقارير، استناداً إلى أساسيات PMP / PMBOK الإصدار السادس بما فيها العمليات التسع والأربعون، ومدعوم بثماني شهادات من IBM SkillsBuild (ديسمبر 2026).",
      pillar3Title: "أمن الأنظمة وتشغيل تقنية المعلومات",
      pillar3Body: "ممارسة في الأمن السيبراني إلى جانب ويندوز والشبكات والدعم الفني واستكشاف الأعطال وإدارة الأنظمة.",
      skillPlanning: "تخطيط المشاريع",
      skillDeliverables: "المخرجات",
      skillReporting: "إعداد التقارير",
      skillCyber: "الأمن السيبراني",
      skillCloud: "أمن السحابة",
      skillSecOps: "عمليات الأمن وإدارتها",
      skillIr: "الاستجابة للحوادث والتحقيق الجنائي في الأنظمة",
      skillSysNet: "أمن الأنظمة والشبكات",
      skillVuln: "إدارة الثغرات",
      skillGrc: "الحوكمة والمخاطر والامتثال وخصوصية البيانات",
      skillNetwork: "الشبكات",
      skillSupport: "الدعم الفني",
      skillTrouble: "استكشاف الأعطال",
      skillSysadmin: "إدارة الأنظمة",
      expEyebrow: "المسار المهني",
      expTitle: "الخبرات العملية",
      job1Date: "نوفمبر 2026 – حتى الآن · غاودا، هولندا",
      job1Title: "أخصائي تقنية المعلومات",
      job1Body: "دعم المستخدمين والأنظمة في التشغيل اليومي لتقنية المعلومات، واستكشاف الأعطال، وإدارة الأنظمة بشكل موثوق.",
      job2Date: "أغسطس 2019 – يونيو 2021",
      job2Title: "أخصائي دعم تقنية المعلومات",
      job2Body: "دعم فني لتقنية المعلومات، وصيانة الأنظمة، واستكشاف الأعطال.",
      eduEyebrow: "الخلفية الأكاديمية",
      eduTitle: "التعليم",
      eduDegree: "بكالوريوس علوم الحاسوب",
      eduEval: "قيّمتها مؤسسة IDW / Nuffic في هولندا رسمياً في يناير 2024 على أنها معادلة لدرجة البكالوريوس الهولندية HBO في علوم الحاسوب (Informatica).",
      certEyebrow: "المؤهلات",
      certTitle: "الشهادات",
      certLead: "شهادات IBM SkillsBuild في الأمن السيبراني وأساسيات إدارة المشاريع. شارات الأمن السيبراني مرتبطة بمنصة Credly.",
      filterLabel: "تصفية الشهادات",
      filterAll: "الكل",
      filterCyber: "الأمن السيبراني",
      filterPm: "إدارة المشاريع",
      certCyberTitle: "الأمن السيبراني · 8 شهادات IBM SkillsBuild · ديسمبر 2026",
      certPmTitle: "إدارة المشاريع / PMP · 8 شهادات إتمام من IBM SkillsBuild · 19 ديسمبر 2026",
      certPmNote: "هذه شهادات إتمام من IBM SkillsBuild تغطي أساسيات PMP وPMBOK، وهي مدرجة مع أرقام الشهادات الصادرة.",
      projectEyebrow: "عمل مختار",
      projectTitle: "المشاريع المميزة",
      projectBody: "تطبيق لتتبّع المصروفات يعمل دون اتصال ويراعي الخصوصية، ويدعم الهولندية والإنجليزية والعربية مع تخطيط من اليمين إلى اليسار. بُني باستخدام Java 17 وجسر WebView بتقنيات HTML/CSS/JS، ويتضمن تصدير CSV والطباعة الأصلية والميزانيات الشهرية.",
      projectLink: "عرض المستودع على GitHub",
      cyberKicker: "الأمن السيبراني · مفتوح المصدر",
      cyberBody: "أدوات أمن دفاعي محلية مجانية مفتوحة المصدر (MIT) بالعربية والإنجليزية والهولندية. تحلّل الروابط والرسائل والترويسات والملفات بالكامل على الجهاز — دون رفع بيانات ودون تتبّع — كتطبيق ويب تقدّمي يعمل دون اتصال، وأداة سطر أوامر على npm باسم cybershield-check. و«الذكاء الاصطناعي» فيها تحليل محلي بقواعد قابلة للتفسير، لا ذكاء سحابي.",
      cyberLink: "افتح CyberShield AI",
      langEyebrow: "التواصل اللغوي",
      langTitle: "اللغات",
      langArName: "العربية",
      langArLevel: "اللغة الأم",
      langNlName: "الهولندية",
      langNlLevel: "كفاءة مهنية للعمل",
      langEnName: "الإنجليزية",
      langEnLevel: "كفاءة للعمل",
      contactEyebrow: "تواصل مهني",
      contactTitle: "التواصل",
      contactLead: "للتوظيف والاستفسارات المهنية يُرجى استخدام LinkedIn أو GitHub. يُذكر الموقع على مستوى المدينة والدولة فقط.",
      footerNote: "ملف مهني شخصي"
    }
  };

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function applyLanguage(lang) {
    var dict = translations[lang] || translations.en;
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = dict.title;

    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", dict.description);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (dict[key]) {
        node.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
      var key = node.getAttribute("data-i18n-aria");
      if (dict[key]) {
        node.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* Ignore storage restrictions. */
    }
  }

  function setFilter(filter) {
    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-filter") === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.querySelectorAll(".cert-item").forEach(function (item) {
      var match = filter === "all" || item.getAttribute("data-category") === filter;
      item.classList.toggle("is-hidden", !match);
    });

    document.querySelectorAll(".cert-group").forEach(function (group) {
      var match = filter === "all" || group.getAttribute("data-cert-group") === filter;
      group.classList.toggle("is-hidden", !match);
    });
  }

  function printCv() {
    var previous = document.querySelector(".filter-btn.is-active");
    setFilter("all");
    window.print();
    if (previous) {
      setFilter(previous.getAttribute("data-filter"));
    }
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setFilter(btn.getAttribute("data-filter"));
    });
  });

  ["print-cv", "print-cv-hero"].forEach(function (id) {
    var button = document.getElementById(id);
    if (button) {
      button.addEventListener("click", printCv);
    }
  });

  var saved = "en";
  try {
    saved = localStorage.getItem(STORAGE_KEY) || "en";
  } catch (err) {
    saved = "en";
  }
  if (!translations[saved]) {
    saved = "en";
  }
  applyLanguage(saved);
})();
