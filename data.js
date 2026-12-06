/* =====================================================================
   F.exe Labs — كل محتوى الموقع القابل للتعديل هنا.
   عدّلي هذا الملف بس، والموقع يتحدث لحاله.
   ===================================================================== */

window.CONFIG = {
  email: "fexelabs.team@gmail.com",
  whatsapp: "",                        // مثال: "9665XXXXXXXX" — اتركيه فاضي لين يصير عندك رقم أعمال
  launch: "2027-01-01T00:00:00+03:00", // موعد الإطلاق للعدّاد

  // أي رابط فاضي "" ما يظهر في الموقع
  links: [
    { name: "تيك توك",    en: "TikTok",       handle: "@fexelabs",  icon: "tiktok",      url: "https://www.tiktok.com/@fexelabs" },
    { name: "إنستقرام",   en: "Instagram",    handle: "@fexelabs",  icon: "instagram",   url: "https://www.instagram.com/fexelabs" },
    { name: "X",          en: "X",            handle: "@FexeLabs",  icon: "x",           url: "https://x.com/FexeLabs" },
    { name: "جيت هب",     en: "GitHub",       handle: "FexeLabs",   icon: "github",      url: "https://github.com/FexeLabs" },
    { name: "لينكدإن",    en: "LinkedIn",     handle: "F.exe Labs", icon: "linkedin",    url: "" },
    { name: "برودكت هنت", en: "Product Hunt", handle: "@fexelabs",  icon: "producthunt", url: "" },
  ],
};

/* =====================================================================
   المشاريع
   - code:   رقم التشغيل (F.000, F.001 ...)
   - type:   app | game | electronics | print | web
   - status: missing (فكرة) | building (نبني) | built (انبنى)
   - art:    شكل الرسمة: web | app | game | spider | card | next
   - progress: نسبة الإنجاز (0–100) تظهر للمشاريع اللي "نبني"
   - links:  [{ label: "Google Play", url: "..." }]
   - images: [{ src: "assets/projects/xxx.webp", caption: "..." }]  صور تظهر داخل نافذة المشروع
   - tagline: جملة قصيرة تحت الاسم (اختياري)
   - note: ملاحظة صغيرة تحت الصور (اختياري)
   - cover: صورة تظهر في بطاقة المشروع بدل الرسمة (اختياري)
   - en: نفس النصوص بالإنجليزي (تطلع لما الزائر يضغط EN). أي شي ناقص فيها يطلع بالعربي
   ===================================================================== */
window.PROJECTS = [
  {
    code: "F.003", name: "Spider Bot", ar: "عنكبوت F.exe",
    type: "electronics", tags: ["إلكترونيات", "طباعة 3D", "تعليمي"], status: "building", progress: 80, art: "spider", featured: true,
    tagline: "بطلب من صناديق تك، في طريقه للإنتاج الكمّي.",
    summary: "روبوت عنكبوت تعليمي بأربع أرجل، مطبوع بالكامل وبدون ولا برغي. نطوّره عشان يصير منتج يتعلّم منه الطلاب الروبوتات.",
    // الشريك اللي طلب المشروع: يطلع شعاره في البطاقة وداخل المشروع وفي شريط الشركاء
    partner: {
      name: "صناديق تك",
      about: "متجر تعليمي للإلكترونيات والروبوتات والطباعة ثلاثية الأبعاد، تابع لدورات المهندس تركي.",
      logo: "assets/partners/sanadiq-tech.webp",
      url: "https://sanadeeqteck.com",
      instagram: "https://www.instagram.com/sanadeeq.teck",
      en: { name: "Sanadiq Tech", about: "An educational store for electronics, robotics and 3D printing, part of Eng. Turki's courses." },
    },
    details: [
      "طلبت منا «صناديق تك» نطوّره من نموذج أولي إلى منتج يُنتج بكميات، عشان يوصل للطلاب ويتعلمون منه البرمجة والإلكترونيات والميكانيكا.",
      "النسخة الرابعة «OVERKILL 8»: ثمانية محركات بدل اثنعش، أخف وأرخص وأقل استهلاك للطاقة.",
      "كل القطع تنركّب بالكبس: المحركات، السطح العلوي، والأردوينو. ولا برغي واحد.",
      "يمشي هرولة بأرجل متقابلة، وعنده وضع مشي حذر، ووضع ذاتي يرجع ويلف إذا قرّب من جدار.",
      "جرّبناه في محاكاة فيزيائية على ثلاثة أنواع أرضيات قبل ما نطبعه: ولا طيحة.",
    ],
    specs: [["المتحكم", "Arduino Uno"], ["المحركات", "8 × SG90"], ["الحساس", "HC-SR04"], ["التركيب", "بدون براغي"], ["الوزن", "≈ 475 غ"], ["الاستخدام", "تعليمي"]],
    links: [],
    en: {
      tags: ["Electronics", "3D print", "Education"],
      tagline: "Requested by Sanadiq Tech, on its way to mass production.",
      summary: "A four-legged educational spider robot, fully 3D printed with not a single screw. We're turning it into a product students can learn robotics from.",
      details: [
        "Sanadiq Tech asked us to take it from prototype to a product made at scale, so it reaches students and teaches them coding, electronics and mechanics.",
        "Version 4, “OVERKILL 8”: eight servos instead of twelve. Lighter, cheaper, and easier on power.",
        "Every part snaps into place: the servos, the top deck, and the Arduino. Not one screw.",
        "It trots on diagonal legs, has a careful walking mode, and an autonomous mode that backs up and turns when it gets close to a wall.",
        "We tested it in a physics simulation on three kinds of floor before printing it: zero falls.",
      ],
      specs: [["Controller", "Arduino Uno"], ["Servos", "8 × SG90"], ["Sensor", "HC-SR04"], ["Assembly", "Screwless"], ["Weight", "≈ 475 g"], ["Use", "Education"]],
    },
  },
  {
    code: "F.001", name: "Miaad", ar: "ميعاد",
    type: "app", tags: ["تطبيقات", "صحة", "مستشفيات"], status: "building", progress: 90, art: "app", featured: true,
    cover: "assets/projects/miaad-2.webp",
    tagline: "موعد طفلك... موعدك.",
    summary: "مسار رقمي لصحة المرأة في المستشفيات: يربط فحوصات الأم بعد الولادة بزيارات تطعيم طفلها، لأنها ترجع دائمًا عشانه.",
    details: [
      "بعد الولادة نادرًا ما ترجع الأم للمستشفى عشان نفسها، لكنها ترجع دائمًا عشان تطعيمات طفلها في الشهر الثاني والرابع والسادس.",
      "ميعاد يربط ملف الأم بملف طفلها، ويحسب فحوصاتها المستحقة، ويعرضها للممرضة في نفس زيارة التطعيم. بدون موعد جديد.",
      "تطبيق للأم فيه متابعة أسبوعية قصيرة من البيت، وبوابة للمستشفى فيها شاشة للممرضة وملخص للطبيب.",
      "يعطي مستويات متابعة (طبيعي، يحتاج متابعة، عاجل) بدون تشخيص، والقرار السريري يبقى للطبيب.",
      "خصوصية مصمّمة: إجابات تقييم المزاج ما تظهر في شاشة التطعيم إلا بصلاحية، وكل كشف ينسجل.",
    ],
    specs: [["المنصات", "أندرويد · iOS · ويندوز"], ["مخصص لـ", "المستشفيات"], ["الواجهات", "تطبيق الأم · بوابة المستشفى"], ["الإطلاق", "يُعلن لاحقًا"]],
    images: [
      { src: "assets/projects/miaad-1.webp", caption: "الفكرة: موعد الطفل يصير موعد الأم كمان" },
      { src: "assets/projects/miaad-2.webp", caption: "تطبيق الأم: وش المستحق لها في نفس زيارة طفلها" },
      { src: "assets/projects/miaad-3.webp", caption: "بوابة المستشفى: شاشة الممرضة في عيادة التطعيمات" },
    ],
    note: "الصور من النموذج الأولي، وكل الأسماء والبيانات فيها تجريبية.",
    links: [],
    en: {
      tags: ["Apps", "Health", "Hospitals"],
      tagline: "Your baby's appointment... is yours too.",
      summary: "A digital women's health pathway for hospitals. It links a mother's postpartum checkups to her baby's vaccination visits, because she always comes back for the baby.",
      details: [
        "After giving birth, mothers rarely return to the hospital for themselves, but they always come back for their baby's vaccines at two, four and six months.",
        "Miaad links the mother's record to her baby's, works out which checkups she's due for, and shows them to the nurse during the same vaccination visit. No new appointment.",
        "A mother app with a short weekly check-in from home, and a hospital portal with a nurse screen and a doctor summary.",
        "It assigns follow-up levels (normal, needs follow-up, urgent) without diagnosing. Clinical decisions stay with the doctor.",
        "Privacy by design: mood assessment answers only show on the vaccination screen with permission, and every access is logged.",
      ],
      specs: [["Platforms", "Android · iOS · Windows"], ["Built for", "Hospitals"], ["Interfaces", "Mother app · Hospital portal"], ["Launch", "To be announced"]],
      captions: ["The idea: the baby's appointment becomes the mother's too", "Mother app: what she's due for during her baby's visit", "Hospital portal: the nurse screen at the vaccination clinic"],
      note: "Screenshots are from the prototype. All names and data in them are fictional.",
    },
  },
  {
    code: "F.002", name: "Mod Game", ar: "لعبة المودات",
    type: "game", tags: ["ألعاب", "مودات"], status: "building", progress: 60, art: "game",
    summary: "لعبة من تطويرنا تدعم المودات: العب، عدّل، وشارك تعديلاتك مع الناس.",
    details: ["مبنية عشان المجتمع يكبّرها: كل مود يضيف شيء جديد.", "التفاصيل والاسم قريبًا."],
    specs: [["النوع", "لعبة + مودات"], ["الحالة", "تطوير"]],
    links: [],
    en: {
      tags: ["Games", "Mods"],
      summary: "A game we're building with mod support: play it, mod it, and share your mods with everyone.",
      details: ["Built for the community to grow it: every mod adds something new.", "Name and details coming soon."],
      specs: [["Type", "Game + mods"], ["Status", "In development"]],
    },
  },
  {
    code: "F.004", name: "QR Cards", ar: "بطاقات QR مطبوعة",
    type: "print", tags: ["طباعة 3D"], status: "building", progress: 40, art: "card",
    summary: "بطاقات تعريف مطبوعة ثلاثية الأبعاد بلونين، فيها الشعار ورمز QR يفتح هذا الموقع.",
    details: ["مطبوعة على طابعتنا Bambu Lab P2S.", "لو جاتك وحدة بيدك، فأنت دخلت الموقع منها غالبًا."],
    specs: [["الطابعة", "Bambu Lab P2S"], ["الألوان", "2"]],
    links: [],
    en: {
      tags: ["3D print"],
      summary: "Two-color 3D-printed business cards with our logo and a QR code that opens this site.",
      details: ["Printed on our Bambu Lab P2S.", "If you're holding one, that's probably how you got here."],
      specs: [["Printer", "Bambu Lab P2S"], ["Colors", "2"]],
    },
  },
  {
    code: "F.000", name: "This Website", ar: "هذا الموقع",
    type: "web", tags: ["ويب"], status: "built", art: "web",
    summary: "الموقع اللي أنت فيه الحين. بنيناه من الصفر: أنيميشن، لعبتين، وأسرار مخفية.",
    details: ["مستضاف مجانًا على GitHub Pages.", "فيه سرّين على الأقل. لقيتهم؟"],
    specs: [["المنصة", "GitHub Pages"], ["التقنية", "HTML · CSS · JS"]],
    links: [{ label: "الكود على GitHub", url: "https://github.com/FexeLabs/fexelabs.github.io" }],
    en: {
      tags: ["Web"],
      summary: "The site you're on right now. Built from scratch: animations, two games, and hidden secrets.",
      details: ["Hosted for free on GitHub Pages.", "There are at least two secrets in here. Found them?"],
      specs: [["Platform", "GitHub Pages"], ["Stack", "HTML · CSS · JS"]],
      links: [{ label: "Code on GitHub", url: "https://github.com/FexeLabs/fexelabs.github.io" }],
    },
  },
  {
    code: "F.0??", name: "Next", ar: "المشروع الجاي",
    type: "next", tags: ["؟"], status: "missing", art: "next",
    summary: "ما ندري للحين. يمكن تكون فكرتك أنت.",
    details: ["قل لنا وش الشيء اللي ناقصك، ويمكن نصنعه."],
    specs: [],
    links: [{ label: "اقترح فكرة", url: "#contact" }],
    en: {
      tags: ["?"],
      summary: "We don't know yet. It might be your idea.",
      details: ["Tell us what's missing for you, and we might build it."],
      links: [{ label: "Suggest an idea", url: "#contact" }],
    },
  },
];
