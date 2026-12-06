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
    { name: "تيك توك",    handle: "@fexelabs",  icon: "tiktok",      url: "https://www.tiktok.com/@fexelabs" },
    { name: "إنستقرام",   handle: "@fexelabs",  icon: "instagram",   url: "https://www.instagram.com/fexelabs" },
    { name: "X",          handle: "@FexeLabs",  icon: "x",           url: "https://x.com/FexeLabs" },
    { name: "جيت هب",     handle: "FexeLabs",   icon: "github",      url: "https://github.com/FexeLabs" },
    { name: "لينكدإن",    handle: "F.exe Labs", icon: "linkedin",    url: "" },
    { name: "برودكت هنت", handle: "@fexelabs",  icon: "producthunt", url: "" },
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
   ===================================================================== */
window.PROJECTS = [
  {
    code: "F.003", name: "Spider Bot", ar: "عنكبوت F.exe",
    type: "electronics", tags: ["إلكترونيات", "طباعة 3D"], status: "building", progress: 80, art: "spider", featured: true,
    summary: "روبوت عنكبوت بأربع أرجل، مطبوع بالكامل بالطباعة ثلاثية الأبعاد وبدون ولا برغي. يمشي لحاله ويتفادى الجدران بحساس المسافة.",
    details: [
      "النسخة الرابعة «OVERKILL 8»: ثمان محركات بدل اثنعش، أخف وأرخص وأقل استهلاك للطاقة.",
      "كل القطع تنركّب بالكبس: المحركات، السطح العلوي، والأردوينو. ولا برغي واحد.",
      "يمشي هرولة بأرجل متقابلة، وعنده وضع مشي حذر، ووضع ذاتي يرجع ويلف إذا قرّب من جدار.",
      "جرّبناه في محاكاة فيزيائية على ثلاث أنواع أرضيات قبل ما نطبعه: ولا طيحة.",
    ],
    specs: [["المتحكم", "Arduino Uno"], ["المحركات", "8 × SG90"], ["الحساس", "HC-SR04"], ["التركيب", "بدون براغي"], ["الوزن", "≈ 475 غ"], ["الطباعة", "PETG + أقدام TPU"]],
    links: [],
  },
  {
    code: "F.001", name: "Miaad", ar: "ميعاد",
    type: "app", tags: ["تطبيقات", "أندرويد"], status: "building", progress: 90, art: "app",
    summary: "تطبيقنا الأول على أندرويد. التفاصيل كاملة يوم الإطلاق.",
    details: ["ينزل مع إطلاق F.exe Labs.", "تابعنا عشان تكون أول من يجرّبه."],
    specs: [["المنصة", "أندرويد"], ["الإطلاق", "يناير 2027"]],
    links: [],
  },
  {
    code: "F.002", name: "Mod Game", ar: "لعبة المودات",
    type: "game", tags: ["ألعاب", "مودات"], status: "building", progress: 60, art: "game",
    summary: "لعبة من تطويرنا تدعم المودات: العب، عدّل، وشارك تعديلاتك مع الناس.",
    details: ["مبنية عشان المجتمع يكبّرها: كل مود يضيف شيء جديد.", "التفاصيل والاسم قريبًا."],
    specs: [["النوع", "لعبة + مودات"], ["الحالة", "تطوير"]],
    links: [],
  },
  {
    code: "F.004", name: "QR Cards", ar: "بطاقات QR مطبوعة",
    type: "print", tags: ["طباعة 3D"], status: "building", progress: 40, art: "card",
    summary: "بطاقات تعريف مطبوعة ثلاثية الأبعاد بلونين، فيها الشعار ورمز QR يفتح هذا الموقع.",
    details: ["مطبوعة على طابعتنا Bambu Lab P2S.", "لو جاتك وحدة بيدك، فأنت دخلت الموقع منها غالبًا."],
    specs: [["الطابعة", "Bambu Lab P2S"], ["الألوان", "2"]],
    links: [],
  },
  {
    code: "F.000", name: "This Website", ar: "هذا الموقع",
    type: "web", tags: ["ويب"], status: "built", art: "web",
    summary: "الموقع اللي أنت فيه الحين. بنيناه من الصفر: أنيميشن، لعبتين، وأسرار مخفية.",
    details: ["مستضاف مجانًا على GitHub Pages.", "فيه سرّين على الأقل. لقيتهم؟"],
    specs: [["المنصة", "GitHub Pages"], ["التقنية", "HTML · CSS · JS"]],
    links: [{ label: "الكود على GitHub", url: "https://github.com/FexeLabs/fexelabs.github.io" }],
  },
  {
    code: "F.0??", name: "Next", ar: "المشروع الجاي",
    type: "next", tags: ["؟"], status: "missing", art: "next",
    summary: "ما ندري للحين. يمكن يكون فكرتك أنت.",
    details: ["قولنا وش الشيء اللي ناقصك، ويمكن نصنعه."],
    specs: [],
    links: [{ label: "اقترح فكرة", url: "#contact" }],
  },
];
